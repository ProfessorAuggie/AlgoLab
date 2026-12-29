export default [
  {
    id: 'interval-scheduling',
    title: 'Interval scheduling',
    summary: 'Pick the most bookings for one room by always taking the compatible booking that ends first.',
    time: 'O(n log n)', space: 'O(n)',
    code: [
      'jobs = sortedByFinish(bookings)',
      'chosen = []',
      'end = negativeInfinity',
      'for job in jobs',
      '  if job.start < end',
      '    continue',
      '  chosen.append(job)',
      '  end = job.finish',
      'return chosen'
    ],
    steps: [
      ['Order the bookings', 'Sort five bookings by finish time. A ends first at 3, even though B starts earlier.', 'Job: *A B C D E | Start: 1 0 3 4 5 | End: *3 4 5 7 8', 1],
      ['Take A', 'The room is free. Reserve it from 1 to 3 and record 3 as the next available time.', 'Job: +A B C D E | Start: 1 0 3 4 5 | End: *3 4 5 7 8 | Free: *3', 8],
      ['Skip B', 'B needs the room at 0. Its interval overlaps A, so the room still becomes free at 3.', 'Job: +A ~B C D E | Start: 1 *0 3 4 5 | End: 3 4 5 7 8 | Free: *3', 6],
      ['Share an endpoint', 'C starts exactly when A ends. Accept C and move the next free time to 5.', 'Job: +A ~B *C D E | Start: 1 0 *3 4 5 | End: 3 4 *5 7 8 | Free: *5', 8],
      ['Reject D', 'D would start at 4 while C still has the room. Keep the two bookings already selected.', 'Job: +A ~B +C ~D E | Start: 1 0 3 *4 5 | End: 3 4 5 7 8 | Free: *5', 6],
      ['Reserve the last slot', 'E starts at 5 and fits after C. Ending each reservation as early as possible left room for three bookings.', 'Job: +A ~B +C ~D *E | Start: 1 0 3 4 *5 | End: 3 4 5 7 *8 | Chosen: +A +C *E', 9]
    ],
    quiz: ['The room is free at 6. Which compatible booking finishes earliest?', '7 to 8', '5 to 7', '6 to 10', 'The booking from 5 to 7 starts too early. Of the two that fit, the one ending at 8 leaves more time.']
  },
  {
    id: 'huffman-coding',
    title: 'Huffman coding',
    summary: 'Combine the two lightest trees repeatedly to give frequent symbols short, unambiguous binary codes.',
    time: 'O(k log k)', space: 'O(k)',
    code: [
      'heap = minHeap(leavesByFrequency)',
      'while heap.size > 1',
      '  left = heap.popMin()',
      '  right = heap.popMin()',
      '  parent = node(left, right)',
      '  parent.weight = left.weight + right.weight',
      '  heap.push(parent)',
      'return heap.popMin()  // left 0, right 1'
    ],
    steps: [
      ['Count the symbols', 'The message has 25 symbols. Each distinct symbol starts as a leaf weighted by its count. The queue is shown in priority order.', 'Leaf: *P Q R S | Count: *2 4 7 12', 1],
      ['Remove two leaves', 'P and Q have the smallest counts. Put P on the left and Q on the right of a new node X.', 'Queue: R S | Count: 7 12 | X: *P *Q | Weight: 2 4', 5],
      ['Return X to the queue', 'X weighs 2 + 4 = 6. It comes before R, so X will take part in the next merge.', 'Queue: *X R S | Count: *6 7 12 | X: P Q', 7],
      ['Build Y', 'Join X and R in that order. Their total weight is 13, leaving S and Y in the queue.', 'Queue: S *Y | Count: 12 *13 | Y: *X *R | X: P Q', 7],
      ['Make a root', 'The final pair has weights 12 and 13. S becomes the left child of the root and Y the right.', 'Root: *25 | Child: *S *Y | Y: X R | X: P Q', 7],
      ['Read root-to-leaf paths', 'A left edge adds 0 and a right edge adds 1. To reach Q, go right, left, right. No leaf code starts another leaf code.', 'Leaf: S R P *Q | Code: +0 +11 +100 *101 | Bits: 1 2 3 *3', 8]
    ],
    quiz: ['For counts 3, 5, 6 and 10, what weight does the second merge produce?', '14', '11', '18', 'The first merge inserts 8. The lightest remaining weights are 6 and 8, which sum to 14.']
  },
  {
    id: 'when-greedy-fails',
    title: 'When greedy fails',
    summary: 'Compare a locally appealing choice with a better complete solution to disprove a proposed rule.',
    time: 'O(k + m)', space: 'O(m)',
    code: [
      'coins = []  // k values, largest first',
      'for value in values',
      '  while value <= remaining',
      '    coins.append(value)',
      '    remaining -= value',
      'if remaining > 0',
      '  return impossible',
      'return coins  // m coins taken'
    ],
    steps: [
      ['Try the largest coin first', 'Make 14 with unlimited coins of value 9, 7 and 1. Test the rule that always spends the largest coin that fits.', 'Values: *9 7 1 | Left: *14', 1],
      ['Spend 9', 'Subtract 9 from 14. The rule has committed to the largest coin and leaves 5 to pay.', 'Values: *9 7 1 | Taken: *9 | Left: *5', 5],
      ['Test 7', 'Another 9 is too large. A 7 also exceeds 5, leaving only unit coins.', 'Values: ~9 *7 1 | Taken: 9 | Left: *5', 3],
      ['Use unit coins', 'Take three coins of value 1 in succession. The balance drops from 5 to 4, then 3, then 2.', 'Values: ~9 ~7 *1 | Taken: 9 *1 *1 *1 | Left: *2', 5],
      ['Finish the greedy payment', 'Two more unit coins bring the balance to zero. The payment uses six coins.', 'Taken: 9 1 1 1 *1 *1 | Left: +0 | Count: *6', 8],
      ['Check a competing payment', 'Two 7s also make 14. There is no 14 coin, so two is optimal. One counterexample disproves the rule for general coin sets.', 'Greedy: 9 1 1 1 1 1 | Better: *7 *7 | Counts: 6 *2', 8]
    ],
    quiz: ['With coins 6, 4 and 1, which amount shows that taking the largest coin can fail?', '8', '10', '12', 'For 8 the rule takes 6, 1, 1. Two 4s use fewer coins. Both 10 and 12 take two coins either way.']
  },
  {
    id: 'subsets',
    title: 'Subsets',
    summary: 'Branch once to skip and once to take each distinct item, recording every possible selection.',
    time: 'O(n · 2ⁿ)', space: 'O(n) + output',
    code: [
      'visit(i, picked)',
      '  if i == items.length',
      '    save(copy(picked))',
      '    return',
      '  visit(i + 1, picked)',
      '  picked.push(items[i])',
      '  visit(i + 1, picked)',
      '  picked.pop()',
      'visit(0, [])'
    ],
    steps: [
      ['Start with two stamps', 'The choices are a kite K and a moon M. At index 0 the tray is empty and both decisions are open.', 'Stamp: *K M | Pick: ? ? | Tray: empty', 9],
      ['Skip the kite', 'Leave K out for the first branch. The next call decides whether to take M.', 'Stamp: ~K *M | Pick: no *? | Tray: empty', 5],
      ['Record the empty tray', 'Skip M too. Both decisions are final, so save a copy of the empty selection.', 'Stamp: ~K ~M | Pick: no *no | Saved: *empty', 3],
      ['Take only M', 'Return to the M decision, put M on the tray and save a second result.', 'Stamp: ~K *M | Pick: no *yes | Saved: empty *M', 3],
      ['Switch the first choice', 'Remove M as its call finishes. Back at index 0, take K to begin the second half of the search.', 'Stamp: *K M | Pick: *yes ? | Tray: *K | Saved: empty M', 6],
      ['Keep K alone', 'The first branch under K skips M. Saving a copy keeps this result safe when the tray changes.', 'Stamp: +K ~M | Pick: yes *no | Saved: empty M *K', 3],
      ['Take both', 'The last branch adds M to K. The two independent choices give four selections in total.', 'Stamp: +K *M | Pick: yes *yes | Saved: empty M K *KM', 3]
    ],
    quiz: ['How many subsets of four distinct stamps include one particular stamp?', '8', '4', '16', 'Fix that stamp in the tray. Each of the other three still has two choices, giving 2 × 2 × 2 results.']
  },
  {
    id: 'permutations',
    title: 'Permutations',
    summary: 'Fix one position at a time by swapping each unused item into it and undoing the swap after recursion.',
    time: 'O(n · n!)', space: 'O(n) + output',
    code: [
      'arrange(i)',
      '  if i == length(a)',
      '    save(copy(a))',
      '    return',
      '  for j from i to length(a) - 1',
      '    swap(a[i], a[j])',
      '    arrange(i + 1)',
      '    swap(a[i], a[j])',
      'arrange(0)'
    ],
    steps: [
      ['Choose the first seat', 'Three riders J, L and T can sit in any order. The first swap leaves J in seat 0.', 'Seat: 0 1 2 | Rider: *J L T | Fixed: *J', 6],
      ['Keep L second', 'Leave L in seat 1. T fills the only remaining seat, giving the first complete order.', 'Rider: +J +L *T | Saved: *JLT', 3],
      ['Exchange the last two', 'Return to seat 1 and swap L with T. Now L sits last. Save the second ordering that begins with J.', 'Rider: +J *T *L | Saved: JLT *JTL', 3],
      ['Restore the row', 'Undo the swap of L and T. The next choice for seat 0 must start with the row back in its original order.', 'Rider: J *L *T | Saved: JLT JTL', 8],
      ['Move L to the front', 'Swap seats 0 and 1. Keeping the last two riders in place gives LJT, and swapping them gives LTJ.', 'Rider: +L *T *J | Saved: JLT JTL *LJT *LTJ', 3],
      ['Try T first', 'Restore JLT, then swap J with T. The remaining pair L and J can again trade places.', 'Rider: *T L J | Fixed: *T | Saved: JLT JTL LJT LTJ', 6],
      ['Complete the list', 'Save TLJ and TJL. Each of three first riders had two possible neighbors, so there are six arrangements.', 'Rider: +T *J *L | Saved: JLT JTL LJT LTJ *TLJ *TJL', 3]
    ],
    quiz: ['Five different riders line up. If the first two seats are already assigned, how many orders remain?', '6', '10', '12', 'There are three choices for the next seat, two for the following seat and one for the last.']
  },
  {
    id: 'n-queens',
    title: 'N-Queens',
    summary: 'Place one queen in each row while ruling out occupied columns and both kinds of diagonal.',
    time: 'O(n · n!)', space: 'O(n)',
    code: [
      'place(r)  // start at row 1',
      '  if r > n',
      '    return true',
      '  for c from 1 to n',
      '    if blocked(c, r - c, r + c)',
      '      continue',
      '    mark(r, c)',
      '    if place(r + 1)',
      '      return true',
      '    unmark(r, c)',
      '  return false'
    ],
    steps: [
      ['Start in the corner', 'Try row 1, column 1 on a four by four board. Mark its column, row minus column and row plus column in three sets.', 'R1: *Q . . . | R2: . . . . | R3: . . . . | R4: . . . .', 7],
      ['Test the first safe column', 'In row 2, column 1 is occupied and column 2 is diagonal to the queen. Place a queen in column 3.', 'R1: Q . . . | R2: ~x ~x *Q . | R3: . . . . | R4: . . . .', 7],
      ['Find a blocked row', 'Row 3 has no safe square. Columns 1 and 3 are occupied, and the newer queen attacks 2 and 4.', 'R1: Q . . . | R2: . . Q . | R3: *x *x *x *x | R4: . . . .', 11],
      ['Undo and try column 4', 'Remove the second queen and try column 4. Row 3 now allows a queen in column 2, but all of row 4 is blocked.', 'R1: Q . . . | R2: . . . Q | R3: . Q . . | R4: *x *x *x *x', 11],
      ['Backtrack to row 1', 'No placement below the corner worked. Undo those marks and move the first queen to column 2.', 'R1: . *Q . . | R2: . . . . | R3: . . . . | R4: . . . .', 7],
      ['Fill two more rows', 'Only column 4 is safe in row 2. In row 3 the first safe column is 1.', 'R1: . Q . . | R2: . . . *Q | R3: *Q . . . | R4: . . . .', 7],
      ['Complete the board', 'Place the final queen in column 3. The call for row 5 succeeds because every row now has a safe queen.', 'R1: . +Q . . | R2: . . . +Q | R3: +Q . . . | R4: . . *Q .', 3]
    ],
    quiz: ['A queen sits at row 2, column 3. Which square in row 4 lies on its diagonal?', 'Column 5', 'Column 4', 'Column 6', 'Moving down two rows on a diagonal moves two columns left or right, reaching column 1 or 5.']
  },
  {
    id: 'maze',
    title: 'Maze backtracking',
    summary: 'Explore a corridor to its end, then retrace failed turns while keeping a record of visited cells.',
    time: 'O(rows × cols)', space: 'O(rows × cols)',
    code: [
      'walk(cell)',
      '  if wallOrSeen(cell)',
      '    return false',
      '  seen.add(cell)',
      '  path.push(cell)',
      '  if cell == exit',
      '    return true',
      '  for next in neighbors(cell)',
      '    if walk(next)',
      '      return true',
      '  path.pop()',
      '  return false'
    ],
    steps: [
      ['Enter the maze', 'Start at S. Dots are open, blocks are walls and E is the exit. Try right, down, left and up in that order.', 'R1: *S . . # | R2: . # # # | R3: . . . E', 5],
      ['Follow the top passage', 'Two moves right reach the third cell. Each p marks a cell on the current path.', 'R1: S p *p # | R2: . # # # | R3: . . . E', 5],
      ['Remove the dead end', 'The far end has walls and a visited neighbor. Pop it from the path and keep it marked as seen.', 'R1: S *p ~x # | R2: . # # # | R3: . . . E', 11],
      ['Return to the fork', 'The second cell also has no new neighbor. Pop it too. Both x cells stay visited.', 'R1: *S ~x ~x # | R2: . # # # | R3: . . . E', 11],
      ['Try the lower route', 'Go down twice from S. The bottom row has an open cell on the right.', 'R1: S ~x ~x # | R2: p # # # | R3: *p . . E', 5],
      ['Reach the exit', 'Three moves right reach E. Success returns through each call before it can pop a path cell, preserving the five moves.', 'R1: +S ~x ~x # | R2: +p # # # | R3: +p +p +p *E', 7]
    ],
    quiz: ['A depth-first walk finds an exit in 9 moves. A different branch reaches it in 6. What does the first-success version return?', 'The 9-move path', 'The 6-move path', 'Both paths', 'The first successful call ends the search. Breadth-first search would find a shortest path for equal-cost moves.']
  },
  {
    id: 'memoization',
    title: 'Memoization',
    summary: 'Save each recursive answer under its input so repeated calls can return immediately.',
    time: 'O(n)', space: 'O(n)',
    code: [
      'memo = {0: 1, 1: 1}',
      'ways(n)',
      '  if n in memo',
      '    return memo[n]',
      '  a = ways(n - 1)',
      '  b = ways(n - 2)',
      '  memo[n] = a + b',
      '  return memo[n]'
    ],
    steps: [
      ['Seed the cache', 'Count ways to climb five steps using strides of one or two. There is one empty climb and one way to climb a single step.', 'Steps: 0 1 2 3 4 5 | Memo: *1 *1 . . . .', 1],
      ['Follow the first calls', 'The answer for 5 needs the answer for 4. Keep descending through 3 and 2 until the call for 1 finds its value.', 'Calls: 5 4 3 2 *1 | Steps: 0 1 2 3 4 5 | Memo: 1 *1 . . . .', 4],
      ['Store the answer for 2', 'The call for 0 also returns 1. A climb of two steps has two possible endings, giving 1 + 1 = 2 ways.', 'Calls: 5 4 3 *2 | Steps: 0 1 2 3 4 5 | Memo: 1 1 *2 . . .', 7],
      ['Finish the call for 3', 'The cached answer for 1 combines with the new answer for 2. Store 2 + 1 = 3.', 'Calls: 5 4 *3 | Steps: 0 1 2 3 4 5 | Memo: 1 1 2 *3 . .', 7],
      ['Reuse an earlier result', 'The call for 4 has received 3 from its first child. Its second child asks for 2 and gets a cache hit, skipping both smaller calls.', 'Calls: 5 4 *2 | Steps: 0 1 2 3 4 5 | Memo: 1 1 *2 3 . .', 4],
      ['Save the count for 4', 'Add the two possible last-stride counts, 3 and 2. Store 5 ways to climb four steps.', 'Calls: 5 *4 | Steps: 0 1 2 3 4 5 | Memo: 1 1 2 3 *5 .', 7],
      ['Return the total', 'The final call reuses 3 ways to climb three steps. Together with 5 ways to climb four, that gives 8.', 'Calls: *5 | Steps: 0 1 2 3 4 5 | Memo: +1 +1 +2 +3 +5 *8', 8]
    ],
    quiz: ['ways(n) adds ways(n − 1) and ways(n − 2), saving each result. If values for 0 through 5 are cached, how many new entries does ways(7) add?', '2', '3', '7', 'Only 6 and 7 are missing. Calls for 5 and smaller return stored answers.']
  },
  {
    id: 'tabulation',
    title: 'Tabulation',
    summary: 'Fill a table from small cases upward so every dependency is ready before the next calculation.',
    time: 'O(n)', space: 'O(n)',
    code: [
      'cost = array(n + 1)',
      'cost[0] = 0',
      'for i from 1 to n',
      '  best = cost[i - 1]',
      '  if i >= 2',
      '    best = min(best, cost[i - 2])',
      '  cost[i] = fee[i] + best',
      'return cost[n]'
    ],
    steps: [
      ['Start at stop 0', 'Reach stop 5 by moving one or two stops at a time. Pay only when landing. The starting stop is free.', 'Stop: 0 1 2 3 4 5 | Fee: 0 6 2 7 3 4 | Cost: *0 . . . . .', 2],
      ['Price the first stop', 'Only stop 0 can lead to stop 1, so its cheapest arrival costs 0 + 6 = 6.', 'Stop: 0 1 2 3 4 5 | Fee: 0 *6 2 7 3 4 | Cost: 0 *6 . . . .', 7],
      ['Jump over a fee', 'Stop 2 can follow 0 or 1. Choose the lower cost of 0, then pay 2.', 'Stop: 0 1 2 3 4 5 | Fee: 0 6 *2 7 3 4 | Cost: *0 6 *2 . . .', 7],
      ['Fill stop 3', 'The previous costs are 6 and 2. Arriving via stop 2 costs 2 + 7 = 9.', 'Stop: 0 1 2 3 4 5 | Fee: 0 6 2 *7 3 4 | Cost: 0 6 *2 *9 . .', 7],
      ['Fill stop 4', 'Compare 9 at stop 3 with 2 at stop 2. The two-stop jump wins and the total becomes 5.', 'Stop: 0 1 2 3 4 5 | Fee: 0 6 2 7 *3 4 | Cost: 0 6 *2 9 *5 .', 7],
      ['Pay the last fee', 'The cheaper predecessor is stop 4. Adding 4 to 5 gives a minimum cost of 9 along stops 0, 2, 4 and 5.', 'Stop: 0 1 2 3 4 5 | Fee: 0 6 2 7 3 *4 | Cost: 0 6 2 9 5 *9 | Route: +0 +2 +4 *5', 8]
    ],
    quiz: ['You can advance one or two stops at a time. The minimum costs to stops 4 and 5 are 5 and 9. If stop 6 charges 8 on arrival, what is the minimum total cost to reach it?', '13', '17', '10', 'Choose the cheaper of stop 4 at 5 and stop 5 at 9, then add the new fee of 8.']
  },
  {
    id: 'grid-paths',
    title: 'Grid paths',
    summary: 'Count rightward and downward routes by adding the ways to arrive from the top and the left.',
    time: 'O(rows × cols)', space: 'O(cols)',
    code: [
      'ways = zeros(cols)',
      'ways[0] = 1',
      'for row in grid',
      '  for c from 0 to cols - 1',
      '    if row[c] is blocked',
      '      ways[c] = 0',
      '    else if c > 0',
      '      ways[c] += ways[c - 1]',
      'return ways[cols - 1]'
    ],
    steps: [
      ['Seed one route', 'Start at the top left of a three by four grid. The second cell of the middle row is blocked. Keep one count per column.', 'R1: *1 . . . | R2: . # . . | R3: . . . . | Ways: *1 0 0 0', 2],
      ['Cross the top', 'Each cell along the top can only be reached from its left. Carry the 1 across all four columns.', 'R1: 1 *1 *1 *1 | R2: . # . . | R3: . . . . | Ways: 1 *1 *1 *1', 8],
      ['Clear the obstacle', 'Keep the first count from above. At the wall, erase the previous 1 so no route passes through it.', 'R1: 1 1 1 1 | R2: 1 *# . . | R3: . . . . | Ways: 1 *0 1 1', 6],
      ['Finish the middle row', 'Just past the wall there is one route from above. The last cell receives one from above and one from the left.', 'R1: 1 1 1 1 | R2: 1 # *1 *2 | R3: . . . . | Ways: 1 0 *1 *2', 8],
      ['Pass beneath the wall', 'The bottom left count stays 1. The next cell has zero ways from above and one from the left.', 'R1: 1 1 1 1 | R2: 1 # 1 2 | R3: 1 *1 . . | Ways: 1 *1 1 2', 8],
      ['Combine at the finish', 'In the third column, 1 + 1 makes 2. At the destination, 2 from above plus 2 from the left gives four routes.', 'R1: 1 1 1 1 | R2: 1 # 1 2 | R3: 1 1 2 *4 | Ways: 1 1 2 *4', 9]
    ],
    quiz: ['An open cell has 5 paths from the cell above and 3 from the cell on its left. How many reach it?', '8', '15', '5', 'The final moves are distinct, so the two groups of paths add without overlap.']
  },
  {
    id: 'knapsack',
    title: '0/1 knapsack',
    summary: 'Maximize packed value under a weight limit by comparing the options to take or skip each item once.',
    time: 'O(nW)', space: 'O(W)',
    code: [
      'best = zeros(W + 1)',
      'for (weight, value) in items',
      '  for c from W down to weight',
      '    skip = best[c]',
      '    take = value + best[c - weight]',
      '    best[c] = max(skip, take)',
      'return best[W]'
    ],
    steps: [
      ['Set a limit of 5', 'Items A, B and C weigh 2, 3 and 4 and are worth 5, 6 and 9. With no items, every capacity has value zero.', 'Item: A B C | Weight: 2 3 4 | Value: 5 6 9 | Best: 0 0 0 0 0 *0', 1],
      ['Try A at full capacity', 'At capacity 5, taking A gives 5 plus the old value at capacity 3. Store 5.', 'Limit: 0 1 2 3 4 5 | Best: 0 0 0 *0 0 *5', 6],
      ['Work backward', 'Fill capacities 4, 3 and 2 in descending order. Smaller entries still exclude A when read, preventing a second copy.', 'Limit: 0 1 2 3 4 5 | Best: 0 0 *5 *5 *5 5', 6],
      ['Add B to A', 'At capacity 5, B leaves space for weight 2. The old value there is 5, so taking B gives 6 + 5 = 11.', 'Limit: 0 1 2 3 4 5 | Best: 0 0 *5 5 5 *11 | Packed: A *B', 6],
      ['Update smaller bags', 'At capacities 4 and 3, B fits alone. Its value 6 improves on 5, while capacity 2 still holds only A.', 'Limit: 0 1 2 3 4 5 | Best: 0 0 5 *6 *6 11', 6],
      ['Consider C', 'C leaves only one unit at capacity 5. Its 9 loses to 11, but at capacity 4 it beats 6. The best full bag contains A and B.', 'Limit: 0 1 2 3 4 5 | Best: 0 0 5 6 *9 *11 | Packed: +A +B', 7]
    ],
    quiz: ['Items A, B and C weigh 2, 3 and 4 and are worth 5, 6 and 9 respectively. With a capacity of 6, which pair gives the highest value within the limit?', 'A and C', 'B and C', 'A and B', 'A and C weigh 6 and give 14. B and C weigh 7, while A and B give only 11.']
  },
  {
    id: 'coin-change',
    title: 'Minimum coin change',
    summary: 'Build the fewest coins needed for each amount by trying every possible last coin with unlimited reuse.',
    time: 'O(kT)', space: 'O(T)',
    code: [
      'dp = fill(T + 1, infinity)',
      'dp[0] = 0',
      'for amount from 1 to T',
      '  for coin in coins',
      '    if coin <= amount',
      '      candidate = 1 + dp[amount - coin]',
      '      dp[amount] = min(dp[amount], candidate)',
      'if dp[T] == infinity return impossible',
      'return dp[T]'
    ],
    steps: [
      ['Set the target', 'Make 8 with coins worth 2, 4 and 5. Only zero has a known cost. A dash means no way is known yet.', 'Coin: 2 4 5 | Sum: 0 1 2 3 4 5 6 7 8 | Count: *0 - - - - - - - -', 2],
      ['Find the first reachable amount', 'No coin fits 1. A single 2 reaches the next amount from zero, while 3 remains unreachable.', 'Sum: 0 1 2 3 4 5 6 7 8 | Count: 0 - *1 - - - - - -', 7],
      ['Compare endings for 4', 'Ending with 2 costs two coins. Ending with 4 costs one, so keep the smaller count.', 'Sum: 0 1 2 3 4 5 6 7 8 | Count: 0 - 1 - *1 - - - - | Last: *4', 7],
      ['Use the largest coin', 'A single 5 covers amount 5. For 6, a last coin of 5 leaves an impossible 1, but 4 and 2 work.', 'Sum: 0 1 2 3 4 5 6 7 8 | Count: 0 - 1 - 1 *1 *2 - - | Six: 4 *2', 7],
      ['Reach 7', 'Start with the best payment for 5 and add 2. That makes two coins, and no single coin has value 7.', 'Sum: 0 1 2 3 4 5 6 7 8 | Count: 0 - 1 - 1 *1 2 *2 - | Seven: 5 *2', 7],
      ['Choose a last coin for 8', 'Adding 2 to the payment for 6 costs three coins. Adding 4 to the payment for 4 costs two. A last 5 would leave 3 unreachable.', 'Sum: 0 1 2 3 4 5 6 7 8 | Count: 0 - 1 - *1 1 2 2 *2 | Eight: +4 *4', 9]
    ],
    quiz: ['Using unlimited coins of 3 and 5, how many coins are needed to make 11?', '3', '2', 'Impossible', 'A 5 and two 3s make 11. Even the largest two coins sum to only 10.']
  },
  {
    id: 'longest-increasing-subsequence',
    title: 'Longest increasing subsequence',
    summary: 'Track the smallest possible ending value for every length of strictly rising subsequence seen so far.',
    time: 'O(n log n)', space: 'O(n)',
    code: [
      'tails = []',
      'for x in values',
      '  i = firstIndexAtLeast(tails, x)',
      '  if i == length(tails)',
      '    tails.append(x)',
      '  else',
      '    tails[i] = x',
      'return length(tails)'
    ],
    steps: [
      ['Start with 6', 'The first value creates a subsequence of length one. Each slot in tails stores the smallest ending value for its length.', 'Input: *6 2 7 4 4 8 3 | Length: 1 | Tails: *6', 5],
      ['Lower the first tail', 'Binary search finds 6 as the first tail at least 2. Replace it because more future values can extend a 2.', 'Input: 6 *2 7 4 4 8 3 | Length: 1 | Tails: *2', 7],
      ['Extend with 7', 'No tail is at least 7. Append it to record the length-two choice 2, 7.', 'Input: 6 2 *7 4 4 8 3 | Length: 1 2 | Tails: 2 *7', 5],
      ['Improve length two', 'The first 4 replaces 7. The pair 2, 4 ends lower while keeping the same length.', 'Input: 6 2 7 *4 4 8 3 | Length: 1 2 | Tails: 2 *4', 7],
      ['Handle equality', 'The next 4 replaces itself. Equal values cannot extend a strictly increasing sequence.', 'Input: 6 2 7 4 *4 8 3 | Length: 1 2 | Tails: 2 *4', 7],
      ['Reach length three', 'Append 8 because it exceeds every tail. One valid sequence is 2, 4, 8.', 'Input: 6 2 7 4 4 *8 3 | Length: 1 2 3 | Tails: 2 4 *8', 5],
      ['Keep the best length', 'The final 3 replaces 4. It occurs after 8, so the tails array itself need not be a valid subsequence. Its length is still three.', 'Input: 6 2 7 4 4 8 *3 | Tails: 2 *3 8 | Example: +2 +4 +8 | Result: *3', 8]
    ],
    quiz: ['If the current tails are 1, 5, 9 and the next value is 5, what happens?', 'The middle 5 stays 5', 'The 9 becomes 5', 'A new 5 is appended', 'The first tail greater than or equal to 5 is the middle entry. Replacing it preserves the strict ordering.']
  },
  {
    id: 'sequences',
    title: 'Longest common subsequence',
    summary: 'Match two strings in order while allowing gaps, keeping the best shared length for each pair of prefixes.',
    time: 'O(mn)', space: 'O(mn)',
    code: [
      'd = zeros(m + 1, n + 1)',
      'for i from 1 to m',
      '  for j from 1 to n',
      '    if a[i - 1] == b[j - 1]',
      '      d[i,j] = 1 + d[i - 1,j - 1]',
      '    else',
      '      d[i,j] = max(d[i - 1,j], d[i,j - 1])',
      'return d[m,n]'
    ],
    steps: [
      ['Compare MAP and MOP', 'Rows grow the prefix of MAP. Columns grow the prefix of MOP. A dash marks the empty prefix, which shares zero letters with any string.', 'B: - M O P | Empty: *0 0 0 0 | M: 0 . . . | MA: 0 . . .', 1],
      ['Match the first letters', 'Both prefixes end in M. Extend the empty match from the diagonal by one.', 'B: - M O P | Empty: *0 0 0 0 | M: 0 *1 . .', 5],
      ['Carry the match right', 'M differs from O and P. Each time, keep the 1 from the left because the row above has 0.', 'B: - M O P | Empty: 0 0 0 0 | M: 0 1 *1 *1', 7],
      ['Skip A', 'The letter A occurs nowhere in MOP. Keep the best earlier matches along the entire MA row.', 'B: - M O P | M: 0 1 1 1 | MA: 0 *1 *1 *1', 7],
      ['Start the last row', 'P differs from M and O, so the first two nonempty columns keep the shared M.', 'B: - M O P | MA: 0 1 1 1 | MAP: 0 *1 *1 .', 7],
      ['Finish with P', 'The final letters match. Extend the length 1 from MA and MO to get 2. The shared sequence MP skips one character in each word.', 'B: - M O P | MA: 0 1 *1 1 | MAP: 0 1 1 *2 | Shared: +M *P', 5]
    ],
    quiz: ['What is the longest shared subsequence length for BIRD and BARD?', '3', '2', '4', 'B, R and D appear in that order in both words. The unmatched I and A prevent a length of four.']
  },
  {
    id: 'edit-distance',
    title: 'Edit distance',
    summary: 'Find the cheapest sequence of single-character insertions, deletions and replacements that transforms one word into another.',
    time: 'O(mn)', space: 'O(mn)',
    code: [
      'd = table(m + 1, n + 1)',
      'for i from 0 to m set d[i,0] = i',
      'for j from 0 to n set d[0,j] = j',
      'for i from 1 to m',
      '  for j from 1 to n',
      '    cost = 0 if a[i-1] == b[j-1] else 1',
      '    d[i,j] = min(d[i-1,j] + 1,',
      '                 d[i,j-1] + 1,',
      '                 d[i-1,j-1] + cost)',
      'return d[m,n]'
    ],
    steps: [
      ['Turn IN into ONE', 'Each edit costs one. Fill the first column with the number of deletions needed to reach the empty string.', 'Target: - O N E | Empty: *0 . . . | I: *1 . . . | IN: *2 . . .', 2],
      ['Count initial insertions', 'Starting from an empty string, the target prefixes O, ON and ONE need one, two and three insertions.', 'Target: - O N E | Empty: 0 *1 *2 *3 | I: 1 . . . | IN: 2 . . .', 3],
      ['Replace I with O', 'One replacement on the diagonal beats deleting and inserting, which would cost two edits.', 'Target: - O N E | Empty: 0 1 2 3 | I: 1 *1 . . | IN: 2 . . .', 9],
      ['Finish the first row', 'After replacing I with O, insert N and then E. The costs for ON and ONE are 2 and 3.', 'Target: - O N E | Empty: 0 1 2 3 | I: 1 1 *2 *3 | IN: 2 . . .', 8],
      ['Keep the matching N', 'Turning IN into O costs 2. For ON, the final N already matches, so copy the diagonal cost of 1.', 'Target: - O N E | Empty: 0 1 2 3 | I: 1 *1 2 3 | IN: 2 2 *1 .', 9],
      ['Insert the final E', 'From ON, insert E at a cost of one more. The minimum is two edits, replacing I and appending E.', 'Target: - O N E | I: 1 1 2 3 | IN: 2 2 1 *2 | Words: IN ON *ONE', 10]
    ],
    quiz: ['What is the minimum number of single-letter insertions, deletions and substitutions needed to turn COLD into GOLDEN?', '3', '2', '4', 'Replace C with G and append E and N. The two required extra letters alone cannot remove the C.']
  },
  {
    id: 'bits-and-masks',
    title: 'Bits and masks',
    summary: 'Use a single selected bit to inspect, set, toggle or clear a flag without disturbing its neighbors.',
    time: 'O(1)', space: 'O(1)',
    code: [
      'mask = 1 << k',
      'wasOn = (flags & mask) != 0',
      'flags = flags | mask',
      'flags = flags | mask',
      'flags = flags ^ mask',
      'flags = flags & ~mask',
      'return (wasOn, flags)'
    ],
    steps: [
      ['Select bit 2', 'Start with five flags holding decimal 18. Index the bits from zero on the right. Shifting 1 left twice selects the bit worth 4.', 'Index: 4 3 2 1 0 | Flags: 1 0 0 1 0 | Mask: 0 0 *1 0 0', 1],
      ['Test the selected flag', 'AND keeps a 1 only where both inputs have a 1. The result is zero, so the selected flag was off.', 'Flags: 1 0 *0 1 0 | Mask: 0 0 1 0 0 | AND: 0 0 *0 0 0', 2],
      ['Turn it on', 'OR sets the selected bit and keeps the others. The new value is 18 + 4 = 22.', 'Before: 1 0 0 1 0 | Mask: 0 0 *1 0 0 | After: 1 0 *1 1 0', 3],
      ['Set it again', 'OR with the same mask leaves an existing 1 alone. The value remains 22.', 'Before: 1 0 *1 1 0 | Mask: 0 0 *1 0 0 | After: 1 0 *1 1 0', 4],
      ['Toggle the flag', 'XOR flips a bit when its mask bit is 1. This takes the selected flag back to zero and restores 18.', 'Before: 1 0 *1 1 0 | Mask: 0 0 *1 0 0 | After: 1 0 *0 1 0', 5],
      ['Clear it explicitly', 'Invert the mask and use AND. The selected bit must become zero regardless of its old state. Only the low five bits are shown.', 'Before: 1 0 0 1 0 | Invert: 1 1 *0 1 1 | After: 1 0 *0 1 0', 6]
    ],
    quiz: ['Which mask turns on bit 3 with OR when counting from zero at the right?', '01000', '00100', '00011', 'Bit 3 is worth 2 cubed, or 8. Its only 1 is fourth from the right.']
  },
  {
    id: 'bit-tricks',
    title: 'Counting set bits',
    summary: 'Remove the lowest remaining 1 in an unsigned integer on each pass to count its set bits.',
    time: 'O(k) for k set bits', space: 'O(1)',
    code: [
      'count = 0',
      'while x != 0',
      '  previous = x - 1',
      '  x = x & previous',
      '  count += 1',
      'return count'
    ],
    steps: [
      ['Start with 44', 'Write the number in six bits. Its rightmost 1 is worth 4, with two zeros following it.', 'Weight: 32 16 8 4 2 1 | x: 1 0 1 *1 0 0 | Count: *0', 1],
      ['Subtract one', 'Borrowing through the two trailing zeros turns them into ones. The bit worth 4 changes to zero, giving 43.', 'x: 1 0 1 1 0 0 | Prev: 1 0 1 *0 *1 *1', 3],
      ['Clear the low 1', 'AND keeps only shared ones. The two new low ones vanish along with the changed bit, leaving 40. Count one removal.', 'x: 1 0 1 1 0 0 | Prev: 1 0 1 0 1 1 | Next: 1 0 1 *0 0 0 | Count: *1', 5],
      ['Subtract from 40', 'The lowest 1 now sits at weight 8. Subtracting one produces 39, with three low ones.', 'x: 1 0 *1 0 0 0 | Prev: 1 0 *0 1 1 1', 3],
      ['Leave only 32', 'The AND of 40 and 39 retains only the leading bit. Two set bits have been removed.', 'x: 1 0 1 0 0 0 | Prev: 1 0 0 1 1 1 | Next: *1 0 0 0 0 0 | Count: *2', 5],
      ['Stop at zero', 'The numbers 32 and 31 share no set bits. The third removal leaves zero, so the original number contained three ones.', 'x: 1 0 0 0 0 0 | Prev: 0 1 1 1 1 1 | Next: *0 0 0 0 0 0 | Count: *3', 6]
    ],
    quiz: ['A loop clears the lowest set bit on each pass until the number reaches zero. How many iterations does binary 110011 need?', '4', '6', '2', 'There are four ones and each pass removes exactly one.']
  },
  {
    id: 'bitsets',
    title: 'Bitsets',
    summary: 'Store set membership as packed bits so a single machine operation can combine many elements at once.',
    time: 'O(⌈U/w⌉)', space: 'O(⌈U/w⌉)',
    code: [
      'both = emptyBitset(U)',
      'for i from 0 to ceil(U / w) - 1',
      '  both[i] = a[i] & b[i]',
      'word = id div w',
      'offset = id mod w',
      'mask = 1 << offset',
      'return (both[word] & mask) != 0'
    ],
    steps: [
      ['Pack eight IDs', 'Check which IDs appear on both guest lists. Use four bits per word and two words per list. A contains 0, 2, 4 and 6. B contains 1, 2, 5 and 6.', 'IDs: 3 2 1 0 7 6 5 4 | A: 0 1 0 1 0 1 0 1 | B: 0 1 1 0 0 1 1 0 | Both: *0000 *0000', 1],
      ['Intersect the first word', 'For IDs 0 through 3, AND combines 0101 and 0110. Only ID 2 appears on both lists.', 'Word: 0 1 | A: *0101 0101 | B: *0110 0110 | Both: *0100 0000', 3],
      ['Intersect the second word', 'For IDs 4 through 7, the shared bit is also at offset 2. In this word that means ID 6.', 'Word: 0 1 | A: 0101 *0101 | B: 0110 *0110 | Both: 0100 *0100', 3],
      ['Locate ID 6', 'Integer division of 6 by the word width 4 gives 1. Inspect the second word, starting the numbering at zero.', 'Word: 0 *1 | Both: 0100 *0100 | ID: *6', 4],
      ['Build the local mask', 'The remainder of 6 divided by 4 is 2. Shift a single 1 left by two places.', 'ID: 7 *6 5 4 | Offset: 3 *2 1 0 | Mask: 0 *1 0 0', 6],
      ['Test membership', 'The shared word AND the mask gives 0100. The result is nonzero, confirming that both lists contain 6.', 'ID: 7 *6 5 4 | Both: 0 *1 0 0 | Mask: 0 1 0 0 | AND: 0 *1 0 0', 7]
    ],
    quiz: ['With eight bits per word and zero-based indexing, where is ID 19 stored?', 'Word 2, offset 3', 'Word 3, offset 2', 'Word 2, offset 2', 'Dividing 19 by 8 gives quotient 2 and remainder 3.']
  },
  {
    id: 'p-vs-np',
    title: 'P vs NP',
    summary: 'Ask whether every decision problem with quickly checkable yes answers also has a polynomial-time solution.',
    time: 'O(n · 2ⁿ) search, O(n) check', space: 'O(n)',
    code: [
      'check(values, mask, target)',
      '  sum = 0',
      '  for i from 0 to n - 1',
      '    if mask[i] == 1',
      '      sum += values[i]',
      '  return sum == target',
      'for mask in allBitStrings(n)',
      '  if check(values, mask, target)',
      '    return true',
      'return false'
    ],
    steps: [
      ['Ask a yes-or-no question', 'Can a subset of 4, 7 and 9 sum to 13? Each mask chooses some entries. Start with 000, which chooses none.', 'Values: 4 7 9 | Mask: *0 *0 *0 | Sum: *0 | Target: 13', 7],
      ['Try the first two nonempty choices', 'Mask 001 selects only 9. Mask 010 selects only 7. Both totals fall short.', 'Mask: 000 001 *010 | Sum: 0 9 *7 | Target: 13', 8],
      ['Test a pair', 'Mask 011 selects 7 and 9. The sum is 16, so this mask fails too.', 'Values: 4 *7 *9 | Mask: 0 *1 *1 | Sum: *16 | Target: 13', 8],
      ['Move to the next mask', 'Mask 100 selects 4 alone. Searching this way can require checking all eight masks for three values.', 'Values: *4 7 9 | Mask: *1 0 0 | Sum: *4 | Target: 13', 8],
      ['Find a witness', 'Mask 101 picks 4 and 9, giving exactly 13. The search can stop at the sixth mask.', 'Values: *4 7 *9 | Mask: *1 0 *1 | Sum: *13 | Target: +13', 9],
      ['Verify the supplied answer', 'Given 101 directly, one scan checks the selected sum. This takes linear time if each addition fits in a machine word.', 'Values: 4 7 9 | Mask: +1 +0 +1 | Totals: 4 4 *13 | Target: +13', 6],
      ['Separate the two claims', 'P means polynomial-time solving. NP means polynomial-time verification of a yes witness. This slow search gives no lower bound. Whether P equals NP remains open.', 'Size: 3 4 5 6 | Masks: 8 16 32 *64 | Checks: 3 4 5 *6', 7]
    ],
    quiz: ['Match the bits from left to right with 3, 5, 7 and 11. Each 1 selects a value. Which mask gives a sum of 15?', '1110', '1001', '0110', 'Reading left to right, 1110 selects 3, 5 and 7. Their sum is 15, so checking that one mask suffices.']
  },
  {
    id: 'rod-cutting',
    title: 'Rod cutting',
    summary: 'Find the highest sale price by trying every first piece and using the best revenue for the remaining length.',
    time: 'O(n²)', space: 'O(n)',
    code: [
      'best = array(n + 1)',
      'best[0] = 0',
      'for length from 1 to n',
      '  best[length] = price[length]',
      '  for first from 1 to length - 1',
      '    rest = length - first',
      '    gain = price[first] + best[rest]',
      '    best[length] = max(best[length], gain)',
      'return best[n]'
    ],
    steps: [
      ['Read the price list', 'A rod has length 5. You can sell each positive integer length at its listed price. Cuts are free and waste no material.', 'Length: 0 1 2 3 4 5 | Price: - 2 6 7 9 13 | Best: *0 . . . . .', 2],
      ['Sell a unit piece', 'Length 1 has no possible cut. Its listed price of 2 becomes its best revenue.', 'Length: 0 1 2 3 4 5 | Price: - *2 6 7 9 13 | Best: 0 *2 . . . .', 4],
      ['Keep length 2 intact', 'Two units would sell for 2 + 2 = 4. Selling the whole piece earns 6, so keep that price.', 'Length: 0 1 2 3 4 5 | Price: - 2 *6 7 9 13 | Best: 0 2 *6 . . .', 8],
      ['Improve length 3', 'A unit piece leaves length 2, already worth 6. Taking 2 + 6 gives 8, beating the uncut price of 7.', 'Length: 0 1 2 3 4 5 | Price: - *2 6 7 9 13 | Best: 0 2 *6 *8 . . | Pieces: 1 2', 8],
      ['Split length 4 evenly', 'Two pieces of length 2 earn 12. A unit followed by the best length 3 earns only 10, and the uncut price is 9.', 'Length: 0 1 2 3 4 5 | Price: - 2 *6 7 9 13 | Best: 0 2 *6 8 *12 . | Pieces: 2 2', 8],
      ['Choose the final cuts', 'Take a unit worth 2 and use the best split of length 4 for another 12. No other first piece beats 14, which exceeds the uncut 13.', 'Length: 0 1 2 3 4 5 | Price: - 2 6 7 9 13 | Best: 0 2 6 8 12 *14 | Pieces: *1 +2 +2', 9]
    ],
    quiz: ['Lengths 1 through 6 sell for 2, 6, 7, 9, 13 and 16 respectively. Cuts are free. What is the best revenue for a rod of length 6?', '18', '16', '19', 'Three pieces of length 2 earn 18. No price exceeds 3 per unit, so no split can earn more.']
  },
  {
    id: 'sieve-of-eratosthenes',
    title: 'Sieve of Eratosthenes',
    summary: 'List primes through a limit by crossing off multiples of each surviving factor, starting at its square.',
    time: 'O(n log log n)', space: 'O(n)',
    code: [
      'prime = fill(n + 1, true)  // n >= 2',
      'prime[0] = prime[1] = false',
      'p = 2',
      'while p * p <= n',
      '  if prime[p]',
      '    for x from p * p to n step p',
      '      prime[x] = false',
      '  p += 1',
      'return indicesWhereTrue(prime)'
    ],
    steps: [
      ['Start with candidates', 'List the primes through 26. Exclude 0 and 1 because neither has exactly two positive divisors.', 'Low: *0 *1 2 3 4 5 6 7 8 | Mid: 9 10 11 12 13 14 15 16 17 | High: 18 19 20 21 22 23 24 25 26', 2],
      ['Cross off even composites', 'Keep 2 and start at its square, 4. Step by two through 26. Each highlighted number has 2 as a proper factor.', 'Low: ~0 ~1 +2 3 *4 5 *6 7 *8 | Mid: 9 *10 11 *12 13 *14 15 *16 17 | High: *18 19 *20 21 *22 23 *24 25 *26', 7],
      ['Move to 3', 'The multiple 6 is already gone. Starting at 9, mark multiples of 3. The newly removed values are 9, 15 and 21.', 'Low: ~0 ~1 +2 +3 ~4 5 ~6 7 ~8 | Mid: *9 ~10 11 ~12 13 ~14 *15 ~16 17 | High: ~18 19 ~20 *21 ~22 23 ~24 25 ~26', 7],
      ['Skip 4', 'The flag for 4 is false. Every multiple of 4 is also a multiple of 2, so skip this pass.', 'Low: ~0 ~1 +2 +3 *4 5 ~6 7 ~8 | Mid: ~9 ~10 11 ~12 13 ~14 ~15 ~16 17 | High: ~18 19 ~20 ~21 ~22 23 ~24 25 ~26', 5],
      ['Mark the square of 5', 'The next surviving factor is 5. Its square is 25, and the next multiple, 30, exceeds the limit.', 'Low: ~0 ~1 +2 +3 ~4 +5 ~6 7 ~8 | Mid: ~9 ~10 11 ~12 13 ~14 ~15 ~16 17 | High: ~18 19 ~20 ~21 ~22 23 ~24 *25 ~26', 7],
      ['Collect the survivors', 'The next test is 6 squared, which exceeds 26. Any composite through 26 has a factor at most 5. The nine surviving candidates are prime.', 'Prime: +2 +3 +5 +7 +11 +13 +17 +19 *23 | Count: *9', 9]
    ],
    quiz: ['When processing the prime 7 through a limit of 80, where should marking begin?', '49', '14', '77', 'Every smaller composite multiple of 7 has a factor below 7 and has already been marked.']
  },
  {
    id: 'euclid-gcd',
    title: 'Euclid’s GCD algorithm',
    summary: 'Replace a pair of integers by the divisor and remainder until the last nonzero divisor reveals their greatest common factor.',
    time: 'O(log min(a, b))', space: 'O(1)',
    code: [
      'gcd(a, b)  // positive integers',
      '  while b != 0',
      '    r = a mod b',
      '    a = b',
      '    b = r',
      '  return a'
    ],
    steps: [
      ['Measure two strips', 'Find the longest equal piece that divides strips of lengths 203 and 77 without leftovers. Start with the larger number first.', 'a: *203 | b: *77', 1],
      ['Find the leftover', 'Two copies of 77 cover 154. Subtracting from 203 leaves 49. Any common divisor of 203 and 77 must also divide 49.', 'Strip: 77 77 *49 | a: 203 | b: 77 | Rem: *49', 3],
      ['Reuse the remainder', 'A divisor of 77 and 49 also divides 203 because 203 equals two copies of 77 plus 49. The pair can shrink without losing any common divisor.', 'a: 203 *77 | b: 77 *49', 5],
      ['Divide 77 by 49', 'One copy of 49 leaves 28. Replace the pair with 49 and 28.', 'Strip: 49 *28 | a: 203 77 *49 | b: 77 49 *28', 5],
      ['Divide 49 by 28', 'Subtract one copy of 28 to get 21. The next pair is 28 and 21.', 'Strip: 28 *21 | a: 203 77 49 *28 | b: 77 49 28 *21', 5],
      ['Divide 28 by 21', 'The remainder drops to 7. The new pair is 21 and 7.', 'Strip: 21 *7 | a: 203 77 49 28 *21 | b: 77 49 28 21 *7', 5],
      ['Stop at an exact fit', 'Three copies of 7 fill 21 with no remainder. Return 7. It divides the original strips into 29 and 11 equal pieces.', 'Strip: 7 7 7 | a: 203 77 49 28 21 *7 | b: 77 49 28 21 7 *0 | Pieces: +29 +11', 6]
    ],
    quiz: ['Starting from 84 and 30, which pair appears after two loop iterations?', '24 and 6', '30 and 24', '6 and 0', 'The first remainder is 24. Dividing 30 by 24 then leaves 6, so the second pair is 24 and 6.']
  }
]
