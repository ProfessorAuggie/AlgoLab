import { unlock, clearAccess, isFree } from './access.js'
import { course, topics } from './course.js'
import {createClient} from './supabase.js'
import {supabaseUrl, publishableKey} from './config.js'
import {connect} from './sync.js'
import {icon} from './art.js'

const states = {
  saving:'Saving…', syncing:'Syncing…', saved:'Progress synced',
  offline:'Sync paused. Reconnect and try again.'
}
function messageFor(error, verifying) {
  if(error.status===429) return 'Too many attempts. Wait a minute and try again.'
  if(error.code==='email_provider_disabled' || error.code==='otp_disabled')
    return 'Email sign-in is temporarily unavailable. You can keep studying as a guest.'
  if(error.code==='signup_disabled') return 'New accounts are unavailable. Use an existing learner email.'
  if(error.code==='email_address_not_authorized')
    return 'This email is outside the current sign-in test group. You can keep studying as a guest.'
  if(verifying && (error.code==='otp_expired' || [400,403].includes(error.status)))
    return 'This code is invalid or expired. Enter the latest code or request another.'
  return verifying ? 'Could not verify the code. Check your connection and try again.'
    : 'Could not send the code. Check your email address and try again.'
}

// Bound requests even on an unstable connection. Preserve SDK cancellation.
function request(input, options={}) {
  const controller=new AbortController()
  const cancel=()=>controller.abort()
  const timer=setTimeout(cancel,12000)
  if(options.signal?.aborted) cancel()
  else options.signal?.addEventListener('abort',cancel,{once:true})
  return fetch(input,{...options,signal:controller.signal}).finally(()=>{
    clearTimeout(timer)
    options.signal?.removeEventListener('abort',cancel)
  })
}

// CodeNerve and DSAlgo Lab share a learner identity. Sessions are site-local.
// Lesson URLs and incoming query parameters never supply session credentials.
export async function initAccount({stop,refresh}) {
  const client=createClient(supabaseUrl,publishableKey,{global:{fetch:request},auth:{
    detectSessionInUrl:false,
    storageKey:'dsalgolab:auth:'+new URL(supabaseUrl).hostname
  }})
  const {auth}=client
  const dialog=document.createElement('dialog')
  dialog.id='account-dialog'
  dialog.lang='en'
  dialog.dir='ltr'
  dialog.setAttribute('aria-labelledby','account-heading')
  document.body.append(dialog)
  const find=s=>dialog.querySelector(s)
  let user, sync, state, resendTimer, ready=false
  const status = value=>{
    state=value
    for(const el of document.querySelectorAll('[data-sync-status]')) {
      el.textContent=states[value]
      el.dataset.state=value
    }
    const trigger=document.querySelector('#account')
    if(trigger) trigger.dataset.state=value
  }
  let courseState='guest', attempt=0, expiryTimer
  async function loadCourse() {
    if(!user)return
    const id=++attempt, owner=user.id
    courseState='loading'
    if(ready)refresh(true)
    try {
      const opened=await unlock(async()=>{
        const {data}=await auth.getSession()
        if(data.session?.user.id===owner) return data.session.access_token
      })
      if(id===attempt)courseState=opened?'ready':'failed'
    } catch {
      if(id===attempt)courseState='failed'
    }
    if(ready && id===attempt)refresh(true)
  }
  function updateSession(session) {
    clearTimeout(expiryTimer)
    if(session?.expires_at) {
      const remaining=session.expires_at*1000-Date.now()
      if(remaining<=0)session=null
      else expiryTimer=setTimeout(()=>updateSession(null),remaining)
    }
    const next=session?.user
    if(user?.id===next?.id) return
    dialog.close()
    stop()
    attempt++
    clearAccess()
    courseState='guest'
    const old=sync
    sync=null
    user=next
    old?.stop({signOut:true})
    if(user) {
      sync=connect(client,user,{
        onChange:()=>{ if(ready && sync) refresh(false) },
        onStatus:status
      })
    }
    if(user)void loadCourse()
    else if(ready) refresh(true)
  }
  function show(title,body) {
    clearInterval(resendTimer)
    stop()
    dialog.innerHTML=`<div class="account-title"><img src="./lab/mark.svg" alt="" width="32" height="32">
      <strong>DSAlgo Lab</strong><button type="button" aria-label="Close account" class="square" data-close>${icon('x')}</button></div>
      <h2 id="account-heading">${title}</h2>${body}
      <p id="auth-message" role="status" aria-live="polite"></p>`
    find('[data-close]').onclick=()=>dialog.close()
    if(!dialog.open)dialog.showModal()
  }
  const message = (text,error=false)=>{
    const el=find('#auth-message')
    if (!el)return
    el.textContent=text
    el.classList.toggle('error',error)
  }
  // Only check the provider when someone asks to sign in. Loading a lesson
  // or using guest mode never waits on this request.
  async function login(){
    show('Sign in','<p role="status">Checking email sign-in…</p>')
    const loading=find('p')
    let settings
    try {
      const response=await request(supabaseUrl+'/auth/v1/settings',{
        headers:{apikey:publishableKey},cache:'no-store'
      })
      if(response.ok) settings=await response.json()
    } catch { /* Offline learners can still use the course. */ }
    if(!dialog.open || !loading.isConnected || user) return
    if(!settings?.external?.email) {
      show('Sign in',`<p>${settings?'Email sign-in is temporarily unavailable.':'We couldn’t reach the sign-in service. Check your connection.'}
        You can keep learning as a guest. Your progress stays in this browser.</p>
        <button type="button" class="btn primary" data-guest>Continue as guest</button>
        <button type="button" class="btn" data-retry>Try again</button>`)
      find('[data-guest]').onclick=()=>dialog.close()
      find('[data-retry]').onclick=login
      return
    }
    const create=!settings.disable_signup
    let email='', sentTo='', resendAt=0
    function form(verify=false){
      show(verify?'Check your email':'Sign in', verify ?
        `<p>Enter the latest code sent to <strong class="account-email"></strong>.</p>
          <form>
            <label>Email code<input name="code" type="text" inputmode="numeric" pattern="[0-9]{6,10}"
              minlength="6" maxlength="10" autocomplete="one-time-code" required></label>
            <button type="submit" class="btn primary">Verify code ${icon('right',17)}</button>
          </form>
          <div class="account-alt">
            <button type="button" class="auth-link" data-account="change">Change email</button>
            <button type="button" class="auth-link" data-account="resend">Resend code</button>
          </div>` :
        `<p>${create?'Enter your email to sign in or create a learner account.':'Enter your existing learner email to sign in.'}
          DSAlgo Lab and CodeNerve share one account. Each app saves your progress separately.</p>
          <form>
            <label>Email address<input name="email" type="email" autocomplete="email" required
              maxlength="254" placeholder="you@example.com"></label>
            <button type="submit" class="btn primary">Send email code ${icon('right',17)}</button>
          </form>
          <div class="account-alt"><button type="button" class="auth-link" data-account="existing">I already have a code</button></div>`)
      const el=find('form')
      const submit=find('button[type=submit]')
      const alternate=find('.account-alt button')
      const resend=find('[data-account=resend]')
      const input=find('input')
      let busy=false
      function countdown(){
        const seconds=Math.max(0,Math.ceil((resendAt-Date.now())/1000))
        resend.disabled=busy || seconds>0
        resend.textContent=seconds?'Resend in '+seconds+'s':'Resend code'
        if(!seconds) clearInterval(resendTimer)
      }
      if(verify){
        find('.account-email').textContent=email
        alternate.onclick=()=>form()
        resend.onclick=()=>send(false)
        resendTimer=setInterval(countdown,1000)
        countdown()
      } else {
        input.value=email
        alternate.onclick=()=>{
          if(!el.reportValidity())return
          email=input.value.trim()
          if(email!==sentTo) resendAt=0
          form(true)
        }
      }
      input.focus()
      el.onsubmit=event=>{
        event.preventDefault()
        if(!verify) email=input.value.trim()
        void send(verify)
      }
      async function send(verifying){
        if(busy)return
        if(!verifying && sentTo===email && Date.now()<resendAt) return form(true)
        busy=true
        submit.disabled=alternate.disabled=input.readOnly=true
        if(resend)resend.disabled=true
        message(verifying?'Verifying code…':'Sending code…')
        try {
          const {data,error}=verifying
            ? await auth.verifyOtp({email,token:input.value.trim(),type:'email'})
            : await auth.signInWithOtp({email,options:{shouldCreateUser:create}})
          if(error) throw error
          if(!el.isConnected || !dialog.open || user) return
          if(verifying) {
            if(!data.session)throw Error('Missing session')
            updateSession(data.session)
          } else {
            sentTo=email
            resendAt=Date.now()+60000
            form(true)
          }
        } catch(error) {
          if(el.isConnected && dialog.open) {
            message(messageFor(error,verifying),true)
            if(verifying) input.select()
          }
        } finally {
          busy=false
          submit.disabled=alternate.disabled=input.readOnly=false
          if(resend && el.isConnected)countdown()
        }
      }
    }
    form()
  }
  dialog.addEventListener('close',()=>{
    if(dialog.open)return
    clearInterval(resendTimer)
    dialog.replaceChildren()
  })
  async function addAdminButton(){
    const owner=user.id, signOut=find('#sign-out')
    const {data,error}=await client.rpc('dsalgolab_is_admin')
    if(error || data!==true || !dialog.open || !signOut.isConnected || user?.id!==owner)return
    const button=document.createElement('button')
    button.className='btn primary'
    button.id='admin'
    button.textContent='Admin'
    button.onclick=admin
    signOut.before(button)
  }
  async function admin(){
    const owner=user.id
    show('Admin',`<div id="course-activity" role="status">Loading course activity…</div>
      <button class="btn" id="back-to-account">Back to account</button>`)
    const panel=find('#course-activity')
    find('#back-to-account').onclick=profile
    // The server rechecks access on this request, even when the button is visible.
    const {data,error}=await client.rpc('dsalgolab_course_activity')
    if(!dialog.open || !panel.isConnected || user?.id!==owner)return
    if(error || !Number.isSafeInteger(data?.synced) || !Number.isSafeInteger(data?.recent)){
      panel.textContent=error?.code==='42501' ? 'Admin access is no longer available.'
        : 'Could not load course activity. Reopen Admin to try again.'
      return
    }
    const free=topics.filter(topic=>isFree(topic.i))
    const lessons=course.filter(item=>isFree(item.topic)).length
    panel.innerHTML=`<h3>Course activity</h3>
      <div class="admin-totals">
        <div><strong>${data.synced}</strong>Learners with synced progress</div>
        <div><strong>${data.recent}</strong>Synced in the last 7 days</div>
      </div>
      <h3>Chapter access</h3>
      <p><strong>Guest</strong> · ${free.length} chapters · ${lessons} lessons</p>
      <p class="guest-names"></p>
      <p><strong>Signed in</strong> · ${topics.length} chapters · ${course.length} lessons</p>`
    panel.querySelector('.guest-names').textContent=free.map(topic=>topic.name).join(' · ')
  }
  function profile(){
    if(!user)return
    show('Your account',`<p class="account-email"></p>
      <div class="account-sync"><span id="account-status" data-sync-status></span>
        <button class="auth-link" id="sync-now">Sync now</button></div>
      ${sync.hasGuest()?'<button class="btn" id="import-guest">Import guest progress</button>':''}
      <button class="btn" id="sign-out">Sign out</button>`)
    find('.account-email').textContent=user.email
    status(state)
    void addAdminButton()
    find('#sync-now').onclick=async e=>{
      const button=e.currentTarget
      button.disabled=true
      try {await sync.sync()} finally {button.disabled=false}
    }
    if(find('#import-guest'))find('#import-guest').onclick=()=>{
      show('Import guest progress?',`<p>Only import work you did on this device. Your completed lessons and best scores will be combined. Your account bookmarks take priority and the guest copy stays here.</p>
        <button class="btn primary" id="confirm-import">Import progress</button>
        <button class="btn" id="cancel-import">Cancel</button>`)
      find('#cancel-import').onclick=profile
      find('#confirm-import').onclick=()=>{
        sync.importGuest()
        profile()
        message('Guest progress merged.')
        void sync.sync()
      }
    }
    find('#sign-out').onclick=async e=>{
      const button=e.currentTarget
      button.disabled=true
      const connection=sync
      try {
        if(connection.dirty()){
          await connection.sync()
          if(connection.dirty()) {
            message('Progress is still waiting to sync. Reconnect and try again, or sign out and keep pending changes on this device.',true)
            const leave=document.createElement('button')
            leave.className='btn'
            leave.textContent='Sign out without syncing'
            leave.onclick=()=>logout(connection)
            find('#auth-message').append(leave)
            return
          }
        }
        await logout(connection)
      } finally {button.disabled=false}
    }
  }
  async function logout(connection){
    if(connection!==sync)return
    try {
      const {error}=await auth.signOut({scope:'local'})
      if(error)throw error
      if(connection===sync)updateSession(null)
    } catch {
      if(connection===sync)message('Could not sign out. Check your connection and try again.',true)
    }
  }
  function open(){
    if(!dialog.open) user?profile():login()
  }

  const {data}=await auth.getSession()
  updateSession(data.session)
  // Do not issue database calls from within the SDK's auth lock.
  auth.onAuthStateChange((event,session)=>{
    if(['SIGNED_OUT','SIGNED_IN','INITIAL_SESSION','TOKEN_REFRESHED'].includes(event))
      setTimeout(()=>updateSession(session),0)
  })
  ready=true
  return {
    open,
    courseState:()=>courseState,
    retryCourse:loadCourse,
    signedIn:()=>!!user,
    mount(){
      const trigger=document.createElement('button')
      trigger.id='account'
      trigger.type='button'
      trigger.lang='en'
      trigger.setAttribute('aria-haspopup','dialog')
      trigger.setAttribute('aria-controls',dialog.id)
      trigger.title=user?'Your account':'Sign in'
      trigger.setAttribute('aria-label',trigger.title)
      trigger.innerHTML=icon('account',18)+'<span>'+(user?'Account':'Sign in')+'</span>'
      trigger.onclick=open
      document.querySelector('#mast .utilities').append(trigger)
      const heading=document.querySelector('.progress-view > .titlebar')
      if(heading) {
        const row=document.createElement('div')
        row.className='progress-account'
        row.lang='en'
        row.innerHTML=user?
          '<span data-sync-status></span><button type="button" class="auth-link">Account</button>':
          '<span>Guest progress is saved in this browser.</span><button type="button" class="auth-link">Sign in to sync</button>'
        row.querySelector('button').onclick=open
        heading.after(row)
      }
      if(user)status(state)
    }
  }
}
