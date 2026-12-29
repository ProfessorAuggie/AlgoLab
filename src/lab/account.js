import {createClient} from './supabase.js'
import {supabaseUrl, publishableKey} from './config.js'
import {connect} from './sync.js'
import {icon} from './art.js'

const copy = {
  login:['Sign in','Continue your lessons and keep your progress across devices.','Sign in'],
  signup:['Create account','Save your lessons, practice scores and challenges with DSAlgo Lab.','Create account'],
  forgot:['Reset your password','Enter your email to request a password reset link.','Send reset link'],
  update:['Choose a new password','Use at least 8 characters for your new password.','Update password']
}
const states = {
  saving:'Saving…', syncing:'Syncing…', saved:'Progress synced',
  offline:'Sync paused. Reconnect and try again.'
}
function messageFor(error, mode) {
  if (error.status===429) return 'Too many attempts. Wait a minute and try again.'
  if (error.code==='email_not_confirmed') return 'Confirm your email before signing in.'
  if (error.code==='weak_password') return 'Choose a stronger password with letters, numbers and symbols.'
  if (error.code==='same_password') return 'Choose a different password.'
  if (error.code==='invalid_credentials' || (mode==='login' && error.status===400))
    return 'Incorrect email or password. Try again or reset your password.'
  return 'Could not complete your request. Check your connection and try again.'
}

// Handle only authorization codes created by this site's PKCE client. Never
// treat a URL fragment (including course deep links) as an access token.
export async function initAccount({stop,refresh}) {
  const client=createClient(supabaseUrl,publishableKey,{auth:{
    flowType:'pkce', detectSessionInUrl:false,
    storageKey:'dsalgolab:auth:'+new URL(supabaseUrl).hostname
  }})
  const {auth}=client
  const redirectTo=new URL('./',location.href).href
  const dialog=document.createElement('dialog')
  dialog.id='account-dialog'
  dialog.lang='en'
  dialog.dir='ltr'
  dialog.setAttribute('aria-labelledby','account-heading')
  document.body.append(dialog)
  const find=s=>dialog.querySelector(s)
  let user, sync, state, busy=false, ready=false
  let email=''
  const status = value=>{
    state=value
    for(const el of document.querySelectorAll('[data-sync-status]')) {
      el.textContent=states[value]
      el.dataset.state=value
    }
    const trigger=document.querySelector('#account')
    if(trigger) trigger.dataset.state=value
  }
  function updateSession(session) {
    const next=session?.user
    if(user?.id===next?.id) return
    dialog.close()
    email=''
    stop()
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
    if(ready) refresh(true)
  }
  function show(title,body) {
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
  function link(target,text) {
    return `<button type="button" class="auth-link" data-account="${target}">${text}</button>`
  }
  function form(mode) {
    const [heading,info,label]=copy[mode]
    const isLogin=mode==='login'
    const newPassword=mode==='signup'||mode==='update'
    show(heading,`<p>${info}</p>
      <form>
        ${mode==='update'?'':`<label>Email address<input name="email" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.com"></label>`}
        ${mode==='forgot'?'':`<label>${mode==='update'?'New password':'Password'}
          <input type="password" name="password" ${newPassword?'minlength="8" placeholder="At least 8 characters"':''}
            autocomplete="${newPassword?'new-password':'current-password'}" required></label>`}
        ${isLogin?link('forgot','Forgot password?'):''}
        <button type="submit" class="btn primary">${label}${icon('right',17)}</button>
      </form>
      ${mode==='update'?'':`<div class="account-alt">${isLogin?'New here? '+link('signup','Create account'):link('login','Back to sign in')}</div>`}`)
    const formEl=find('form')
    const address=formEl.elements.email
    if (address)address.value=email
    for(const button of dialog.querySelectorAll('[data-account]')) {
      button.onclick=()=>{
        email=address.value.trim()
        form(button.dataset.account)
      }
    }
    find('input').focus()
    formEl.onsubmit=async e=>{
      e.preventDefault()
      if(busy)return
      busy=true
      email=address?.value.trim() || ''
      const password=formEl.elements.password?.value
      const controls=dialog.querySelectorAll('form button, [data-account]')
      controls.forEach(node=>node.disabled=true)
      message('Please wait…')
      try {
        let result
        if(mode==='login') result=await auth.signInWithPassword({email,password})
        if(mode==='signup') result=await auth.signUp({email,password,options:{emailRedirectTo:redirectTo}})
        if(mode==='forgot') result=await auth.resetPasswordForEmail(email,{redirectTo})
        if(mode==='update') result=await auth.updateUser({password})
        if(result.error)throw result.error
        if(!formEl.isConnected || !dialog.open)return
        if(mode==='update'){
          profile()
          message('Your password has been updated.')
        } else if (mode==='forgot') {
          message('If this email is registered, check your inbox. Open the reset link in this browser.')
        } else if(result.data.session){
          updateSession(result.data.session)
          dialog.close()
        } else {
          formEl.elements.password.value=''
          message('Check your inbox to confirm your email. Open the link in this browser, then sign in.')
        }
      } catch(error) {
        if(formEl.isConnected)message(messageFor(error,mode),true)
      } finally {
        busy=false
        controls.forEach(node=>node.disabled=false)
      }
    }
  }
  dialog.addEventListener('close',()=>{
    if(dialog.open)return
    email=''
    dialog.replaceChildren()
  })
  function profile(){
    if(!user)return form('login')
    show('Your account',`<p class="account-email"></p>
      <div class="account-sync"><span id="account-status" data-sync-status></span>
        <button class="auth-link" id="sync-now">Sync now</button></div>
      ${sync.hasGuest()?'<button class="btn" id="import-guest">Import guest progress</button>':''}
      <button class="btn" id="sign-out">Sign out</button>`)
    find('.account-email').textContent=user.email
    status(state)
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
      updateSession(null)
    } catch {
      message('Could not sign out. Check your connection and try again.',true)
    }
  }
  function open(){
    if(!dialog.open) user?profile():form('login')
  }

  // Remove the one-time code before any navigation can keep it in history.
  const url=new URL(location.href)
  const code=url.searchParams.get('code')
  const flowId=url.searchParams.get('sb_flow_id')
  const badLink=url.searchParams.has('error') || /^#error=/.test(url.hash)
  if(code || badLink)history.replaceState(null,'',url.pathname+(url.hash.startsWith('#/')?url.hash:''))
  let recovery=false, failed=badLink
  if(code){
    try {
      const {data,error}=await auth.exchangeCodeForSession(code,flowId?{flowId}:undefined)
      failed=!!error
      recovery=!failed && data.redirectType==='recovery'
    } catch {failed=true}
  }
  const {data}=await auth.getSession()
  updateSession(data.session)
  // Do not issue database calls from within the SDK's auth lock.
  auth.onAuthStateChange((event,session)=>{
    if(['SIGNED_OUT','SIGNED_IN','INITIAL_SESSION','PASSWORD_RECOVERY'].includes(event))
      setTimeout(()=>updateSession(session),0)
  })
  ready=true
  if(recovery && user)form('update')
  else if(failed){
    open()
    message('This link is invalid or expired. Request another link and open it in the same browser.',true)
  }
  return {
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
