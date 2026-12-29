export default [
  {
    id:'big-o',
    title:'Big-O notation',
    summary:'Compare constant, logarithmic, linear and quadratic work as the size of a collection grows.',
    time:'O(1) – O(n²)', space:'O(1)',
    code:[
      'n = length(samples)',
      'last = samples[n − 1]',
      'width = n',
      'while width > 1',
      '  width = ceil(width / 2)',
      'for sample in samples',
      '  record(sample)',
      'for x in samples',
      '  for y in samples',
      '    compare(x, y)'
    ],
    steps:[
      ['Measure the work','Imagine two recordings. You can read the last one, halve the search range, play each recording or compare every ordered pair. Which task grows fastest as you add recordings?','n: *2',1],
      ['Try four recordings','Reading the last recording still costs one lookup. Halving takes two rounds, playback takes four visits and comparing all pairs takes sixteen checks.','n: *4',1],
      ['Grow to eight','Look at the tallest platform. Eight choices for the first recording times eight for the second give 64 comparisons. Doubling the input has quadrupled that work.','n: *8',1],
      ['One lookup · O(1)','The length is already known. Subtract one to find the final index and read it directly. A longer list still needs a single lookup.','n: 8 | Model: *O(1)',2],
      ['Halving · O(log n)','Start with eight candidates. Keeping half leaves four, then two, then one. A list twice as long adds just one more round.','n: 8 | Model: *log',5],
      ['One pass · O(n)','Recording a result for each sample takes eight visits. With sixteen samples you would make sixteen visits. Each extra sample adds the same amount of work.','n: 8 | Model: *O(n)',7],
      ['Ordered pairs · O(n²)','Each recording gets a turn against all eight, including itself. The inner loop makes eight comparisons on each of eight passes. At sixteen recordings that becomes 256.','n: 8 | Model: *O(n²)',10]
    ],
    quiz:['A loop checks every ordered pair of 12 readings, including self-pairs. How many checks does it run?','144','24','66','Each of the 12 choices for the first reading allows 12 choices for the second.']
  },
  {
    id:'memory',
    title:'Memory and pointers',
    summary:'Trace an address from a pointer to its target, update a shared value and recognize a null pointer.',
    time:'O(1)',space:'O(1)',
    code:['reserve six cells','score = 18','p = &score','seen = *p','*p = 27','q = p','p = null','if q != null: read(*q)'],
    steps:[
      ['Addresses identify cells','This model uses six slots numbered 40 through 45. A slot keeps its address even when you replace the value inside it.','Address: *40 41 42 43 44 45 | Cells: _ _ _ _ _ _',1],
      ['Give a cell a name','Place the score 18 at address 41. The name score lets the program refer to this location without spelling out the address.','Address: 40 *41 42 43 44 45 | Cells: _ *18 _ _ _ _',2],
      ['Store an address','The & operator asks where score lives. Store 41 in p at address 43. The pointer holds the location of the score, not the score itself.','Address: 40 41 42 *43 44 45 | Cells: _ 18 _ *41 _ _',3],
      ['Read through p','The star in *p means follow the stored address. Read 41 from p and visit cell 41 to get 18.','Address: 40 *41 42 43 44 45 | Cells: _ *18 _ 41 _ _',4],
      ['Write through p','Assign 27 through the pointer. Only the target changes. The address stored in p is still 41.','Address: 40 *41 42 43 44 45 | Cells: _ *27 _ 41 _ _',5],
      ['Share a target','Copy p into q at address 45. Both arrows lead to the same score. A write through either pointer is visible through the other.','Address: 40 41 42 43 44 *45 | Cells: _ 27 _ 41 _ *41',6],
      ['Disconnect one pointer','Setting p to null removes its arrow. Never follow a null pointer. The score is still live, and q still leads to 27.','Address: 40 41 42 *43 44 45 | Cells: _ 27 _ *null _ 41',7]
    ],
    quiz:['Two pointers refer to score. One pointer is set to null. What does the other hold?','The address of score','Null','A copy of the score','Copying an address creates two independent pointer variables with one shared target.']
  },
  {
    id:'recursion',
    title:'Recursion',
    summary:'Solve a smaller version of the same problem and use the returned value to finish each waiting call.',
    time:'O(n)', space:'O(n)',
    code:[
      'sumTo(n)',
      '  if n == 0',
      '    return 0',
      '  smaller = sumTo(n - 1)',
      '  return n + smaller'
    ],
    steps:[
      ['Start with three','We want the sum from one through three. Each entry in the call stack shows one argument, with the active call on the right.','Calls: *3',1],
      ['Leave three waiting','The first call needs the sum through two before it can add three.','Calls: 3 *2 | Waiting: *3',4],
      ['Ask for one','The call for two also pauses. Its smaller problem has argument one.','Calls: 3 2 *1 | Waiting: 3 *2',4],
      ['Reach the base case','One calls zero. Zero returns immediately, so the stack peaks at four calls.','Calls: 3 2 1 *0 | Return: *0',3],
      ['Resume one','The answer from zero becomes smaller. Add one to get one.','Calls: 3 2 *1 | Terms: 1 0 | Return: *1',5],
      ['Resume two','The call for two receives one and adds its own argument.','Calls: 3 *2 | Terms: 2 1 | Return: *3',5],
      ['Complete the original call','Three plus the returned three gives six. The last call can now leave the stack.','Calls: *3 | Terms: 3 3 | Return: *6',5]
    ],
    quiz:['sumTo(n) calls sumTo(n − 1) until n reaches zero. Including the base case, how many calls are active at the deepest point of sumTo(5)?','6','5','15','The arguments are 5, 4, 3, 2, 1 and 0. Each has its own call.']
  },
  {
    id:'divide-and-conquer',
    title:'Divide and conquer',
    summary:'Split a range into two independent halves, solve each half, and combine their answers.',
    time:'O(n)', space:'O(log n)',
    code:[
      'largest(a, lo, hi)',
      '  if hi - lo == 1',
      '    return a[lo]',
      '  mid = floor((lo + hi) / 2)',
      '  left = largest(a, lo, mid)',
      '  right = largest(a, mid, hi)',
      '  return max(left, right)'
    ],
    steps:[
      ['Bisect the range','Start at index zero and stop just before index four. The midpoint is two.','Index: 0 1 *2 3 | Values: 9 2 6 14',4],
      ['Explore the left half','The first two cells split again at index one. Each resulting range holds a single value.','Index: 0 *1 ~2 ~3 | Values: *9 *2 ~6 ~14',4],
      ['Read the two leaves','A one-cell range already has a maximum. These calls return nine and two.','Values: *9 *2 ~6 ~14 | Leaves: *9 *2',3],
      ['Combine the left answers','One comparison picks nine for the whole left half.','Values: +9 ~2 6 14 | Left: *9',7],
      ['Explore the right half','Split the remaining two cells at index three. Keep nine while solving this side.','Values: ~9 ~2 *6 *14 | Left: +9',6],
      ['Combine the right answers','The last two leaves return six and fourteen. Fourteen wins the comparison.','Leaves: 6 *14 | Left: +9 | Right: *14',7],
      ['Join the halves','Compare the two winners. Three comparisons found the maximum among four elements.','Winners: 9 *14 | Result: *14',7]
    ],
    quiz:['To find the largest of eight values, compare pairs and advance each winner to the next round. How many comparisons decide the winner?','7','3','8','Four pairs yield four winners, then two winners, then one. That takes 4 + 2 + 1 comparisons.']
  },
  {
    id:'arrays',
    title:'Arrays',
    summary:'Use direct indexing and trace how insertion, removal and appending move values in a fixed block of storage.',
    time:'O(1) read · O(n) insert', space:'O(1) extra',
    code:['a = [8, 4, 6, 2, 9, _, _]','read a[1]','for j = 4 down to 2: a[j + 1] = a[j]','a[2] = 7','for j = 3 to 5: a[j − 1] = a[j]','clear a[5]','a[5] = 3','a[6] = 5','if size == capacity: request more space'],
    steps:[
      ['Map the slots','Five numbers occupy the first five of seven slots. Index zero is the first position. Outlined slots are available for future values.','Index: *0 1 2 3 4 5 6 | Cells: *8 4 6 2 9 _ _',1],
      ['Read by index','Read index one. Every slot has equal width, so one offset from the start reaches four directly.','Index: 0 *1 2 3 4 5 6 | Cells: 8 *4 6 2 9 _ _',2],
      ['Open a gap','To insert at index two, move 9, 2 and 6 one slot right in that order. Starting at the far end protects values that have yet to move.','Index: 0 1 *2 3 4 5 6 | Cells: 8 4 *_ 6 2 9 _',3],
      ['Fill the gap','Store seven at index two. The three shifted numbers keep their original order. One spare slot remains.','Index: 0 1 *2 3 4 5 6 | Cells: 8 4 *7 6 2 9 _',4],
      ['Remove and close up','Remove seven. Move 6, 2 and 9 left, starting with the nearest neighbor. Clear the old final position.','Index: 0 1 *2 3 4 5 6 | Cells: 8 4 *6 2 9 _ _',6],
      ['Append directly','The size is five. Index five is therefore the first spare slot. Write three there without moving any earlier values.','Index: 0 1 2 3 4 *5 6 | Cells: 8 4 6 2 9 *3 _',7],
      ['Reach capacity','Five fills the last free slot at index six. A further append needs more storage. The next lesson shows how to grow the array.','Index: 0 1 2 3 4 5 *6 | Cells: 8 4 6 2 9 3 *5',8]
    ],
    quiz:['How many existing values shift when inserting at index 2 in a packed array of size 5 with spare capacity?','3','2','5','Move the occupants of indices 4, 3 and 2 to open a gap.']
  },
  {
    id:'dynamic-arrays',
    title:'Dynamic arrays',
    summary:'Keep spare cells for future appends and grow the backing storage geometrically when it fills.',
    time:'O(1) amortized', space:'O(n)',
    code:[
      'append(a, value)',
      '  if a.size == a.capacity',
      '    cap = max(1, 2 × a.capacity)',
      '    next = new array(cap)',
      '    for i = 0 to a.size - 1',
      '      next[i] = a.data[i]',
      '    a.data, a.capacity = next, cap',
      '  a.data[a.size] = value',
      '  a.size = a.size + 1'
    ],
    steps:[
      ['Try appending seven','Two live values occupy two allocated cells. Size equals capacity, so seven needs more room.','Data: 5 8 | Size: *2 | Cap: *2 | New: 7',2],
      ['Double the capacity','Allocate four fresh cells and keep the old block until the copy finishes.','Old: 5 8 | Next: *_ *_ *_ *_ | Cap: *4',4],
      ['Copy index zero','Move the first value into the same position in the new block.','Old: *5 8 | Next: *5 _ _ _',6],
      ['Copy index one','Eight follows five. The new block preserves the original order.','Old: +5 *8 | Next: +5 *8 _ _',6],
      ['Switch storage','Use the new block and release the old one. Size is still two.','Data: 5 8 _ _ | Size: 2 | Cap: *4',7],
      ['Write the new value','Size gives the index of the first free slot. Store seven there.','Data: 5 8 *7 _ | Size: *2 | Cap: 4',8],
      ['Increase the size','Three values now share four slots. This append copied two existing values.','Data: +5 +8 +7 _ | Size: *3 | Cap: 4',9],
      ['Append again','Adding one uses the spare slot without copying. Doubling spreads the occasional linear copy over many cheap appends.','Data: 5 8 7 *1 | Size: *4 | Cap: 4',9]
    ],
    quiz:['A full eight-cell array doubles its capacity by allocating a new block. How many existing values must be copied?','8','9','16','The new capacity is sixteen, but the old block only holds eight values to copy.']
  },
  {
    id:'two-pointers',
    title:'Two pointers',
    summary:'Search a sorted sequence for a target sum by moving one end inward after each comparison.',
    time:'O(n)', space:'O(1)',
    code:[
      'findPartners(values, goal)',
      '  lo, hi = 0, length(values) - 1',
      '  while lo < hi',
      '    needed = goal - values[lo]',
      '    if values[hi] == needed return (lo, hi)',
      '    if values[hi] < needed',
      '      advance lo by one',
      '    else retreat hi by one',
      '  return none'
    ],
    steps:[
      ['Choose a partner','Find two positions whose values add up to ten. Start with the smallest and largest values.','Values: *1 3 4 6 *8 | Goal: 10',2],
      ['Name the missing value','The partner for one must be nine. The largest available value is only eight.','Values: *1 3 4 6 *8 | Needed: *9',4],
      ['Rule out one','No smaller value can fill the gap. Move the left pointer to three.','Values: ~1 *3 4 6 *8 | Index: *1 4',7],
      ['Test three','Three needs a seven. Pairing eight with three or any larger value would overshoot ten.','Values: ~1 *3 4 6 *8 | Needed: *7',4],
      ['Discard eight','Slide the right pointer back to six. Now even the largest remaining value is too small to go with three.','Values: ~1 *3 4 *6 ~8 | Needed: *7',8],
      ['Change the question','Move from three to four. Which value would bring four up to ten?','Values: ~1 ~3 *4 *6 ~8 | Needed: *6',7],
      ['Return the indices','Six is exactly the partner we need. Return positions two and three.','Values: ~1 ~3 +4 +6 ~8 | Sum: *10 | Index: *2 *3',5]
    ],
    quiz:['In [2, 5, 9, 12] with target 11, which value can the first move discard?','12','2','5','Even the smallest partner makes twelve overshoot, so the right index moves left.']
  },
  {
    id:'sliding-window',
    title:'Sliding window',
    summary:'Update a fixed-length range total by subtracting the outgoing value and adding the incoming one.',
    time:'O(n)', space:'O(1)',
    code:[
      'bestWindow(a, k)',
      '  require 1 ≤ k ≤ length(a)',
      '  sum = total of first k values',
      '  best = sum',
      '  for r = k to length(a) - 1',
      '    sum = sum - a[r - k]',
      '    sum = sum + a[r]',
      '    best = max(best, sum)',
      '  return best'
    ],
    steps:[
      ['Choose a width','Find the largest total of three consecutive readings. Six readings give four possible starting positions.','Readings: 5 1 2 7 4 0 | Width: *3',2],
      ['Sum the first three','Five, one and two total eight. Initialize the best total to eight.','Readings: *5 *1 *2 7 4 0 | Sum: *8 | Best: 8',4],
      ['Remove five','Subtract the outgoing reading. The two overlapping readings sum to three.','Readings: ~5 *1 *2 7 4 0 | Sum: *3 | Best: 8',6],
      ['Bring in seven','The new window totals ten and takes the lead.','Readings: ~5 *1 *2 *7 4 0 | Sum: 10 | Best: *10',8],
      ['Shift one place','Drop one and add four. The total rises by three to thirteen.','Readings: ~5 ~1 *2 *7 *4 0 | Sum: 13 | Best: *13',8],
      ['Check the final window','Losing two and gaining zero reduces the total to eleven. Keep thirteen as the record.','Readings: ~5 ~1 ~2 *7 *4 *0 | Sum: *11 | Best: +13',8],
      ['Report the maximum','The winning three readings are two, seven and four. Each shift needed only two arithmetic changes.','Readings: ~5 ~1 +2 +7 +4 ~0 | Best: *13',9]
    ],
    quiz:['A window totals 21. Six leaves and two enters. What is the new total?','17','19','25','Subtract six to get fifteen, then add two to get seventeen.']
  },
  {
    id:'prefix-sums',
    title:'Prefix sums',
    summary:'Precompute totals up to every boundary so any contiguous range sum takes one subtraction.',
    time:'O(n) build, O(1) query', space:'O(n)',
    code:[
      'build(a)',
      '  p = new array(length(a) + 1)',
      '  p[0] = 0',
      '  for i = 0 to length(a) - 1',
      '    p[i + 1] = p[i] + a[i]',
      '  return p',
      'rangeSum(p, lo, hi)',
      '  return p[hi] - p[lo]'
    ],
    steps:[
      ['Mark the empty prefix','Four values have five boundaries. The total before any values is zero.','Input: 2 5 -1 7 | Totals: *0 _ _ _ _',3],
      ['Include two','Boundary one records the total after the first value.','Input: *2 5 -1 7 | Totals: +0 *2 _ _ _',5],
      ['Include five','Add five to two. The total through the first two values is seven.','Input: +2 *5 -1 7 | Totals: +0 +2 *7 _ _',5],
      ['Account for a decrease','Adding negative one lowers the third total to six.','Input: +2 +5 *-1 7 | Totals: +0 +2 +7 *6 _',5],
      ['Close the table','The last addition gives thirteen. The table is ready for multiple queries.','Input: +2 +5 +-1 *7 | Totals: +0 +2 +7 +6 *13',5],
      ['Choose the boundaries','For indices one through three, use the boundary before index one and the boundary after index three.','Input: ~2 *5 *-1 *7 | Bounds: 0 *1 2 3 *4 | Totals: 0 *2 7 6 *13',7],
      ['Subtract the shared part','Thirteen includes the initial two. Removing it leaves eleven for the requested range.','Totals: 0 *2 7 6 *13 | Answer: *11',8]
    ],
    quiz:['Given prefix totals p = [0, 4, 5, 12, 15], what is the sum from index 1 up to but excluding index 3?','8','11','12','The upper boundary contributes twelve and the lower boundary removes four.']
  },
  {
    id:'maximum-subarray',
    title:'Maximum subarray',
    summary:'Find the best nonempty contiguous sum by deciding at each value whether to extend the previous run or start again.',
    time:'O(n)', space:'O(1)',
    code:[
      'maxRun(a)',
      '  require length(a) > 0',
      '  ending = best = a[0]',
      '  for i = 1 to length(a) - 1',
      '    ending = max(a[i], ending + a[i])',
      '    best = max(best, ending)',
      '  return best'
    ],
    steps:[
      ['Start with a real value','A run must contain at least one value. Initialize both totals to negative three.','Input: *-3 5 -2 4 -8 6 | Ending: *-3 | Best: -3',3],
      ['Restart at five','Extending would give two. Five alone is better and sets a new record.','Input: ~-3 *5 -2 4 -8 6 | Ending: *5 | Best: 5',6],
      ['Absorb a small loss','Extending gives three, which beats starting at negative two. The best seen so far stays five.','Input: ~-3 *5 *-2 4 -8 6 | Ending: *3 | Best: 5',5],
      ['Set a record','Add four to the running three. The best run ending here now also leads overall.','Input: ~-3 *5 *-2 *4 -8 6 | Ending: 7 | Best: *7',6],
      ['Cross a large loss','Seven minus eight gives negative one. That still beats negative eight alone for a run ending here.','Input: ~-3 *5 *-2 *4 *-8 6 | Ending: *-1 | Best: +7',5],
      ['Restart at six','Six alone beats extending to five. It falls short of the overall record.','Input: ~-3 ~5 ~-2 ~4 ~-8 *6 | Ending: *6 | Best: +7',6],
      ['Return the global best','The run from five through four wins with seven, even though it ends before the last cell.','Input: ~-3 +5 +-2 +4 ~-8 ~6 | Best: *7',7]
    ],
    quiz:['What is the largest nonempty contiguous sum in [−6, −2, −4]?','−2','0','−12','Any extension adds a negative value. The largest single entry wins.']
  },
  {
    id:'merge-intervals',
    title:'Merge intervals',
    summary:'Sort closed ranges by start and combine overlaps by extending the current right endpoint.',
    time:'O(n log n)', space:'O(n)',
    code:[
      'combine(ranges)',
      '  sort ranges by start',
      '  out = empty list',
      '  for (lo, hi) in ranges',
      '    if out is empty or lo > out.last.end',
      '      append (lo, hi) to out',
      '    else',
      '      out.last.end = max(out.last.end, hi)',
      '  return out'
    ],
    steps:[
      ['Read the ranges','Each range includes both endpoints. Two ranges sharing a single endpoint therefore overlap.','Input: *5–8 1–3 3–4 6–7 11–14',1],
      ['Sort by start','Order the ranges so any new overlap can be resolved against the last output range.','Sorted: *1–3 3–4 5–8 6–7 11–14',2],
      ['Seed the output','The first range begins at one and ends at three.','Sorted: *1–3 3–4 5–8 6–7 11–14 | Out: *1–3',6],
      ['Join at three','The next range begins exactly at the current endpoint. Extend that endpoint to four.','Sorted: ~1–3 *3–4 5–8 6–7 11–14 | Out: *1–4',8],
      ['Open a new range','Five exceeds four, so the next range starts a separate output entry.','Sorted: ~1–3 ~3–4 *5–8 6–7 11–14 | Out: +1–4 *5–8',6],
      ['Keep the farther endpoint','Six through seven lies inside five through eight. Taking the larger end keeps eight.','Sorted: ~1–3 ~3–4 ~5–8 *6–7 11–14 | Out: +1–4 *5–8',8],
      ['Append the final range','Eleven exceeds eight. The five input ranges leave three disjoint results.','Sorted: ~1–3 ~3–4 ~5–8 ~6–7 *11–14 | Out: +1–4 +5–8 *11–14',6]
    ],
    quiz:['Which range replaces the two closed ranges [2, 9] and [4, 6]?','[2, 9]','[2, 6]','[4, 9]','The second range fits entirely within the first, so both outer endpoints stay in place.']
  },
  {
    id:'pattern-matching',
    title:'Naive pattern matching',
    summary:'Try every possible starting position in a text and compare the pattern from its first character each time.',
    time:'O(n × m)', space:'O(1)',
    code:[
      'find(text, pat)',
      '  n, m = length(text), length(pat)',
      '  for start = 0 to n - m',
      '    j = 0',
      '    while j < m and text[start + j] == pat[j]',
      '      j = j + 1',
      '    if j == m return start',
      '  return none'
    ],
    steps:[
      ['List the candidates','A three-letter pattern can start at index zero, one or two in this five-letter text.','Text: C C O C O | Pattern: C O C | Starts: *0 *1 *2',3],
      ['Compare the first letter','At start zero both letters are C. Advance the pattern index to one.','Text: *C C O C O | Pattern: *C O C ~· ~· | Matched: 1',6],
      ['Reject the first start','The next text character is C where the pattern expects O. This alignment fails.','Text: +C *C O C O | Pattern: +C *O C ~· ~· | Matched: 1',5],
      ['Slide by one','Try start one and reset the matched length. The C that failed the previous comparison gets another chance.','Text: ~C *C O C O | Pattern: ~· *C O C ~· | Matched: 0',4],
      ['Check the new prefix','The first two comparisons at this start both succeed. C is followed by O.','Text: ~C +C *O C O | Pattern: ~· +C *O C ~· | Matched: *2',6],
      ['Complete the match','The C at index three supplies the last required character.','Text: ~C +C +O *C O | Pattern: ~· +C +O *C ~· | Matched: *3',6],
      ['Return the first start','All three characters matched at start one, so there is no need to try start two.','Text: ~C +C +O +C ~O | Index: 0 *1 2 3 4 | Result: *1',7]
    ],
    quiz:['How many possible starts must a failed search consider for a four-letter pattern in a seven-letter text?','4','3','7','The last legal start is index three. Counting from zero gives four candidates.']
  },
  {
    id:'kmp',
    title:'Knuth–Morris–Pratt search',
    summary:'Use a table of matching prefixes and suffixes to recover from mismatches without rewinding the text index.',
    time:'O(n + m)', space:'O(m)',
    code:[
      'search(text, pat)',
      '  n, m = length(text), length(pat)',
      '  if m == 0 return 0',
      '  lps = array of length m filled with 0',
      '  j = 0',
      '  for k = 1 to m - 1',
      '    while j > 0 and pat[k] ≠ pat[j]',
      '      j = lps[j - 1]',
      '    if pat[k] == pat[j] then j = j + 1',
      '    lps[k] = j',
      '  j = 0',
      '  for i = 0 to n - 1',
      '    while j > 0 and text[i] ≠ pat[j]',
      '      j = lps[j - 1]',
      '    if text[i] == pat[j] then j = j + 1',
      '    if j == m return i - m + 1',
      '  return none'
    ],
    steps:[
      ['Find a reusable prefix','For each pattern prefix, record the length of its longest proper prefix that is also a suffix. ABA starts and ends with A.','Pattern: *A B *A C | LPS: 0 0 *1 _',10],
      ['Finish the table','C ends the overlap. The complete pattern ABAC has no nonempty proper prefix that is also a suffix.','Pattern: A B A *C | LPS: 0 0 1 *0',10],
      ['Read the first three letters','ABA matches. The matched length j reaches three, so the next expected letter is C.','Text: +A +B *A B A C | Pattern: +A +B *A C ~· ~· | j: *3',15],
      ['Meet a mismatch','The text has B at index three. The pattern expects C at that position.','Text: +A +B +A *B A C | Pattern: +A +B +A *C ~· ~· | j: 3',13],
      ['Reuse the final A','Look up entry two for the three matched letters. Its value one keeps the last A as the start of the new match.','Text: ~A ~B +A *B A C | Pattern: ~· ~· +A *B A C | LPS: 0 0 *1 0 | j: *1',14],
      ['Retry the same B','The text index is still three. This time B matches the second pattern letter.','Text: ~A ~B +A *B A C | Pattern: ~· ~· +A *B A C | j: *2',15],
      ['Extend through C','The last two letters A and C complete a four-letter match at text index five.','Text: ~A ~B +A +B +A *C | Pattern: ~· ~· +A +B +A *C | j: *4',15],
      ['Recover the start','Subtract the pattern length from the ending index plus one. Six minus four gives index two.','Text: ~A ~B +A +B +A +C | Index: 0 1 *2 3 4 5 | Result: *2',16]
    ],
    quiz:['After matching ABAB, what length can be kept on the first fallback if the next letter fails?','2','3','0','AB occurs at both ends of ABAB. The length-three prefix ABA differs from the suffix BAB.']
  },
  {
    id:'matrices',
    title:'Matrices',
    summary:'Exchange row and column indices to turn a rectangular grid into its transpose.',
    time:'O(r × c)', space:'O(r × c)',
    code:[
      'transpose(a, rows, cols)',
      '  out = grid(cols, rows)',
      '  for r = 0 to rows - 1',
      '    for c = 0 to cols - 1',
      '      out[c][r] = a[r][c]',
      '  return out'
    ],
    steps:[
      ['Read the shape','The input has two rows and three columns. Each row will become a column.','Row0: *3 *8 *1 | Row1: 6 2 5',1],
      ['Exchange the dimensions','Allocate three rows with two cells each. All six input values have a destination.','Out0: *_ *_ | Out1: _ _ | Out2: _ _',2],
      ['Copy the corner','Three is at row zero and column zero. Exchanging the two indices leaves its position unchanged.','Source: *3 8 1 | Out0: *3 _ | Out1: _ _ | Out2: _ _',5],
      ['Move across and down','Eight at input position (0, 1) goes to output position (1, 0).','Source: +3 *8 1 | Out0: +3 _ | Out1: *8 _ | Out2: _ _',5],
      ['Complete the first column','One at (0, 2) goes to (2, 0), finishing the first output column.','Source: +3 +8 *1 | Out0: +3 _ | Out1: +8 _ | Out2: *1 _',5],
      ['Begin the second column','Six at (1, 0) moves to (0, 1). The output now has a complete first row.','Source: *6 2 5 | Out0: +3 *6 | Out1: +8 _ | Out2: +1 _',5],
      ['Fill the last two cells','Two stays at (1, 1), and five moves from (1, 2) to (2, 1).','Source: +6 *2 *5 | Out0: +3 +6 | Out1: +8 *2 | Out2: +1 *5',5]
    ],
    quiz:['Where does the value at row 2, column 4 land after a transpose?','Row 4, column 2','Row 2, column 4','Row 3, column 5','The source column becomes the destination row and the source row becomes the destination column.']
  },
  {
    id:'linked-lists',
    title:'Singly linked lists',
    summary:'Find a value by following the next link from one node to its successor until the search succeeds or the chain ends.',
    time:'O(n)', space:'O(1)',
    code:[
      'findNode(head, target)',
      '  node = head',
      '  while node ≠ null',
      '    if node.value == target',
      '      return node',
      '    node = node.next',
      '  return none'
    ],
    steps:[
      ['Take the head reference','Look for twelve. The head gives direct access to the first node, which holds seven.','Chain: *7 → 4 → 12 → 3 → ∅ | Target: 12',2],
      ['Inspect the first node','Seven differs from twelve. Its next link tells us where to continue.','Chain: *7 → 4 → 12 → 3 → ∅ | Tests: *1',4],
      ['Follow one link','Move the current reference to the node holding four. The chain itself stays intact.','Chain: ~7 → *4 → 12 → 3 → ∅ | Hops: *1',6],
      ['Try the second value','Four also fails the test. The current node still has a successor.','Chain: ~7 → *4 → 12 → 3 → ∅ | Tests: *2',4],
      ['Advance once more','The second link brings the search to the third node.','Chain: ~7 → ~4 → *12 → 3 → ∅ | Hops: *2',6],
      ['Return the node','The third comparison succeeds. Return the reference to twelve without visiting the final node.','Chain: ~7 → ~4 → *12 → 3 → ∅ | Tests: *3 | Hops: 2',5]
    ],
    quiz:['Starting at the head, how many next links lead to the fifth node?','4','5','6','The first node is already in hand. Four more hops reach the fifth.']
  },
  {
    id:'doubly-linked-lists',
    title:'Doubly linked lists',
    summary:'Remove a known node in constant time by reconnecting its predecessor and successor in both directions.',
    time:'O(1)', space:'O(1)',
    code:[
      'remove(list, node)',
      '  left = node.prev',
      '  right = node.next',
      '  if left ≠ null then left.next = right',
      '  else list.head = right',
      '  if right ≠ null then right.prev = left',
      '  else list.tail = left',
      '  node.prev = node.next = null',
      '  return node'
    ],
    steps:[
      ['Locate the given node','We already have a reference to B. The upper row follows next links and the lower row follows previous links.','Next: A → *B → C → D | Prev: D → C → *B → A',1],
      ['Remember the predecessor','Follow B’s previous link to A. Save this reference before changing anything.','Prev: D → C → B → *A | Left: *A',2],
      ['Remember the successor','Follow B’s next link to C. These two neighbors will be joined.','Next: A → B → *C → D | Left: A | Right: *C',3],
      ['Repair the forward link','Point A directly to C. A forward walk skips B, while a backward walk still reaches it.','Next: *A → *C → D | Prev: D → C → B → A',4],
      ['Repair the backward link','Point C back to A. A walk in either direction now skips B.','Next: A → C → D | Prev: D → *C → *A',6],
      ['Clear the old links','Detach both links on B. Neither the head A nor the tail D has changed.','List: +A ↔ +C ↔ +D | Removed: ∅ ← *B → ∅',8]
    ],
    quiz:['If the head A is removed from A ↔ B ↔ C, what should B.prev become?','null','A','C','B becomes the new head. The first node has no predecessor.']
  },
  {
    id:'fast-slow',
    title:'Fast and slow pointers',
    summary:'Locate the middle of a chain in one pass by advancing two references at different speeds.',
    time:'O(n)', space:'O(1)',
    code:[
      'middle(head)',
      '  slow = fast = head',
      '  while fast ≠ null and fast.next ≠ null',
      '    slow = slow.next',
      '    fast = fast.next.next',
      '  return slow'
    ],
    steps:[
      ['Start together','Both references start at A. This chain has six nodes and ends just after F.','Chain: *A B C D E F ∅ | Slow: *A | Fast: *A',2],
      ['Take a single step','Fast has a successor, so the loop can run. Slow advances to B.','Chain: A *B C D E F ∅ | Slow: *B | Fast: A',4],
      ['Take a double step','Fast crosses B and arrives at C. Slow has covered half as many links.','Chain: A B *C D E F ∅ | Slow: B | Fast: *C',5],
      ['Repeat the pair of moves','C has a successor. Slow goes to C while fast travels through D to E.','Chain: A B *C D *E F ∅ | Slow: *C | Fast: *E',5],
      ['Begin the last round','Fast can still reach F, so slow moves one more place to D.','Chain: A B C *D E F ∅ | Slow: *D | Fast: E',4],
      ['Step beyond the tail','Fast passes F and reaches the null link. The next loop test stops before reading another link.','Chain: A B C D E F *∅ | Slow: D | Fast: *∅',5],
      ['Choose the later middle','Slow is on D after three hops. With even length, this loop returns the second of the two central nodes.','Chain: ~A ~B C *D ~E ~F | Return: *D',6]
    ],
    quiz:['In P → Q → R → S → T, both pointers start at P. Slow advances one node and fast advances two per round. Where is slow when fast reaches T?','R','Q','S','Fast reaches T after two rounds. Slow has moved twice from P to R.']
  },
  {
    id:'reversing-a-list',
    title:'Reversing a linked list',
    summary:'Turn each next link around while preserving a reference to the part of the chain still to visit.',
    time:'O(n)', space:'O(1)',
    code:[
      'reverse(head)',
      '  prev, cur = null, head',
      '  while cur ≠ null',
      '    after = cur.next',
      '    cur.next = prev',
      '    prev = cur',
      '    cur = after',
      '  return prev'
    ],
    steps:[
      ['Create an empty prefix','The processed chain starts empty. The current node holds eight.','Done: ∅ | Rest: *8 → 3 → 5 → ∅',2],
      ['Save the next node','Keep a reference to three before overwriting the only forward link from eight.','Rest: 8 → *3 → 5 → ∅ | After: *3',4],
      ['Make eight the tail','Point eight to the empty prefix. Three still leads to five through the saved reference.','Flipped: *8 → ∅ | After: 3 → 5 → ∅',5],
      ['Advance the references','Previous now points to eight and current points to three.','Done: +8 → ∅ | Rest: *3 → 5 → ∅',7],
      ['Turn the second link','Save five, then point three back to eight. The reversed chain has grown by one node.','Flipped: *3 → +8 → ∅ | After: 5 → ∅',5],
      ['Turn the last link','Advance to five. Its old next link is null, so save null and point five to three.','Flipped: *5 → +3 → +8 → ∅ | After: *∅',5],
      ['Return the new head','Previous moves to five and current becomes null. Following next links now visits five, three and eight.','Done: *5 → +3 → +8 → ∅ | Cur: ∅',8]
    ],
    quiz:['While reversing 4 → 9 → 1, which reference must be saved before changing the link on nine?','The node holding 1','The node holding 4','The original head only','Nine still points to one. Saving that successor preserves access to the unprocessed suffix.']
  },
  {
    id:'merge-sorted-lists',
    title:'Merging sorted lists',
    summary:'Build one ordered chain by repeatedly taking the smaller front node from two sorted chains.',
    time:'O(m + n)', space:'O(1)',
    code:[
      'merge(a, b)',
      '  dummy = new node()',
      '  tail = dummy',
      '  while a ≠ null and b ≠ null',
      '    if a.value ≤ b.value',
      '      tail.next, a = a, a.next',
      '    else',
      '      tail.next, b = b, b.next',
      '    tail = tail.next',
      '  tail.next = a if a ≠ null else b',
      '  return dummy.next'
    ],
    steps:[
      ['Place a temporary head','Start the output tail at a dummy node. The output row will show only the selected nodes up to the tail.','A: 1 5 7 | B: 3 4 9 | Output: *∅',3],
      ['Take one from A','One beats three. Attach that node and advance A to five.','A: *5 7 | B: 3 4 9 | Output: *1',6],
      ['Switch to B','Three is smaller than five. Attach three after one and advance B.','A: 5 7 | B: *4 9 | Output: +1 *3',8],
      ['Stay with B','Four is still smaller than five, so B supplies a second consecutive node.','A: 5 7 | B: *9 | Output: +1 +3 *4',8],
      ['Choose five','The new front of B is nine. Five comes first, leaving seven in A.','A: *7 | B: 9 | Output: +1 +3 +4 *5',6],
      ['Exhaust A','Seven precedes nine. After attaching seven the A reference becomes null.','A: *∅ | B: 9 | Output: +1 +3 +4 +5 *7',6],
      ['Attach the remainder','Link the tail to nine. Any remaining nodes in B are already in order, so one link finishes the merge.','A: ∅ | B: 9 | Output: +1 +3 +4 +5 +7 *9',10],
      ['Skip the dummy node','Return the first selected node. All six data nodes are reused.','Result: *1 +3 +4 +5 +7 +9',11]
    ],
    quiz:['Each merge step takes A when A.value ≤ B.value and B otherwise. If both front values are six, which node is attached first?','The node from A','The node from B','Both nodes at once','The comparison uses less than or equal, so ties take the branch for A.']
  },
  {
    id:'lru-cache',
    title:'Least recently used cache',
    summary:'Use a key lookup table and an ordered chain to evict the entry untouched for the longest time.',
    time:'O(1) average', space:'O(c)',
    code:[
      'get(key)',
      '  if key absent from map return miss',
      '  move map[key] to front',
      '  return map[key].value',
      'put(key, value)',
      '  if key in map',
      '    map[key].value = value',
      '    move map[key] to front',
      '  else',
      '    map[key] = insertFront(key, value)',
      '    if size(map) > capacity',
      '      old = removeTail()',
      '      delete map[old.key]'
    ],
    steps:[
      ['Store the first entry','Capacity c is two. Store A with value four. The most recently touched key sits at the left.','Keys: *A | Values: *4 | Limit: 2',10],
      ['Fill the cache','Store B with value seven. A moves to the older end of the order.','Keys: *B A | Values: *7 4 | Limit: 2',10],
      ['Read A','Looking up A moves A to the front and returns four. B is now the oldest entry.','Keys: *A B | Values: *4 7 | Read: *4',4],
      ['Insert C','Add C with value nine at the front. Three keys briefly exceed the capacity of two.','Keys: *C A B | Values: *9 4 7 | Size: *3',10],
      ['Remove the oldest key','Unlink B from the tail and erase its table entry. A survives because of the recent read.','Keys: +C +A | Values: 9 4 | Evict: *B',13],
      ['Try to read B','B is absent from the lookup table. A miss leaves the order unchanged.','Keys: C A | Values: 9 4 | Read: *miss',2],
      ['Update A','Writing six to A replaces its value and moves the existing node to the front. No eviction occurs.','Keys: *A C | Values: *6 9 | Size: 2',8]
    ],
    quiz:['With capacity two, store X, store Y, read X, then store Z. Which key leaves?','Y','X','Z','Reading X refreshes it, leaving Y at the tail when Z arrives.']
  },
  {
    id:'stacks',
    title:'Stacks',
    summary:'Add and remove values at the same end so the most recently added item comes out first.',
    time:'O(1) per operation', space:'O(n)',
    code:[
      'top = null',
      'push(value)',
      '  top = new node(value, top)',
      'peek()',
      '  if top == null return empty',
      '  return top.value',
      'pop()',
      '  if top == null return empty',
      '  value = top.value',
      '  top = top.next',
      '  return value'
    ],
    steps:[
      ['Start empty','The rightmost tray will be on top. At first there are no trays and the top reference is null.','Trays: *∅ | Top: ∅',1],
      ['Push the blue tray','Create a node for blue. Its link points to the previous top, which was empty.','Trays: *blue | Top: *blue',3],
      ['Push the red tray','Red goes above blue. The new top points back to blue.','Trays: blue *red | Top: *red',3],
      ['Push the green tray','A third push puts green above red. The first tray is now two links below the top.','Trays: blue red *green | Top: *green',3],
      ['Peek at the top','Read green while leaving all three nodes in place.','Trays: blue red *green | Peek: *green',6],
      ['Pop green','Save green and follow its link to red. Red becomes the top again.','Trays: blue *red | Popped: *green',11],
      ['Pop red','The next removal returns red and uncovers blue. Each removal follows just one link.','Trays: *blue | Popped: *red',11],
      ['Push a new top','Place gold above blue. The next pop will return gold even though blue has waited longer.','Trays: blue *gold | Top: *gold',3]
    ],
    quiz:['Push 8, push 2, pop once, then push 5. What does peek return?','5','8','2','The pop removes two. Five is then added above eight.']
  },
  {
    id:'balanced-brackets',
    title:'Balanced brackets',
    summary:'Keep expected closing symbols in reverse opening order and reject the first symbol that breaks the nesting.',
    time:'O(n)', space:'O(n)',
    code:[
      'balanced(symbols)',
      '  expected = empty stack',
      '  for ch in symbols',
      '    if ch is an opening bracket',
      '      expected.push(matchingClose(ch))',
      '    else',
      '      if expected is empty return false',
      '      if expected.pop() ≠ ch return false',
      '  return expected is empty'
    ],
    steps:[
      ['Start with no expectations','Read six brackets from left to right. The right end of the stack will show which closing bracket must come next.','Input: ( [ { } ] ) | Need: *∅',2],
      ['Open parentheses','The first opening parenthesis creates an obligation to close it later. Push its matching symbol.','Input: *( [ { } ] ) | Need: *)',5],
      ['Open square brackets','The square bracket is nested inside the parentheses. Its closer goes on top.','Input: +( *[ { } ] ) | Need: ) *]',5],
      ['Open braces','The brace adds a third expected closer. It must be resolved before the two older entries.','Input: +( +[ *{ } ] ) | Need: ) ] *}',5],
      ['Close the braces','The closing brace agrees with the top. Pop it to reveal the square bracket.','Input: +( +[ +{ *} ] ) | Need: ) *]',8],
      ['Close the square brackets','The next closer also matches. Only the closing parenthesis remains on the stack.','Input: +( +[ +{ +} *] ) | Need: *)',8],
      ['Close the outer pair','The final parenthesis matches and empties the stack.','Input: +( +[ +{ +} +] *) | Need: *∅',8],
      ['Check for unfinished pairs','The input is exhausted and no expected symbols remain. Both conditions hold, so the sequence is balanced.','Input: +( +[ +{ +} +] +) | Need: ∅ | Valid: *true',9]
    ],
    quiz:['Which character first breaks the nesting in ([)]?','The third character )','The second character [','The fourth character ]','The square bracket is still open when the closing parenthesis arrives. A closing square bracket was required first.']
  },
  {
    id:'binary-exponentiation',
    title:'Binary exponentiation',
    summary:'Raise a base to a nonnegative integer power by squaring it and consuming one binary digit of the exponent at a time.',
    time:'O(log n)', space:'O(1)',
    code:[
      'power(base, n)',
      '  result = 1',
      '  while n > 0',
      '    if n is odd',
      '      result = result × base',
      '    n = floor(n / 2)',
      '    if n > 0 then base = base × base',
      '  return result'
    ],
    steps:[
      ['Set up two to the thirteenth','Thirteen is 1101 in binary. Read its digits from the right. The running product starts at one.','Bits: 1 1 0 *1 | Base: 2 | Result: *1',2],
      ['Use the low bit','Thirteen is odd, so multiply the product by two. This accounts for one factor of two.','Bits: 1 1 0 *1 | Base: 2 | Result: *2',5],
      ['Halve and square','Discard the low bit to leave six. Squaring two makes four the next candidate factor.','Bits: 1 1 *0 ~1 | n: *6 | Base: *4 | Result: 2',7],
      ['Skip the zero bit','Six is even. Keep the product at two and skip multiplication by four.','Bits: 1 1 *0 ~1 | n: 6 | Base: ~4 | Result: *2',4],
      ['Advance to the next bit','Halve six to three and square four to sixteen. The next digit is one.','Bits: 1 *1 ~0 ~1 | n: *3 | Base: *16 | Result: 2',7],
      ['Include sixteen','Three is odd, so multiply two by sixteen to reach thirty-two.','Bits: 1 *1 ~0 ~1 | Base: 16 | Result: *32',5],
      ['Use the highest bit','Halving three gives one. Square sixteen to get 256, then multiply by 32 to get 8192.','Bits: *1 ~1 ~0 ~1 | n: 1 | Base: *256 | Result: *8192',5],
      ['Finish at zero','The exponent halves to zero. Four loop iterations covered all thirteen factors using fixed-size arithmetic.','Bits: ~1 ~1 ~0 ~1 | n: *0 | Result: +8192',8]
    ],
    quiz:['For an exponent of 10, written 1010 in binary, how many times is result multiplied by base?','2','4','10','Only the two set bits trigger a product update. Squaring the base is a separate operation.']
  }
]
