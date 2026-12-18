export default [
  {
    id: "queues",
    title: "Queues",
    summary: "Items join at the back and leave from the front in order of arrival.",
    time: "O(1) per operation",
    space: "O(n)",
    code: [
      "put(x)",
      "  append x at tail",
      "take()",
      "  if empty return EMPTY",
      "  x = remove head",
      "  return x"
    ],
    steps: [
      ["Open the line", "Print job J4 arrives first. It occupies both the head and the tail.", "Line: *J4 | Printed: ~none", 2],
      ["Queue a second job", "J9 joins on the right. J4 keeps its place at the head.", "Line: J4 *J9 | Printed: ~none", 2],
      ["Check for work", "The printer asks for a job. The head points to J4, so the line has work.", "Line: *J4 J9 | Printed: ~none", 4],
      ["Remove the head", "Detach J4 and advance the head to J9. The printer now receives J4.", "Line: *J9 | Printed: +J4", 5],
      ["Accept a late arrival", "J1 joins behind J9 even though its job number is smaller.", "Line: J9 *J1 | Printed: +J4", 2],
      ["Serve the next job", "Return J9 to the printer. J1 is the only job still waiting.", "Line: J1 | Printed: +J4 *J9", 6]
    ],
    quiz: [
      "A line holds P then Q. Take one, add R, then take one more. Which item leaves second?",
      "Q",
      "P",
      "R",
      "P leaves first. R joins behind Q, so the second removal takes Q."
    ]
  },
  {
    id: "circular-buffer",
    title: "Circular Buffer",
    summary: "Read and write positions wrap around a fixed array so freed slots can be reused.",
    time: "O(1) per operation",
    space: "O(capacity)",
    code: [
      "put(x)",
      "  if count == capacity return FULL",
      "  slots[write] = x",
      "  write = (write + 1) mod capacity",
      "  count += 1",
      "take()",
      "  if count == 0 return EMPTY",
      "  x = slots[read]",
      "  read = (read + 1) mod capacity",
      "  count -= 1",
      "  return x"
    ],
    steps: [
      ["Find the next slot", "Three readings fill slots 0 through 2. One slot remains for the next write.", "Slots: 6 8 4 *· | Read: 0 | Write: 3 | Count: 3", 2],
      ["Store a reading", "Write 7 at position 3, the last physical slot.", "Slots: 6 8 4 *7 | Read: 0 | Write: 3 | Count: 3", 3],
      ["Wrap to zero", "Advancing past 3 gives 4 mod 4, which is 0. The count rises to 4.", "Slots: *6 8 4 7 | Read: 0 | Write: *0 | Count: 4", 5],
      ["Reject an extra write", "A request to store 9 fails because all four slots hold unread data.", "Slots: 6 8 4 7 | Status: *FULL | Count: 4", 2],
      ["Free a slot", "Take 6 from slot 0. The read position moves to 1 and the count falls to 3.", "Slots: ~· *8 4 7 | Read: 1 | Write: 0 | Count: 3", 10],
      ["Use the gap", "Retry the write of 9. It lands in slot 0 after 7 in arrival order.", "Slots: *9 8 4 7 | Order: 8 4 7 *9 | Read: 1 | Write: 0", 3],
      ["Recognize a full ring", "Both positions now equal 1. The count of 4 distinguishes a full ring from an empty one.", "Slots: 9 *8 4 7 | Read: 1 | Write: 1 | Count: *4", 5]
    ],
    quiz: [
      "A ring holds six slots numbered 0 through 5. Two successful writes start at slot 5. Where will the next write go after space is available?",
      "1",
      "0",
      "2",
      "The writes use 5 and 0. The next position is 1."
    ]
  },
  {
    id: "deques",
    title: "Deques",
    summary: "Both ends of a sequence support insertion and removal in constant time.",
    time: "O(1) per operation",
    space: "O(n)",
    code: [
      "for command in commands",
      "  if command is addLeft(x) prepend x",
      "  if command is addRight(x) append x",
      "  if command is takeLeft and nonempty",
      "    emit and unlink the leftmost item",
      "  if command is takeRight and nonempty",
      "    emit and unlink the rightmost item"
    ],
    steps: [
      ["Start on the right", "Task B enters an empty work list. Either end now reaches B.", "Tasks: *B", 3],
      ["Append routine work", "Task C joins on the right, leaving B first.", "Tasks: B *C", 3],
      ["Insert urgent work", "Put A on the left. It can be handled before B and C.", "Tasks: *A B C", 2],
      ["Hand off the newest routine task", "A helper takes C from the right. B becomes the rightmost item.", "Tasks: A B | Helper: *C", 7],
      ["Handle the urgent task", "The main worker takes A from the left. Only B remains.", "Tasks: *B | Worker: +A | Helper: +C", 5],
      ["Add another urgent task", "Place D at the left end. B is still available to the helper on the right.", "Tasks: *D B | Worker: +A | Helper: +C", 2]
    ],
    quiz: [
      "Start with 2, 5 from left to right. Add 8 on the left, then take twice from the right. What remains?",
      "8",
      "2",
      "5",
      "The sequence becomes 8, 2, 5. The two removals take 5 and then 2."
    ]
  },
  {
    id: "monotonic-stack",
    title: "Monotonic Stack",
    summary: "Each incoming number pops smaller values from the top and becomes their first greater neighbor to the right.",
    time: "O(n)",
    space: "O(n)",
    code: [
      "answer = array of n missing values",
      "pending = empty stack",
      "for i from 0 to n - 1",
      "  while pending and a[pending.top] < a[i]",
      "    j = pending.pop()",
      "    answer[j] = a[i]",
      "  pending.push(i)",
      "return answer"
    ],
    steps: [
      ["Wait for a larger value", "For each number we want the first larger number to its right. Push index 0, shown by its value 5.", "Input: *5 2 4 4 7 3 | Stack: *5 | Next: · · · · · ·", 7],
      ["Keep a smaller value", "The 2 cannot resolve 5. Push its index above the first one.", "Input: 5 *2 4 4 7 3 | Stack: 5 *2 | Next: · · · · · ·", 7],
      ["Resolve the top", "The first 4 beats 2. Pop the index of 2 and record 4 in its answer slot.", "Input: 5 2 *4 4 7 3 | Stack: 5 | Next: · *4 · · · ·", 6],
      ["Preserve equal entries", "Push the first 4, then the second. Equal values both need a strictly larger neighbor.", "Input: 5 2 4 *4 7 3 | Stack: 5 4 *4 | Next: · +4 · · · ·", 7],
      ["Clear three entries", "The 7 resolves both copies of 4 and then 5. Each index leaves the stack once.", "Input: 5 2 4 4 *7 3 | Stack: ~empty | Next: *7 +4 *7 *7 · ·", 6],
      ["Keep the final pair", "Push 7 and then 3. Neither has a larger number to its right.", "Input: 5 2 4 4 7 *3 | Stack: 7 *3 | Next: +7 +4 +7 +7 · ·", 7],
      ["Return the answers", "The last two slots stay blank because their indices never came off the stack.", "Next: +7 +4 +7 +7 *· *·", 8]
    ],
    quiz: [
      "For 6, 1, 6, 8, what is the first strictly greater value to the right of the first 6?",
      "8",
      "6",
      "1",
      "The 1 is smaller and the second 6 ties. Only 8 satisfies the strict comparison."
    ]
  },
  {
    id: "monotonic-queue",
    title: "Monotonic Queue",
    summary: "A decreasing line of candidates exposes the maximum as a window moves one position at a time.",
    time: "O(n)",
    space: "O(k) extra",
    code: [
      "q = empty deque",
      "for i from 0 to n - 1",
      "  while q and q.front <= i - k",
      "    q.popFront()",
      "  while q and a[q.back] <= a[i]",
      "    q.popBack()",
      "  q.pushBack(i)",
      "  if i >= k - 1 emit a[q.front]"
    ],
    steps: [
      ["Start a window of three", "Store the index of 8. The candidate row shows values in order from front to back.", "Input: *8 3 5 2 6 1 | Picks: *8", 7],
      ["Retain a backup", "Append 3 behind 8. It might be useful after 8 leaves the window.", "Input: 8 *3 5 2 6 1 | Picks: 8 *3", 7],
      ["Drop a weaker candidate", "The newer 5 beats 3 and will last longer. Remove 3 from the back.", "Input: 8 3 *5 2 6 1 | Picks: 8 | Drop: *3", 6],
      ["Read the front", "Append 5. The first full window contains 8, 3 and 5, so emit 8.", "Window: *8 3 5 | Picks: *8 5 | Max: +8", 8],
      ["Expire the oldest index", "The next window starts at index 1. Remove 8 from the front because its index is 0.", "Window: 3 5 *2 | Picks: *5 | Max: +8", 4],
      ["Keep the new maximum", "Append 2 behind 5. The front supplies 5 as the maximum for the second window.", "Window: 3 *5 2 | Picks: *5 2 | Max: +8 *5", 8],
      ["Replace both candidates", "The incoming 6 removes 2 and 5 from the back. Append its index and emit 6.", "Window: 5 2 *6 | Picks: *6 | Max: +8 +5 *6", 8],
      ["Finish the scan", "The last 1 sits behind 6. Emit 6 again for the window ending at 1.", "Window: 2 *6 1 | Picks: *6 1 | Max: +8 +5 +6 *6", 8]
    ],
    quiz: [
      "For windows of width two over 4, 7, 2, 3, which maxima are emitted?",
      "7, 7, 3",
      "4, 7, 3",
      "7, 7, 7",
      "The first two pairs contain 7. It expires as the pair 2, 3 enters view."
    ]
  },
  {
    id: "hash-tables",
    title: "Hash Tables",
    summary: "A function turns each key into a bucket number where its associated value can be found or updated.",
    time: "O(1) average per operation",
    space: "O(n + m)",
    code: [
      "put(key, value)",
      "  b = key mod m",
      "  for pair in buckets[b]",
      "    if pair.key == key",
      "      pair.value = value",
      "      return",
      "  append (key, value) to buckets[b]"
    ],
    steps: [
      ["Choose a bucket", "Use m = 5 buckets to track stock by item ID. Dividing 12 by 5 leaves remainder 2.", "Index: 0 1 *2 3 4 | IDs: · · · · ·", 2],
      ["Store a pair", "Bucket 2 is empty. Add item 12 with stock 6.", "IDs: · · *12 · · | Stock: · · *6 · ·", 7],
      ["Route another item", "Item 9 gives remainder 4, so its stock belongs in bucket 4.", "Index: 0 1 2 3 *4 | IDs: · · 12 · ·", 2],
      ["Record the count", "Store 3 units of item 9 in the empty bucket.", "IDs: · · 12 · *9 | Stock: · · 6 · *3", 7],
      ["Check the original key", "A delivery changes the stock of item 12. Check that the key in bucket 2 matches 12.", "IDs: · · *12 · 9 | Stock: · · 6 · 3", 4],
      ["Update in place", "Replace 6 with 10. There are still two item records.", "IDs: · · 12 · 9 | Stock: · · *10 · 3", 5]
    ],
    quiz: [
      "With bucket number equal to key mod 5, which bucket receives key 38?",
      "3",
      "2",
      "4",
      "The nearest lower multiple of 5 is 35. The remainder is 3."
    ]
  },
  {
    id: "collision-handling",
    title: "Collision Handling",
    summary: "When a key lands on an occupied slot, a linear scan looks for a match or a vacancy.",
    time: "O(m) worst case",
    space: "O(1) extra",
    code: [
      "insert(key)",
      "  i = key mod m",
      "  repeat m times",
      "    if slot[i] == key return PRESENT",
      "    if slot[i] is empty",
      "      slot[i] = key",
      "      return ADDED",
      "    i = (i + 1) mod m",
      "  return FULL"
    ],
    steps: [
      ["Start at the home slot", "With m = 5 slots, key 14 starts at index 4. Key 9 already occupies it.", "Index: 0 1 2 3 4 | Slots: 5 · · 3 *9 | Key: 14", 2],
      ["Compare keys", "The stored 9 differs from 14, so the scan must continue.", "Slots: 5 · · 3 *9 | Key: *14", 4],
      ["Wrap around", "Advance from index 4 to index 0. Key 5 occupies this slot too.", "Index: *0 1 2 3 4 | Slots: *5 · · 3 9", 8],
      ["Find a vacancy", "Index 1 is empty. This is the third slot examined.", "Index: 0 *1 2 3 4 | Slots: 5 *· · 3 9", 5],
      ["Store the key", "Place 14 at index 1. The other keys keep their positions.", "Slots: 5 *14 · 3 9 | Path: 4 0 *1", 6],
      ["Catch a duplicate", "A second request to insert 14 follows the same path and finds the existing key.", "Slots: 5 *14 · 3 9 | Path: 4 0 *1", 4]
    ],
    quiz: [
      "A table of size 7 has keys in slots 5 and 6 only. Where does a new key with home slot 5 land under linear probing?",
      "0",
      "4",
      "1",
      "The scan passes slots 5 and 6, then wraps to the empty slot 0."
    ]
  },
  {
    id: "resizing",
    title: "Resizing a Hash Table",
    summary: "When the load grows too high, a larger bucket array gives every stored key a fresh destination.",
    time: "O(n + m)",
    space: "O(n + m)",
    code: [
      "if count / m > 0.75",
      "  fresh = 2 * m empty buckets",
      "  for key in old buckets",
      "    i = key mod (2 * m)",
      "    append key to fresh[i]",
      "  buckets = fresh",
      "  m = 2 * m"
    ],
    steps: [
      ["Measure the load", "Four keys in four buckets give a load of 1, above the threshold of 0.75.", "Old: 4 1 6 11 | Load: *1", 1],
      ["Double the capacity", "Allocate eight empty buckets. The old array still holds the keys.", "Old: 4 1 6 11 | Fresh: · · · · · · · · | Size: *8", 2],
      ["Move key 4", "Key 4 used to have remainder 0. With divisor 8 it goes to bucket 4.", "Old: *4 1 6 11 | Fresh: · · · · *4 · · ·", 5],
      ["Keep key 1 near the front", "The new remainder for 1 stays 1.", "Old: ~4 *1 6 11 | Fresh: · *1 · · 4 · · ·", 5],
      ["Recompute for 6", "Key 6 moves from bucket 2 to bucket 6.", "Old: ~4 ~1 *6 11 | Fresh: · 1 · · 4 · *6 ·", 5],
      ["Switch arrays", "Key 11 still lands at 3. Use the new array with four keys in eight buckets.", "Buckets: · 1 · *11 4 · 6 · | Load: *0.5", 7]
    ],
    quiz: [
      "A table grows from 6 to 12 buckets. Where does key 31 go using remainder indexing?",
      "7",
      "1",
      "5",
      "31 divided by 12 leaves 7. The old divisor of 6 gave 1."
    ]
  },
  {
    id: "sets-and-maps",
    title: "Sets and Maps",
    summary: "One collection records distinct keys while another keeps a count attached to each key.",
    time: "O(n) expected",
    space: "O(n)",
    code: [
      "seen = empty set",
      "counts = empty map",
      "for tag in tags",
      "  seen.add(tag)",
      "  counts[tag] = counts.get(tag, 0) + 1",
      "return size(seen), counts"
    ],
    steps: [
      ["Read the first tag", "Add oak to the set. The map starts its count at zero and adds one.", "Tags: *oak fir oak elm fir | Keys: *oak | Counts: *1", 5],
      ["Add a new species", "Fir appears for the first time. It gets its own entry.", "Tags: oak *fir oak elm fir | Keys: oak *fir | Counts: 1 *1", 5],
      ["Recognize a repeat", "Adding oak again leaves the two distinct keys unchanged.", "Tags: oak fir *oak elm fir | Keys: *oak fir | Counts: 1 1", 4],
      ["Count the repeat", "Read the current count for oak and raise it from 1 to 2.", "Keys: *oak fir | Counts: *2 1", 5],
      ["Add elm", "A third distinct key appears, with a starting count of 1.", "Tags: oak fir oak *elm fir | Keys: oak fir *elm | Counts: 2 1 *1", 5],
      ["Finish the tally", "The final fir raises its count to 2. Five tags represent three species.", "Keys: oak *fir elm | Counts: 2 *2 1 | Unique: +3", 6]
    ],
    quiz: [
      "After reading A, B, B, A, B, how many distinct keys are there and what is the count for B?",
      "2 keys and 3 Bs",
      "5 keys and 3 Bs",
      "2 keys and 2 Bs",
      "Only A and B are distinct. B occurs in positions 2, 3 and 5."
    ]
  },
  {
    id: "bloom-filters",
    title: "Bloom Filters",
    summary: "Several hashes set bits so a missing bit proves absence while all hits allow a false positive.",
    time: "O(k) per operation",
    space: "O(m) bits",
    code: [
      "add(key)",
      "  for i in hashes(key)",
      "    bits[i] = 1",
      "check(key)",
      "  for i in hashes(key)",
      "    if bits[i] == 0 return ABSENT",
      "  return MAYBE"
    ],
    steps: [
      ["Hash the first key", "Use two hash functions and seven bits numbered from 0 to 6. Pine maps to positions 1 and 4.", "Bits: 0 *0 0 0 *0 0 0 | Pine: 1 4", 2],
      ["Set two bits", "Write ones at both positions. The bit array keeps no copy of pine.", "Bits: 0 *1 0 0 *1 0 0 | Pine: 1 4", 3],
      ["Share a bit", "Ash maps to 4 and 6. Position 4 stays set and position 6 changes to one.", "Bits: 0 1 0 0 +1 0 *1 | Ash: 4 6", 3],
      ["Rule out a key", "Yew maps to 1 and 3. The zero at 3 proves yew was never added.", "Bits: 0 +1 0 *0 1 0 1 | Yew: 1 *3", 6],
      ["Check a known key", "Both positions for pine are set. The test returns a possible match.", "Bits: 0 *1 0 0 *1 0 1 | Pine: 1 4 | Result: *MAYBE", 7],
      ["See a false positive", "Beech maps to 1 and 6. Pine and ash set those bits, so beech passes despite never being added.", "Bits: 0 *1 0 0 1 0 *1 | Beech: 1 6 | Result: *MAYBE", 7]
    ],
    quiz: [
      "A query checks bits with values 1, 0, 1. What can a filter with no deletions conclude?",
      "Definitely absent",
      "Definitely present",
      "Possibly present",
      "Inserting the key would have set all three bits. A zero rules it out."
    ]
  },
  {
    id: "binary-trees",
    title: "Binary Trees",
    summary: "Each node has a left and a right child slot, and a leaf has both slots empty.",
    time: "O(n)",
    space: "O(h)",
    code: [
      "leaves(node)",
      "  if node is empty return 0",
      "  if both children are empty return 1",
      "  left = leaves(node.left)",
      "  right = leaves(node.right)",
      "  return left + right"
    ],
    steps: [
      ["Start at 8", "The root has two children, so count the leaves under 3 first.", "Tree: *8 3 6 _ 2", 4],
      ["Inspect 3", "Node 3 has a right child. Its empty left slot contributes zero.", "Tree: 8 *3 6 _ 2 | Left: *0", 2],
      ["Find a leaf", "Both slots below 2 are empty. Return one to node 3.", "Tree: 8 3 6 _ *2 | Right: *1", 3],
      ["Finish the left branch", "Node 3 returns zero plus one. The root now has its left count.", "Tree: 8 *3 6 _ +2 | Left: *1", 6],
      ["Count the other leaf", "Node 6 also has no children, so the right count is one.", "Tree: 8 3 *6 _ +2 | Counts: 1 *1", 3],
      ["Combine at 8", "The two branches contribute one leaf each. Only 2 and 6 count.", "Tree: *8 3 +6 _ +2 | Leaves: *2", 6]
    ],
    quiz: [
      "How many leaves are in a chain of five nodes?",
      "1",
      "4",
      "5",
      "Only the last node in the chain has no children."
    ]
  },
  {
    id: "tree-traversals",
    title: "Tree Traversals",
    summary: "Visit the left branch, record the current node, then visit the right branch to produce an inorder sequence.",
    time: "O(n)",
    space: "O(h)",
    code: [
      "inorder(node)",
      "  if node is empty return",
      "  inorder(node.left)",
      "  emit node.value",
      "  inorder(node.right)"
    ],
    steps: [
      ["Descend from M", "Pause M and enter its left branch at T.", "Tree: M *T A _ R", 3],
      ["Record T", "The left slot of T is empty. T is the first value emitted.", "Tree: M *T A _ R | Order: *T", 4],
      ["Turn right at T", "Enter R before returning to the root.", "Tree: M +T A _ *R | Order: +T", 5],
      ["Record R", "R has no left child, so append R immediately.", "Tree: M +T A _ *R | Order: +T *R", 4],
      ["Resume M", "After R and T return, emit M between its two branches.", "Tree: *M +T A _ +R | Order: +T +R *M", 4],
      ["Finish with A", "The right branch contains only A. The shape of the tree determines this order.", "Tree: +M +T *A _ +R | Order: +T +R +M *A", 4]
    ],
    quiz: [
      "Root B has left child F and right child D. What is their inorder sequence?",
      "F B D",
      "B F D",
      "F D B",
      "Visit F before its parent B, then visit D."
    ]
  },
  {
    id: "lowest-common-ancestor",
    title: "Lowest Common Ancestor",
    summary: "Find the deepest node shared by both paths from the root to two given nodes.",
    time: "O(n)",
    space: "O(h)",
    code: [
      "shared(node, a, b)",
      "  if node is empty return empty",
      "  if node equals a or b return node",
      "  L = shared(node.left, a, b)",
      "  R = shared(node.right, a, b)",
      "  if L and R return node",
      "  return L or R"
    ],
    steps: [
      ["Look for 4 and 9", "Both targets exist in this tree. Search the left side of 12 first.", "Tree: 12 *6 20 4 9 | Seek: 4 9", 4],
      ["Match 4", "The left call from 6 finds a target and returns 4.", "Tree: 12 6 20 *4 9 | At6: *4", 3],
      ["Match 9", "The right call from 6 returns the other target.", "Tree: 12 6 20 +4 *9 | At6: 4 *9", 3],
      ["Join the paths", "Both calls returned a node. Their paths first meet at 6 on the way up.", "Tree: 12 *6 20 +4 +9 | At12: *6", 6],
      ["Search the other side", "Neither child of 20 exists, so 20 returns an empty result.", "Tree: 12 +6 *20 4 9 | At12: 6 *none", 7],
      ["Pass 6 up", "Only the left call at 12 returned a node. Keep that deeper answer.", "Tree: 12 *6 +20 4 9 | Answer: *6", 7]
    ],
    quiz: [
      "If 7 is the parent of 2, which node is their lowest common ancestor?",
      "7",
      "2",
      "The parent of 7",
      "A node counts as its own ancestor, so both paths include 7."
    ]
  },
  {
    id: "binary-search-trees",
    title: "Binary Search Trees",
    summary: "Compare a target with one key at a time and follow the smaller keys left or the larger keys right.",
    time: "O(h)",
    space: "O(1)",
    code: [
      "find(node, target)",
      "  while node exists",
      "    if target == node.key return node",
      "    if target < node.key",
      "      node = node.left",
      "    else node = node.right",
      "  return missing"
    ],
    steps: [
      ["Seek 16", "Start at 11. Its key differs from the target.", "Tree: *11 5 19 3 7 14 22 | Seek: 16", 3],
      ["Take the larger side", "Since 16 exceeds 11, skip the whole left branch and move to 19.", "Tree: ~11 ~5 *19 ~3 ~7 14 22 | Seek: 16", 6],
      ["Check 19", "The target is smaller than 19. Every key on the right of 19 is too large.", "Tree: ~11 ~5 *19 ~3 ~7 14 ~22 | Seek: 16", 4],
      ["Move to 14", "Take the left link from 19. The remaining candidate is 14.", "Tree: ~11 ~5 ~19 ~3 ~7 *14 ~22 | Seek: 16", 5],
      ["Follow the right link", "The target exceeds 14, but the right link of 14 is empty.", "Tree: 11 5 19 3 7 *14 22 | Next: *none", 6],
      ["Report the miss", "The search ran out of nodes after visiting only three keys.", "Path: +11 +19 +14 | Result: *miss", 7]
    ],
    quiz: [
      "Searching for 23, you reach 28 after moving right at 17. Which link comes next?",
      "Left from 28",
      "Right from 28",
      "Left from 17",
      "Since 17 is less than 23 and 23 is less than 28, follow the left link at 28."
    ]
  },
  {
    id: "bst-deletion",
    title: "BST Deletion",
    summary: "Remove a key with two children by borrowing the smallest key in its right branch and unlinking the original copy.",
    time: "O(h)",
    space: "O(1)",
    code: [
      "removeWithTwoChildren(node)",
      "  parent = node",
      "  next = node.right",
      "  while next.left exists",
      "    parent, next = next, next.left",
      "  node.key = next.key",
      "  replace parent link to next with next.right",
      "  return node"
    ],
    steps: [
      ["Remove 10", "The root has two children. Begin with 10 as the parent of the candidate.", "Tree: *10 5 17 3 9 13 22 | Parent: *10", 2],
      ["Enter the right branch", "Start at 17 to look for the smallest key greater than 10.", "Tree: 10 5 *17 3 9 13 22 | Parent: 10", 3],
      ["Step left", "Move to 13 and remember 17 as its parent.", "Tree: 10 5 17 3 9 *13 22 | Parent: *17", 5],
      ["Choose 13", "There is no smaller key below 13 on the left. It can replace 10.", "Tree: 10 5 17 3 9 *13 22 | Next: *13", 4],
      ["Copy the key", "Put 13 at the root. Two copies now exist for one step.", "Tree: *13 5 17 3 9 *13 22", 6],
      ["Unlink the old copy", "The old 13 has no right child, so clear the left link of 17.", "Tree: +13 5 *17 3 9 _ 22 | Keys: 3 5 9 *13 17 22", 7]
    ],
    quiz: [
      "The successor is 25, the left child of 30. Its right child is 27. What replaces the link from 30 to 25?",
      "A link to 27",
      "An empty link",
      "A link to 30",
      "The successor has no left child. Its right branch takes its former place under 30."
    ]
  },
  {
    id: "balanced-trees",
    title: "Balanced Trees",
    summary: "After insertion, rotate the first node on the way up whose two subtrees differ in height by two.",
    time: "O(log n)",
    space: "O(log n)",
    code: [
      "insert(root, key)",
      "  insert key as a search tree leaf",
      "  for node on path back to root",
      "    update height of node",
      "    if abs(balance(node)) < 2 continue",
      "    child = taller child of node",
      "    if child == node.left and child leans right",
      "      rotate left at child",
      "    if child == node.right and child leans left",
      "      rotate right at child",
      "    rotate node toward its shorter side",
      "    refresh heights of rotated nodes",
      "    stop"
    ],
    steps: [
      ["Insert 20", "Start with root 30 and left child 10. Since 10 < 20 < 30, attach 20 on the right of 10.", "Tree: 30 10 _ _ *20", 2],
      ["Check 10", "With empty slots at height zero, node 10 has child heights zero and one. It can stay.", "Tree: 30 *10 _ _ 20 | Sides: 0 *1", 5],
      ["Check 30", "Its left side now has height two and its right side has height zero. The gap exceeds one.", "Tree: *30 10 _ _ 20 | Sides: *2 0", 5],
      ["Identify the bend", "The taller child is 10. Its right branch points inward toward 30.", "Tree: 30 *10 _ _ 20 | Path: 30 *10 20", 6],
      ["Rotate left at 10", "Promote 20 over 10. The path from 30 now goes left twice.", "Tree: 30 *20 _ 10", 8],
      ["Rotate right at 30", "Promote 20 again. Its two children now have equal height, and the keys remain ordered.", "Tree: *20 +10 +30 | Sides: 1 1", 11]
    ],
    quiz: [
      "Inserting 8, 6, then 4 into an empty AVL tree calls for which repair?",
      "Rotate right at 8",
      "Rotate left at 8",
      "Rotate left at 6 first",
      "Both links go left, so a single right rotation promotes 6 above 4 and 8."
    ]
  },
  {
    id: "tries",
    title: "Tries",
    summary: "Store words along paths of letters so shared beginnings reuse nodes and a marker identifies each complete word.",
    time: "O(L)",
    space: "O(L)",
    code: [
      "insert(word)",
      "  node = root",
      "  for letter in word",
      "    if node lacks a link for letter",
      "      add a link to a new node for letter",
      "    node = follow link for letter",
      "  node.isWord = true"
    ],
    steps: [
      ["Add gum", "The word go is already stored. Begin at the root with three letters to process.", "Words: +go | Input: *g u m | Path: root", 2],
      ["Reuse g", "The g link already exists because go begins with the same letter.", "Path: root *g | Input: +g u m | Words: +go", 6],
      ["Look for u", "Only o follows g so far. The letter u needs a separate branch.", "Path: root g | Links: o | Need: *u", 4],
      ["Create a branch", "Add a u link beside o. The original path for go stays intact.", "Path: root g | Links: o *u | Words: +go", 5],
      ["Extend gu", "Follow u and create its missing m link. The prefix gu has no word marker.", "Path: root g u | Links: *m | Words: +go", 5],
      ["Mark gum complete", "Move to m and set its word marker. The two words now share one g node.", "Path: root g u *m | Words: +go *gum", 7]
    ],
    quiz: [
      "If only sun is stored, how many new letter nodes does inserting sunny require?",
      "2",
      "3",
      "5",
      "The path through s, u and n already exists. Add a second n and then y."
    ]
  },
  {
    id: "segment-trees",
    title: "Segment Trees",
    summary: "A range query combines totals from disjoint branches that together cover the requested interval.",
    time: "O(log n) per query",
    space: "O(n) storage",
    code: [
      "sum(node, left, right)",
      "  if node ends before left or starts after right",
      "    return 0",
      "  if left <= node.start and node.end <= right",
      "    return node.total",
      "  a = sum(node.left, left, right)",
      "  b = sum(node.right, left, right)",
      "  return a + b"
    ],
    steps: [
      ["Ask for indices 1 through 3", "The leaves store 4, 7, 2 and 8 from index 0. The root total of 21 includes an unwanted 4.", "Tree: *21 11 10 4 7 2 8 | Index: ~0 *1 *2 *3", 4],
      ["Split the left half", "The node worth 11 covers indices 0 and 1. Only index 1 belongs to the query, so visit its children.", "Tree: 21 *11 10 4 7 2 8 | Range: *0 *1", 6],
      ["Ignore index 0", "The leaf worth 4 lies outside the requested range and contributes zero.", "Tree: 21 11 10 *4 7 2 8 | Return: *0", 3],
      ["Take index 1", "The next leaf lies entirely inside the range. Return its value of 7.", "Tree: 21 11 10 ~4 *7 2 8 | Return: *7", 5],
      ["Finish the left branch", "The two leaf contributions add up to 0 + 7, so the left branch returns 7.", "Tree: 21 *11 10 ~4 +7 2 8 | Left: *7", 8],
      ["Take the right half intact", "Indices 2 and 3 are both in range. Use their stored total of 10 without visiting either leaf.", "Tree: 21 11 *10 ~4 +7 2 8 | Left: +7 | Right: *10", 5],
      ["Combine the branches", "The selected blocks cover each requested index exactly once. Their sum is 17.", "Tree: *21 11 +10 ~4 +7 2 8 | Parts: 7 10 | Sum: *17", 8]
    ],
    quiz: [
      "For leaves 5, 9, 3, 6 numbered from 0, what sum covers indices 0 through 2 inclusive?",
      "17",
      "14",
      "23",
      "The left pair contributes 14 and index 2 contributes 3. The final 6 lies outside the range."
    ]
  },
  {
    id: "binary-heaps",
    title: "Binary Heaps",
    summary: "A new value fills the next open leaf and climbs until its parent is no larger.",
    time: "O(log n) per push",
    space: "O(1) extra",
    code: [
      "push(x)",
      "  append x in the next free array slot",
      "  i = size - 1",
      "  while i > 0",
      "    p = floor((i - 1) / 2)",
      "    if a[p] <= a[i] break",
      "    swap a[p] and a[i]",
      "    i = p"
    ],
    steps: [
      ["Find the next leaf", "Insert 2 into a min heap with six entries. The open spot is the right child of 5.", "Tree: 3 8 5 11 9 6 | Insert: *2", 1],
      ["Append at index 6", "The new leaf fills the last row. Its parent is larger, so the order needs repair.", "Tree: 3 8 5 11 9 6 *2 | Index: *6", 2],
      ["Locate the parent", "For index 6 the parent index is floor of 5 divided by 2, which gives 2.", "Tree: 3 8 *5 11 9 6 *2 | Parent: *2", 5],
      ["Swap with 5", "Move 2 up one level. The former parent 5 now occupies the new leaf.", "Tree: 3 8 *2 11 9 6 +5", 7],
      ["Check the root", "The parent of index 2 is index 0. Its value of 3 is still larger than 2.", "Tree: *3 8 *2 11 9 6 5", 6],
      ["Expose the new minimum", "Swap 2 and 3. At index 0 the inserted item has no parent, so the climb ends.", "Tree: *2 8 +3 11 9 6 5 | Min: *2", 7]
    ],
    quiz: [
      "Append 4 to the min heap 2, 7, 5, 9 in array order. Which value does 4 pass on its way up?",
      "7 only",
      "5 only",
      "7 and 2",
      "The new index is 4, whose parent at index 1 holds 7. The root 2 is already smaller than 4."
    ]
  },
  {
    id: "building-a-heap",
    title: "Building a Heap",
    summary: "Repairing each internal node from the bottom up puts the largest value at the root in linear time.",
    time: "O(n)",
    space: "O(1) extra",
    code: [
      "for p from floor(n / 2) - 1 down to 0",
      "  i = p",
      "  while 2i + 1 < n",
      "    j = index of larger existing child of i",
      "    if a[i] >= a[j] break",
      "    swap a[i] and a[j]",
      "    i = j"
    ],
    steps: [
      ["Skip the leaves", "A seven-item array has its final parent at index 2. All four leaves already satisfy the rule on their own.", "Tree: 3 1 *8 +7 +4 +6 +9 | Index: *2", 1],
      ["Pick the larger child", "The children of 8 are 6 and 9. Choose 9 to keep the parent above both children.", "Tree: 3 1 *8 7 4 6 *9", 4],
      ["Repair the right branch", "Swap 8 with 9. The displaced 8 lands on a leaf.", "Tree: 3 1 *9 7 4 6 +8", 6],
      ["Repair the left branch", "Move to index 1. The larger child of 1 is 7, so exchange those values.", "Tree: 3 *7 +9 +1 4 6 8", 6],
      ["Compare the root", "Both subtrees now satisfy the maximum rule. The larger of their roots is 9.", "Tree: *3 7 *9 1 4 6 8", 4],
      ["Move 9 to the top", "Exchange 3 and 9. The displaced 3 must still be checked against its new children.", "Tree: +9 7 *3 1 4 6 8", 6],
      ["Finish the descent", "Swap 3 with 8, the larger child. Every parent is now at least as large as either child.", "Tree: +9 +7 *8 1 4 6 +3", 6]
    ],
    quiz: [
      "For ten entries numbered 0 through 9, which index starts bottom-up construction?",
      "4",
      "5",
      "9",
      "Index 4 has a child at 9. The first possible child of index 5 would be 11, beyond the array."
    ]
  },
  {
    id: "priority-queues",
    title: "Priority Queues",
    summary: "The next task is selected by rank, and removing it brings the best remaining rank to the front.",
    time: "O(log n) per removal",
    space: "O(n) storage",
    code: [
      "takeBest()",
      "  if empty return EMPTY",
      "  best = a[0]",
      "  last = remove final item",
      "  if nonempty",
      "    a[0] = last",
      "    i = 0",
      "    while i has children",
      "      j = child index with smallest rank",
      "      if rank(a[i]) <= rank(a[j]) break",
      "      swap a[i] and a[j]",
      "      i = j",
      "  return best"
    ],
    steps: [
      ["Read the ranks", "Smaller numbers mean more urgent tasks. The first letter names the task and the digit gives its rank.", "Tree: *A2 B4 C3 D8 E6 F9", 1],
      ["Save the winner", "A has rank 2, the smallest in the structure. Save A for the caller.", "Tree: *A2 B4 C3 D8 E6 F9 | Best: *A2", 3],
      ["Remove the last leaf", "Lift F out of the final position. Five slots remain in the tree.", "Tree: A2 B4 C3 D8 E6 | Last: *F9", 4],
      ["Fill the root slot", "Place F at the root while A waits to be returned.", "Tree: *F9 B4 C3 D8 E6 | Best: +A2", 6],
      ["Promote the better child", "C outranks B because 3 is smaller than 4. Exchange C and F to restore the ordering.", "Tree: *C3 B4 +F9 D8 E6 | Best: +A2", 11],
      ["Dispatch A", "Return A for processing. C now has the best rank among the five remaining tasks.", "Tree: +C3 B4 F9 D8 E6 | Sent: *A2", 13]
    ],
    quiz: [
      "Lower ranks go first. Tasks K5, L2 and M4 are waiting. After one removal, N3 arrives. Which task leaves next?",
      "N3",
      "M4",
      "K5",
      "L2 leaves first. Rank 3 then beats ranks 4 and 5."
    ]
  },
  {
    id: "top-k",
    title: "Top K Elements",
    summary: "Keeping only a fixed number of winners makes the smallest retained value the cutoff for each new arrival.",
    time: "O(n log(k + 1))",
    space: "O(k)",
    code: [
      "winners = empty min heap",
      "for x in stream",
      "  if size(winners) < k",
      "    push x into winners",
      "  else if x > minimum(winners)",
      "    replace minimum with x and sift down",
      "return winners"
    ],
    steps: [
      ["Reserve three spots", "Keep the three highest scores. The first score of 7 enters without a comparison.", "Tree: *7 | Input: *7 4 1 6 2 8", 4],
      ["Keep the smaller score on top", "Push 4 and let it rise above 7. Space remains for one more score.", "Tree: *4 7 | Input: 7 *4 1 6 2 8", 4],
      ["Set the first cutoff", "Add 1 to fill the heap. The root now holds the smallest score among the three winners.", "Tree: *1 7 4 | Input: 7 4 *1 6 2 8", 4],
      ["Replace the weakest winner", "The 6 beats 1. Replace 1 with 6 and promote 4 to the root.", "Tree: *4 7 6 | Input: 7 4 1 *6 2 8", 6],
      ["Skip a low score", "The 2 cannot beat the current cutoff of 4. The winning group stays unchanged.", "Tree: *4 7 6 | Input: 7 4 1 6 *2 8", 5],
      ["Raise the cutoff again", "Replace 4 with 8. The smaller child 6 moves up, leaving 8 on the right.", "Tree: *6 7 8 | Input: 7 4 1 6 2 *8", 6],
      ["Read the result", "The retained scores are 6, 7 and 8. The root gives the third highest score directly.", "Tree: *6 +7 +8 | Third: *6", 7]
    ],
    quiz: [
      "A min heap keeps the two largest values in 3, 10, 5, 9, 7. What is the final root?",
      "9",
      "10",
      "7",
      "The two winners are 10 and 9. The smaller winner sits at the root."
    ]
  },
  {
    id: "median-of-a-stream",
    title: "Median of a Stream",
    summary: "Two heaps hold the lower and upper halves so their roots reveal the middle after each arrival.",
    time: "O(log n) per arrival",
    space: "O(n)",
    code: [
      "low = empty max heap, high = empty min heap",
      "for x in stream",
      "  if low empty or x <= max(low) push x to low",
      "  else push x to high",
      "  if size(low) > size(high) + 1 move max(low) to high",
      "  if size(high) > size(low) move min(high) to low",
      "  if sizes equal emit (max(low) + min(high)) / 2",
      "  else emit max(low)"
    ],
    steps: [
      ["Place 6 in the lower half", "Start with 6 as the only value and the current median. Each row lists its heap root first.", "Low: *6 | High: ~empty | Middle: *6", 8],
      ["Add 2", "The new value belongs below 6. The lower heap now has two extra items.", "Low: 6 *2 | High: ~empty", 3],
      ["Move the boundary", "Transfer 6 to the upper heap. The middle of 2 and 6 is 4.", "Low: 2 | High: *6 | Middle: *4", 5],
      ["Place 8 above the boundary", "The 8 exceeds 2, so it joins the upper heap behind 6.", "Low: 2 | High: 6 *8", 4],
      ["Return 6 to the lower heap", "Move the smallest upper value down. The lower heap gets the extra item and its root gives the middle value 6.", "Low: *6 2 | High: 8 | Middle: *6", 6],
      ["Insert 4 and rebalance", "Push 4 below 6 and transfer 6 upward. Equal sizes mean the middle is the average of 4 and 6.", "Low: *4 2 | High: *6 8 | Middle: *5", 7],
      ["Process 12", "Push 12 into the upper heap, then move 6 down to balance the sizes. The lower root supplies the fifth result.", "Low: *6 2 4 | High: 8 12 | Middle: *6", 8]
    ],
    quiz: [
      "The stream contains 7, 1, 5. What is the median after 11 arrives?",
      "6",
      "5",
      "7",
      "In sorted order the values are 1, 5, 7, 11. The two central values average to 6."
    ]
  },
  {
    id: "heap-sort",
    title: "Heap Sort",
    summary: "Moving the largest remaining value to the far end repeatedly grows a sorted suffix in place.",
    time: "O(n log n)",
    space: "O(1) extra",
    code: [
      "build a max heap in the array",
      "for end from n - 1 down to 1",
      "  swap a[0] and a[end]",
      "  i = 0",
      "  while 2i + 1 < end",
      "    j = index of largest child within heap",
      "    if a[i] >= a[j] break",
      "    swap a[i] and a[j]",
      "    i = j",
      "return array"
    ],
    steps: [
      ["Build the starting heap", "Begin with 4, 2, 9, 1. Promoting the largest child puts 9 at the root.", "Tree: *9 2 4 1 | Array: *9 2 4 1", 1],
      ["Fix the last position", "Exchange 9 with 1. The final slot now lies outside the three-item heap.", "Tree: *1 2 4 | Array: 1 2 4 +9", 3],
      ["Restore the maximum", "Compare 1 with 2 and 4. Swapping with 4 brings the largest remaining value to the root.", "Tree: *4 2 1 | Array: *4 2 1 +9", 8],
      ["Place the next maximum", "Swap 4 with the last active item, 1. The sorted suffix now holds 4 and 9.", "Tree: *1 2 | Array: 1 2 +4 +9", 3],
      ["Repair a pair", "Only one child remains. Swap 1 and 2 to make 2 the final maximum to move.", "Tree: *2 1 | Array: *2 1 +4 +9", 8],
      ["Swap the final pair", "Place 2 beside 4. The single active value 1 must be the smallest.", "Tree: *1 | Array: *1 +2 +4 +9", 3],
      ["Return the array", "Every position is settled in ascending order. The same array held the heap and the sorted values.", "Array: +1 +2 +4 *9", 10]
    ],
    quiz: [
      "A max heap starts as 8, 6, 5, 3. After moving 8 to the end and repairing the heap, what is the array?",
      "6, 3, 5, 8",
      "3, 6, 5, 8",
      "5, 6, 3, 8",
      "The first swap leaves 3 at the root. Its larger child 6 moves up, and 8 stays fixed."
    ]
  },
  {
    id: "fenwick-tree",
    title: "Fenwick Tree",
    summary: "The lowest set bit of a one-based index determines each jump between stored partial sums.",
    time: "O(log n) per operation",
    space: "O(n)",
    code: [
      "lowbit(i) = i bitwise-AND (-i)",
      "add(i, delta)",
      "  while i <= n",
      "    bit[i] += delta",
      "    i += lowbit(i)",
      "prefix(i)",
      "  total = 0",
      "  while i > 0",
      "    total += bit[i]",
      "    i -= lowbit(i)",
      "  return total"
    ],
    steps: [
      ["Choose a point to update", "Start with eight values indexed from 1. Increase the fifth value from 8 to 10 by adding 2.", "Index: 1 2 3 4 *5 6 7 8 | Data: 3 5 4 2 *8 1 6 3 | BIT: 3 8 4 14 *8 9 6 32", 2],
      ["Update a block of one", "The lowest set bit of 5 is 1. Entry 5 covers just the fifth value, so it rises to 10.", "Data: 3 5 4 2 *10 1 6 3 | BIT: 3 8 4 14 *10 9 6 32 | Jump: 5 6", 4],
      ["Update a block of two", "Jump to 6 by adding 1. Entry 6 covers positions 5 and 6, so its sum rises from 9 to 11.", "BIT: 3 8 4 14 10 *11 6 32 | Block: *10 *1", 4],
      ["Update the full total", "The lowest bit of 6 is worth 2. Jump to 8 and raise its sum to 34. The next jump passes the array.", "BIT: 3 8 4 14 10 11 6 *34 | Path: 5 6 *8", 4],
      ["Query the first seven values", "Read entry 7, which covers only position 7. Add 6 to the running sum.", "BIT: 3 8 4 14 10 11 *6 34 | Sum: *6", 9],
      ["Step back by one", "Subtract the lowest set bit of 7 to reach 6. Its block adds 11 for a running total of 17.", "BIT: 3 8 4 14 10 *11 +6 34 | Sum: *17", 9],
      ["Step back by two", "Subtract 2 from 6 to reach 4. Entry 4 covers positions 1 through 4 and adds 14.", "BIT: 3 8 4 *14 10 +11 +6 34 | Sum: *31", 9],
      ["Stop at zero", "Subtract 4 from 4. The visited blocks cover exactly the first seven values, which sum to 31.", "Path: 7 6 4 *0 | Parts: 6 11 14 | Sum: *31", 11]
    ],
    quiz: [
      "A one-based prefix query starts at index 12. Which positive index does it visit next?",
      "8",
      "10",
      "4",
      "In binary, 12 is 1100. Its lowest set bit has value 4, so the next index is 12 minus 4."
    ]
  },
]
