export default [
  {
    id: 'graph-representation',
    title: 'Graph representation',
    summary: 'Store a row of neighbors per vertex so visiting a sparse network only takes work proportional to its vertices and edges.',
    time: 'O(V + E)', space: 'O(V + E)',
    code: [
      'for each vertex v:',
      '  neighbors[v] = []',
      'for each undirected edge (u, v):',
      '  append v to neighbors[u]',
      '  append u to neighbors[v]',
      'return neighbors'
    ],
    steps: [
      ['Make four empty lists', 'The map has four stops and three two-way links. Give each stop its own list, even before it has a neighbor.', 'Edges: A-C B-C B-D|Stops: *A *B *C *D|Sizes: 0 0 0 0', 2],
      ['Record the trip from A', 'The first link lets a traveler go from A to C. Put C in the row for A.', 'Edges: *A-C B-C B-D|A: *C|C: ∅', 4],
      ['Record the return trip', 'The same link lets a traveler reach A from C. Add A to the row for C.', 'Edges: *A-C B-C B-D|A: C|C: *A', 5],
      ['Start the row for B', 'Read the B to C link. B now has a first destination.', 'Edges: +A-C *B-C B-D|B: *C|C: A', 4],
      ['Extend the row for C', 'Append B after A. Scanning this row visits exactly the two neighbors of C.', 'Edges: +A-C *B-C B-D|B: C|C: A *B', 5],
      ['Connect the last stop', 'Add D to the row for B and B to the row for D. All three links now work both ways.', 'Edges: +A-C +B-C *B-D|B: C *D|D: *B', 5],
      ['Count the entries', 'The four rows hold six names, two per edge. A full adjacency matrix would reserve sixteen cells and allow direct edge lookup.', 'Edges: +A-C +B-C +B-D|Stops: A B C D|Sizes: 1 2 2 1|Total: *6', 6]
    ],
    quiz: ['A simple undirected graph has seven vertices and five edges. How many neighbor entries do its lists hold in total?', '10', '5', '49', 'Each edge contributes one entry at each of its two endpoints.']
  },
  {
    id: 'breadth-first-search',
    title: 'Breadth-first search',
    summary: 'Use a first-in, first-out queue to discover vertices in increasing order of hop count.',
    time: 'O(V + E)', space: 'O(V)',
    code: [
      'dist = map with default ∞',
      'dist[start] = 0',
      'queue = [start]',
      'while queue is not empty:',
      '  u = remove front of queue',
      '  for v in outgoing[u]:',
      '    if dist[v] is finite: continue',
      '    dist[v] = dist[u] + 1',
      '    append v to queue',
      'return dist'
    ],
    steps: [
      ['Start at A', 'A is zero hops away. The front of the queue is on the left.', 'Edges: A>B A>C B>D C>D D>E|Queue: *A|Hops: A0', 3],
      ['Discover the first layer', 'Remove A. Mark B and C one hop away as they enter the queue, in that order.', 'Edges: *A>B *A>C B>D C>D D>E|Queue: *B *C|Hops: A0 B1 C1', 9],
      ['Reach D through B', 'Remove B and add D to the back. C still gets its turn before D.', 'Edges: +A>B +A>C *B>D C>D D>E|Queue: C *D|Hops: A0 B1 C1 *D2', 9],
      ['Avoid a duplicate', 'Remove C. Its edge to D reaches a vertex already marked at distance two, so leave the queue alone.', 'Edges: +A>B +A>C +B>D *C>D D>E|Queue: D|Hops: A0 B1 C1 *D2', 7],
      ['Advance one more hop', 'Remove D and discover E. Adding one to the distance of D gives three hops.', 'Edges: +A>B +A>C +B>D +C>D *D>E|Queue: *E|Hops: A0 B1 C1 D2 *E3', 9],
      ['Drain the queue', 'Remove E. It has no outgoing edges. Every first discovery gave a shortest route by hop count because shorter layers went first.', 'Edges: +A>B +A>C +B>D +C>D +D>E|Queue: ∅|Hops: +A0 +B1 +C1 +D2 *E3', 10]
    ],
    quiz: ['A queue holds C then F. Processing C discovers two new vertices D then E. Which vertex leaves next?', 'F', 'D', 'E', 'D and E join behind F, which was already waiting.']
  },
  {
    id: 'depth-first-search',
    title: 'Depth-first search',
    summary: 'Follow one branch as far as possible and resume each unfinished neighbor scan when its recursive call returns.',
    time: 'O(V + E)', space: 'O(V)',
    code: [
      'seen = empty set',
      'visit(u):',
      '  add u to seen',
      '  for v in outgoing[u] in stored order:',
      '    if v in seen: continue',
      '    visit(v)',
      '  return',
      'visit(start)'
    ],
    steps: [
      ['Enter A', 'Mark A before exploring any outgoing edge. The active call sits at the right end of the stack.', 'Edges: A>B A>C B>D D>A C>E|Stack: *A|Seen: *A', 3],
      ['Suspend the scan at A', 'The first neighbor is B. Enter B while A waits to examine C.', 'Edges: *A>B A>C B>D D>A C>E|Stack: A *B|Seen: A *B', 6],
      ['Descend from B', 'Follow the only outgoing edge of B and mark D. C is still waiting at the root.', 'Edges: +A>B A>C *B>D D>A C>E|Stack: A B *D|Seen: A B *D', 3],
      ['Skip the edge back', 'D points to A. The mark on A prevents a second call that would repeat this cycle.', 'Edges: +A>B A>C +B>D *D>A C>E|Stack: *A B D|Seen: *A B D', 5],
      ['Return twice', 'D has no more neighbors and B has finished its scan too. Both calls return, leaving A active.', 'Edges: +A>B A>C +B>D +D>A C>E|Stack: *A|Seen: A B D', 7],
      ['Resume at C', 'A continues with its second edge. Enter C and add it after D in discovery order.', 'Edges: +A>B *A>C +B>D +D>A C>E|Stack: A *C|Seen: A B D *C', 6],
      ['Visit the leaf', 'C leads to E. All five vertices have now been discovered.', 'Edges: +A>B +A>C +B>D +D>A *C>E|Stack: A C *E|Seen: A B D C *E', 3],
      ['Finish the calls', 'E returns to C, C returns to A, and A returns to the caller. The marks survive those returns.', 'Edges: +A>B +A>C +B>D +D>A +C>E|Stack: ∅|Seen: +A +B +D +C *E', 7]
    ],
    quiz: ['A visits B before C. B leads only to E and C leads only to D. Which vertex is discovered third from A?', 'E', 'C', 'D', 'After A and B, the search finishes the branch through E before returning for C.']
  },
  {
    id: 'connected-components',
    title: 'Connected components',
    summary: 'Restart a traversal at every unmarked vertex to label separate groups in an undirected network.',
    time: 'O(V + E)', space: 'O(V)',
    code: [
      'group = empty map',
      'paint(u, k):',
      '  group[u] = k',
      '  for v in neighbors[u]:',
      '    if v not in group: paint(v, k)',
      'k = 0',
      'for u in vertices:',
      '  if u in group: continue',
      '  k = k + 1',
      '  paint(u, k)',
      'return k, group'
    ],
    steps: [
      ['List every vertex', 'Scan A through F. F has no edges, so the vertex list is essential for finding it.', 'Edges: A-D B-D C-E|Vertex: A B C D E *F|Group: · · · · · ·', 7],
      ['Start group one', 'A has no label yet. Increase the group count to one and paint A.', 'Edges: A-D B-D C-E|Vertex: *A B C D E F|Group: *1 · · · · ·', 3],
      ['Spread through D', 'Follow A to D and then D to B. Both inherit label one. The marks stop the recursion at already painted neighbors.', 'Edges: *A-D *B-D C-E|Vertex: A *B C *D E F|Group: 1 *1 · *1 · ·', 5],
      ['Pass over B', 'The outer scan reaches B. Its existing label proves the first traversal already covered this starting point.', 'Edges: +A-D +B-D C-E|Vertex: A *B C D E F|Group: 1 *1 · 1 · ·', 8],
      ['Start a second group', 'C has no label. Start group two and follow the only link from C to E.', 'Edges: +A-D +B-D *C-E|Vertex: A B *C D *E F|Group: 1 1 *2 1 *2 ·', 10],
      ['Count the isolated vertex', 'Skip D and E. F starts group three and the traversal returns immediately because its neighbor list is empty.', 'Edges: +A-D +B-D +C-E|Vertex: A B C D E *F|Group: 1 1 2 1 2 *3', 10],
      ['Read the labels', 'The groups contain three, two and one vertices. Matching labels now answer whether a path connects any pair.', 'Edges: +A-D +B-D +C-E|Group: 1 1 2 1 2 3|Sizes: 3 2 1|Count: *3', 11]
    ],
    quiz: ['A graph has four components. Add one edge between two different components, then one inside the merged group. How many groups remain?', '3', '2', '4', 'Only an edge joining different groups reduces the count.']
  },
  {
    id: 'cycle-detection',
    title: 'Directed cycle detection',
    summary: 'During a recursive traversal, an edge back to an active ancestor proves a directed loop exists.',
    time: 'O(V + E)', space: 'O(V)',
    code: [
      'state = map with default new',
      'loop(u):',
      '  state[u] = active',
      '  for v in outgoing[u]:',
      '    if state[v] == active: return true',
      '    if state[v] == new and loop(v): return true',
      '  state[u] = done',
      '  return false',
      'for v in vertices:',
      '  if state[v] == new and loop(v): return true',
      'return false'
    ],
    steps: [
      ['Open the first call', 'Enter A. Active vertices form the current path. Finished vertices go in a separate set.', 'Edges: A>B A>C C>B C>D D>C|Active: *A|Done: ∅', 3],
      ['Check a leaf', 'Visit B first. It has no outgoing edge, so move B from active to done.', 'Edges: *A>B A>C C>B C>D D>C|Active: A|Done: *B', 7],
      ['Explore the second branch', 'Return to A and follow its edge to C. The active path now runs from A to C.', 'Edges: +A>B *A>C C>B C>D D>C|Active: A *C|Done: B', 3],
      ['Recognize a finished target', 'The edge from C to B hits a finished vertex. B is absent from the current path, so keep scanning.', 'Edges: +A>B +A>C *C>B C>D D>C|Active: A C|Done: *B', 6],
      ['Open D', 'The next neighbor of C is new. Enter D while keeping C active.', 'Edges: +A>B +A>C +C>B *C>D D>C|Active: A C *D|Done: B', 3],
      ['Close the loop', 'D points to the active vertex C. The path from C to D plus this edge gives a directed cycle, so return true.', 'Edges: +A>B +A>C +C>B *C>D *D>C|Active: A *C *D|Cycle: *C D C', 5]
    ],
    quiz: ['The active path is B, D, E. Vertex A is finished and F is new. Which edge proves a cycle immediately?', 'E to D', 'E to A', 'E to F', 'D already reaches E along the active path, so the return edge closes a loop.']
  },
  {
    id: 'topological-sort',
    title: 'Topological sort',
    summary: 'Repeatedly release a task with zero unmet prerequisites and reduce the counts of its dependents.',
    time: 'O(V + E)', space: 'O(V)',
    code: [
      'need = incoming edge counts for all vertices',
      'ready = queue of vertices with need zero',
      'order = []',
      'while ready is not empty:',
      '  u = remove front of ready',
      '  append u to order',
      '  for v in outgoing[u]:',
      '    need[v] = need[v] - 1',
      '    if need[v] == 0: enqueue(ready, v)',
      'if length(order) < vertex count: report cycle',
      'else return order'
    ],
    steps: [
      ['Count prerequisites', 'Each arrow goes from a prerequisite to its dependent. C and E each require two earlier tasks.', 'Edges: A>C B>C B>D C>E D>E|Task: A B C D E|Need: 0 0 *2 1 *2', 1],
      ['Queue the free tasks', 'A and B have no incoming arrows. Put them in the queue in alphabetical order.', 'Edges: A>C B>C B>D C>E D>E|Ready: *A *B|Order: ∅', 2],
      ['Complete A', 'Append A to the order. C still depends on B, so its count drops from two to one.', 'Edges: *A>C B>C B>D C>E D>E|Ready: B|Need: *C1 D1 E2|Order: *A', 8],
      ['Release two tasks', 'Complete B. Both C and D reach zero and enter the queue in the order of the outgoing edges.', 'Edges: +A>C *B>C *B>D C>E D>E|Ready: *C *D|Need: C0 D0 E2|Order: A *B', 9],
      ['Keep E waiting', 'Complete C. E still needs D, so the queue contains only D.', 'Edges: +A>C +B>C +B>D *C>E D>E|Ready: D|Need: *E1|Order: A B *C', 8],
      ['Release the final task', 'Complete D. The last prerequisite for E is satisfied and E enters the queue.', 'Edges: +A>C +B>C +B>D +C>E *D>E|Ready: *E|Need: *E0|Order: A B C *D', 9],
      ['Check the order length', 'Append E. All five tasks appear, so every dependency points forward in the resulting order.', 'Edges: +A>C +B>C +B>D +C>E +D>E|Ready: ∅|Order: +A +B +C +D *E', 11]
    ],
    quiz: ['The ready queue is empty after six of eight tasks have been emitted. What does this prove?', 'A directed cycle remains', 'Exactly two cycles remain', 'The order is complete', 'Each remaining vertex has a remaining prerequisite. Following those dependencies in a finite graph must repeat a vertex.']
  },
  {
    id: 'strongly-connected-components',
    title: 'Strongly connected components',
    summary: 'Run two depth-first passes with the arrows reversed on the second pass to isolate groups whose members can all reach each other.',
    time: 'O(V + E)', space: 'O(V + E)',
    code: [
      'finish = []',
      'seen = empty set',
      'visit(u):',
      '  mark u in seen',
      '  for each unseen neighbor v of u: visit(v)',
      '  append u to finish',
      'for each unseen vertex u: visit(u)',
      'reverseGraph = reverse every edge',
      'clear seen',
      'while finish is not empty:',
      '  u = pop last from finish',
      '  if u in seen: continue',
      '  emit DFS from u in reverseGraph, marking unseen vertices only'
    ],
    steps: [
      ['Follow the forward chain', 'Start at A. Skip arrows to vertices already on the path and descend through B, C and D to E.', 'Edges: *A>B B>A *B>C *C>D D>C *D>E|Path: A B C D *E|Finish: ∅', 5],
      ['Finish the sink', 'E has no outgoing arrows. Append it first as its call returns.', 'Edges: A>B B>A B>C C>D D>C *D>E|Path: A B C D|Finish: *E', 6],
      ['Unwind the calls', 'D finishes before C, then B before A. Each name enters the list after its descendants.', 'Edges: +A>B +B>A +B>C +C>D +D>C +D>E|Finish: E *D *C *B *A', 6],
      ['Reverse the arrows', 'Build the reversed graph. The one-way bridges now point from E to D and from C to B. Keep the finish order.', 'Edges: B>A A>B *C>B D>C C>D *E>D|Finish: E D C B *A', 8],
      ['Collect A and B', 'With fresh marks, pop A and visit B. The reversed bridge points into this pair, so the search stops there.', 'Edges: *B>A *A>B C>B D>C C>D E>D|Finish: E D C B|First: *A *B', 13],
      ['Collect C and D', 'Skip the marked B and pop C. The arrow to B stops at its mark, while D joins C.', 'Edges: +B>A +A>B C>B *D>C *C>D E>D|Finish: E D|First: A B|Second: *C *D', 13],
      ['Leave E alone', 'Skip D and pop E. Its only neighbor is marked, so E forms the third group by itself.', 'Edges: +B>A +A>B +C>B +D>C +C>D *E>D|First: A B|Second: C D|Third: *E', 13]
    ],
    quiz: ['A, B and C form a directed ring. C points to D and D points to E. There are no other edges. How many strongly connected groups exist?', '3', '1', '2', 'The ring forms one group. Neither D nor E has a return path to its predecessor, so each stands alone.']
  },
  {
    id: 'shortest-paths',
    title: 'Dijkstra’s shortest paths',
    summary: 'For nonnegative weights, settle the vertex with the smallest tentative distance and use its outgoing edges to improve other distances.',
    time: 'O((V + E) log V)', space: 'O(V)',
    code: [
      'dist = map with default ∞',
      'dist[source] = 0',
      'heap = indexed min heap containing (source, 0)',
      'while heap is not empty:',
      '  u = extract vertex with minimum distance',
      '  for each edge (u, v, weight):',
      '    candidate = dist[u] + weight',
      '    if candidate < dist[v]:',
      '      dist[v] = candidate',
      '      insert or decrease v in heap to candidate',
      'return dist'
    ],
    steps: [
      ['Set the source', 'Start at A with distance zero. Every other distance is unknown. The heap keeps one entry per queued vertex.', 'Edges: A>B7 A>C2 C>B1 C>D6 B>D2|Heap: *A0|Dist: *A0 B∞ C∞ D∞', 3],
      ['Settle A', 'Remove A. The direct edges set tentative costs of seven for B and two for C.', 'Edges: *A>B7 *A>C2 C>B1 C>D6 B>D2|Heap: *C2 *B7|Dist: +A0 B7 C2 D∞', 10],
      ['Select the cheapest vertex', 'Remove C at cost two. With nonnegative edges, a detour through a more expensive unsettled vertex cannot improve this cost.', 'Edges: A>B7 *A>C2 C>B1 C>D6 B>D2|Heap: B7|Dist: +A0 B7 *C2 D∞', 5],
      ['Lower the key for B', 'Via C the cost to B is two plus one. Replace the old priority of seven with three.', 'Edges: A>B7 +A>C2 *C>B1 C>D6 B>D2|Heap: *B3|Dist: +A0 *B3 +C2 D∞', 10],
      ['Discover D', 'The other edge from C gives a tentative cost of eight for D. B remains the cheapest queued vertex.', 'Edges: A>B7 +A>C2 +C>B1 *C>D6 B>D2|Heap: B3 *D8|Dist: +A0 B3 +C2 *D8', 10],
      ['Find a cheaper route', 'Remove B at cost three. Its edge to D costs two, so decrease the priority for D from eight to five.', 'Edges: A>B7 +A>C2 +C>B1 C>D6 *B>D2|Heap: *D5|Dist: +A0 +B3 +C2 *D5', 10],
      ['Settle D', 'D leaves the heap at cost five. The route A, C, B, D costs two plus one plus two.', 'Edges: ~A>B7 +A>C2 +C>B1 ~C>D6 *B>D2|Heap: ∅|Dist: +A0 +B3 +C2 *D5', 11]
    ],
    quiz: ['A settled vertex has distance 6. Its edge of weight 4 leads to a vertex currently marked 9. What distance should that neighbor keep?', '9', '10', '4', 'The new route costs 10. Only a strictly cheaper route replaces the old value.']
  },
  {
    id: 'bellman-ford',
    title: 'Bellman–Ford',
    summary: 'Scan every edge repeatedly to handle negative costs and flag a reachable negative cycle if a distance can still fall after V − 1 passes.',
    time: 'O(VE)', space: 'O(V)',
    code: [
      'dist = map with default ∞',
      'dist[source] = 0',
      'repeat V - 1 times:',
      '  for each edge (u, v, w) in stored order:',
      '    if dist[u] is finite and dist[u] + w < dist[v]:',
      '      dist[v] = dist[u] + w',
      'for each edge (u, v, w):',
      '  if dist[u] is finite and dist[u] + w < dist[v]:',
      '    report reachable negative cycle and stop',
      'return dist'
    ],
    steps: [
      ['Choose a fixed edge order', 'Start at A with zero. Read edges from left to right in the scan row. Four vertices allow three full passes.', 'Edges: C>D3 B>C-2 A>B4 A>C6|Scan: CD BC AB AC|Dist: *A0 B∞ C∞ D∞', 2],
      ['Skip unreachable tails', 'Pass one starts with edges out of C and B. Neither vertex has a finite cost yet, so both tests fail.', 'Edges: *C>D3 *B>C-2 A>B4 A>C6|Scan: *CD *BC AB AC|Dist: A0 B∞ C∞ D∞', 5],
      ['Use the direct edges', 'Finish pass one by setting B to four and C to six from A. D must wait until the next scan.', 'Edges: C>D3 B>C-2 *A>B4 *A>C6|Pass: 1|Dist: A0 *B4 *C6 D∞', 6],
      ['Reach D from C', 'Pass two begins with C at six. Adding three gives the first finite cost for D.', 'Edges: *C>D3 B>C-2 A>B4 A>C6|Pass: 2|Dist: A0 B4 C6 *D9', 6],
      ['Apply the negative edge', 'The route through B costs four minus two, lowering C to two. Neither direct edge helps. The edge out of C has already had its turn.', 'Edges: C>D3 *B>C-2 A>B4 A>C6|Pass: 2|Dist: A0 B4 *C2 D9', 6],
      ['Propagate the reduction', 'Pass three lowers D from nine to five via C. All other tests leave the costs unchanged.', 'Edges: *C>D3 +B>C-2 +A>B4 A>C6|Pass: 3|Dist: A0 B4 C2 *D5', 6],
      ['Check for a negative cycle', 'A final scan finds no cheaper route. A further strict decrease would prove that a reachable negative cycle exists.', 'Edges: +C>D3 +B>C-2 +A>B4 ~A>C6|Dist: +A0 +B4 +C2 *D5|Drops: *0', 8]
    ],
    quiz: ['A graph has six vertices. After five full passes, an edge from a reachable vertex can still lower a distance. What follows?', 'A reachable negative cycle exists', 'Every vertex is reachable', 'All distances are final', 'A simple path uses at most five edges. Further improvement after those passes requires a reachable cycle of negative total cost.']
  },
  {
    id: 'floyd-warshall',
    title: 'Floyd–Warshall',
    summary: 'Update a table of all pairwise distances by allowing one more intermediate vertex at a time.',
    time: 'O(V³)', space: 'O(V²)',
    code: [
      'd = V by V table filled with ∞',
      'for i in vertices: d[i,i] = 0',
      'for edge (i,j,w): d[i,j] = min(d[i,j], w)',
      'for k in vertices:',
      '  for i in vertices:',
      '    for j in vertices:',
      '      via = d[i,k] + d[k,j]',
      '      d[i,j] = min(d[i,j], via)',
      'return d'
    ],
    steps: [
      ['Fill the table', 'Rows are sources and columns run A, B, C. A trip to the same vertex costs zero. Copy direct weights into the remaining cells.', 'Edges: A>B4 B>C2 C>A3 A>C9|A: *0 4 9|B: ∞ *0 2|C: 3 ∞ *0', 3],
      ['Allow A as a stop', 'C can reach B by going through A. Three plus four replaces infinity in row C, column B.', 'Edges: *A>B4 B>C2 *C>A3 A>C9|A: 0 4 9|B: ∞ 0 2|C: 3 *7 0', 8],
      ['Try B as a stop', 'For A to C, combine the four in row A, column B with the two in row B, column C. The candidate costs six.', 'Edges: *A>B4 *B>C2 C>A3 A>C9|A: 0 *4 9|B: ∞ 0 *2|C: 3 7 0', 7],
      ['Replace a direct edge cost', 'Six beats the direct cost of nine. Store six in row A, column C. No other cell improves through B.', 'Edges: *A>B4 *B>C2 C>A3 ~A>C9|A: 0 4 *6|B: ∞ 0 2|C: 3 7 0', 8],
      ['Allow C as a stop', 'B can reach A via C for two plus three. Fill the last unknown entry with five.', 'Edges: A>B4 *B>C2 *C>A3 A>C9|A: 0 4 6|B: *5 0 2|C: 3 7 0', 8],
      ['Read any pair', 'Every vertex has had a turn as a possible stop. Row C gives a cost of seven to B, while the reverse trip costs two.', 'Edges: A>B4 *B>C2 C>A3 A>C9|A: 0 4 6|B: 5 0 *2|C: 3 *7 0', 9]
    ],
    quiz: ['The current distance from P to R is 11. Distances from P to Q and Q to R are 5 and 4. What should the P to R entry become when Q is allowed?', '9', '11', '4', 'Going through Q costs 5 + 4 = 9, which improves on 11.']
  },
  {
    id: 'union-find',
    title: 'Union–find',
    summary: 'Track disjoint sets with parent pointers, attach smaller trees under larger ones and shorten paths during lookups.',
    time: 'O(α(n)) amortized per operation', space: 'O(n)',
    code: [
      'for each x: parent[x] = x, size[x] = 1',
      'find(x):',
      '  if parent[x] != x:',
      '    parent[x] = find(parent[x])',
      '  return parent[x]',
      'union(x, y):',
      '  a, b = find(x), find(y)',
      '  if a == b: return',
      '  if size[a] < size[b]: swap a and b',
      '  parent[b] = a',
      '  size[a] = size[a] + size[b]'
    ],
    steps: [
      ['Create singletons', 'Each item points to itself. A root stores the size of its entire group.', 'Item: A B C D E|Parent: *A *B *C *D *E|Size: 1 1 1 1 1', 1],
      ['Join A and B', 'Both roots have size one. Keep the first root on a tie, so B points to A and A has size two.', 'Item: A B C D E|Parent: A *A C D E|Size: *2 · 1 1 1', 11],
      ['Join C and D', 'Apply the same tie rule to C and D. D points to C.', 'Item: A B C D E|Parent: A A C *C E|Size: 2 · *2 · 1', 11],
      ['Unite B with D', 'Their roots are A and C. Attach C to A and update the size to four. D still points to C.', 'Item: A B C D E|Parent: A A *A C E|Size: *4 · · · 1', 11],
      ['Follow the parents', 'A lookup for D follows D to C and then C to A. The self-pointer at A ends the recursion.', 'Item: A B C D E|Parent: A A *A *C E|Path: D C *A', 5],
      ['Compress the path', 'On the return from the lookup, write A directly into the parent slot for D. A future lookup takes one jump.', 'Item: A B C D E|Parent: A A A *A E|Path: D *A', 4],
      ['Skip a repeated union', 'B and D now return the same root. Joining them again leaves the size at four and E separate.', 'Item: A B C D E|Parent: A *A A *A E|Size: *4 · · · 1', 8]
    ],
    quiz: ['A root with three members is joined to a root with eight members using union by size. Which root survives?', 'The root of the eight-member set', 'The root of the three-member set', 'A newly allocated root', 'The smaller tree attaches under the larger root, which now represents eleven members.']
  },
  {
    id: 'minimum-spanning-trees',
    title: 'Minimum spanning trees with Kruskal’s algorithm',
    summary: 'Process undirected edges from cheapest to most expensive, accepting only those that connect previously separate groups.',
    time: 'O(E log E)', space: 'O(V + E)',
    code: [
      'make a separate set for each vertex',
      'tree = [], cost = 0',
      'for (u, v, w) in edges sorted by weight:',
      '  if find(u) == find(v): continue',
      '  union(u, v)',
      '  append (u, v) to tree',
      '  cost = cost + w',
      '  if length(tree) == V - 1: break',
      'return tree, cost'
    ],
    steps: [
      ['Sort the links', 'Five towns need four links to form a tree. Start with one set per town and read the links by increasing cost.', 'Edges: A-B1 B-C2 A-C3 D-E4 C-D5 B-E7|Groups: A B C D E|Costs: *1 2 3 4 5 7', 3],
      ['Connect A to B', 'The cheapest edge connects two separate sets. Pay one and merge them.', 'Edges: *A-B1 B-C2 A-C3 D-E4 C-D5 B-E7|Groups: *AB C D E|Total: *1', 7],
      ['Include C', 'The link from B to C costs two and brings C into the first group. The running total is three.', 'Edges: +A-B1 *B-C2 A-C3 D-E4 C-D5 B-E7|Groups: *ABC D E|Total: *3', 7],
      ['Reject a cycle', 'A and C already connect through B. Buying the edge of cost three would add a loop.', 'Edges: +A-B1 +B-C2 *A-C3 D-E4 C-D5 B-E7|Groups: *ABC D E|Total: 3', 4],
      ['Make a second tree', 'D and E are separate, so join them for four. The selected edges can form several trees during the scan.', 'Edges: +A-B1 +B-C2 ~A-C3 *D-E4 C-D5 B-E7|Groups: ABC *DE|Total: *7', 7],
      ['Bridge the trees', 'C and D belong to different groups. Add their link for five, bringing the total to twelve.', 'Edges: +A-B1 +B-C2 ~A-C3 +D-E4 *C-D5 B-E7|Groups: *ABCDE|Total: *12', 7],
      ['Stop at four links', 'All five towns are connected without a cycle. The link costing seven can stay unused.', 'Edges: +A-B1 +B-C2 ~A-C3 +D-E4 +C-D5 ~B-E7|Links: *4|Total: *12', 8]
    ],
    quiz: ['A triangle has edge weights 8, 2 and 5. What is the minimum cost to connect all three vertices?', '7', '10', '15', 'The two cheapest edges connect all vertices for 2 + 5 = 7. The third closes a cycle.']
  },
  {
    id: 'prims-algorithm',
    title: 'Prim’s algorithm',
    summary: 'Grow one tree by taking the cheapest link from an included vertex to a vertex still outside.',
    time: 'O(E log V)', space: 'O(V)',
    code: [
      'key = map with default ∞, tree = empty set',
      'key[start] = 0, cost = 0',
      'heap = indexed min heap containing (start, 0)',
      'while heap is not empty:',
      '  u = extract vertex with minimum key',
      '  add u to tree, cost = cost + key[u]',
      '  for (v, w) in neighbors[u] with v outside tree:',
      '    if w < key[v]:',
      '      key[v] = w, parent[v] = u',
      '      insert or decrease v in heap to w',
      'return parent, cost'
    ],
    steps: [
      ['Choose C as the root', 'Begin with a connected undirected graph. C joins for free because it needs no incoming tree edge.', 'Edges: C-A5 C-B3 A-B1 B-D6 A-D4|Joined: *C|Cost: *0', 6],
      ['Price the first links', 'C offers links to A for five and B for three. The cheap link between A and B has both ends outside.', 'Edges: *C-A5 *C-B3 A-B1 B-D6 A-D4|Joined: C|Heap: *B3 *A5', 10],
      ['Take B', 'The least expensive crossing edge costs three. Add B using its link from C.', 'Edges: C-A5 *C-B3 A-B1 B-D6 A-D4|Joined: C *B|Cost: *3', 6],
      ['Update the offers', 'B can connect A for one and D for six. The key for A drops from five to one because it records a single edge cost.', 'Edges: C-A5 +C-B3 *A-B1 *B-D6 A-D4|Joined: C B|Heap: *A1 *D6', 10],
      ['Add A', 'Select the link from B to A for one. The total cost rises from three to four.', 'Edges: ~C-A5 +C-B3 *A-B1 B-D6 A-D4|Joined: C B *A|Cost: *4', 6],
      ['Find a cheaper entry to D', 'The new tree vertex A offers D a link for four. Replace the offer from B costing six.', 'Edges: ~C-A5 +C-B3 +A-B1 ~B-D6 *A-D4|Joined: C B A|Heap: *D4', 10],
      ['Complete the tree', 'Add D through A. The three selected links cost three, one and four for a total of eight.', 'Edges: ~C-A5 +C-B3 +A-B1 ~B-D6 *A-D4|Joined: C B A *D|Cost: *8', 6]
    ],
    quiz: ['Only A and B are inside the tree. Available edges are A to C for 7, B to D for 5 and C to D for 1. Which link is next?', 'B to D', 'C to D', 'A to C', 'The edge costing one is entirely outside. Five is the smaller of the two costs crossing the boundary.']
  },
  {
    id: 'binary-search',
    title: 'Binary search',
    summary: 'Compare a target with the middle value of a sorted range and discard the half that cannot contain it.',
    time: 'O(log n)', space: 'O(1)',
    code: [
      'lo = 0, hi = length(a) - 1',
      'while lo <= hi:',
      '  mid = lo + floor((hi - lo) / 2)',
      '  if a[mid] == target: return mid',
      '  if a[mid] < target:',
      '    lo = mid + 1',
      '  else:',
      '    hi = mid - 1',
      'return absent'
    ],
    steps: [
      ['Set inclusive bounds', 'Find 18 in nine sorted values. Both endpoints of the interval from index zero to index eight are candidates.', 'Values: *2 5 8 11 13 18 21 26 *35|Index: 0 1 2 3 4 5 6 7 8|Target: *18', 1],
      ['Inspect the middle', 'Half the distance from zero to eight is four. Index four holds 13.', 'Values: 2 5 8 11 *13 18 21 26 35|Index: 0 1 2 3 *4 5 6 7 8|Bounds: 0 8', 3],
      ['Discard the low values', '13 is below 18. Sorted order rules out every index through four, so move the lower bound to five.', 'Values: ~2 ~5 ~8 ~11 ~13 *18 21 26 35|Bounds: *5 8', 6],
      ['Round down', 'The distance from five to eight is three. Half rounded down is one, so the middle index is six.', 'Values: ~2 ~5 ~8 ~11 ~13 18 *21 26 35|Mid: *6|Target: 18', 3],
      ['Discard the high values', '21 exceeds 18. Move the upper bound to five, excluding index six and everything above it.', 'Values: ~2 ~5 ~8 ~11 ~13 *18 ~21 ~26 ~35|Bounds: 5 *5', 8],
      ['Keep the single candidate', 'The bounds are equal. An inclusive search still has one value to check.', 'Values: ~2 ~5 ~8 ~11 ~13 *18 ~21 ~26 ~35|Bounds: *5 *5', 2],
      ['Compute the last middle', 'The gap between the bounds is zero. The middle is therefore index five.', 'Values: ~2 ~5 ~8 ~11 ~13 *18 ~21 ~26 ~35|Mid: *5', 3],
      ['Return the position', 'The value at index five equals 18. Return its zero-based index.', 'Values: 2 5 8 11 13 *18 21 26 35|Index: 0 1 2 3 4 *5 6 7 8|Result: *5', 4]
    ],
    quiz: ['The inclusive bounds are 3 and 10. The value at the rounded-down middle is below the target. What is the next lower bound?', '7', '6', '8', 'The middle is 3 + floor(7 / 2) = 6. Excluding it moves the lower bound to 7.']
  },
  {
    id: 'binary-search-on-answer',
    title: 'Binary search on the answer',
    summary: 'Find the smallest feasible capacity by halving a range of guesses whenever success at one capacity guarantees success at all larger ones.',
    time: 'O(n log(sum + 1))', space: 'O(1)',
    code: [
      'days(cap):',
      '  used = 1, load = 0',
      '  for w in weights in order:',
      '    if load + w > cap:',
      '      used = used + 1, load = 0',
      '    load = load + w',
      '  return used',
      'lo = max(weights), hi = sum(weights)',
      'while lo < hi:',
      '  mid = lo + floor((hi - lo) / 2)',
      '  if days(mid) <= limit: hi = mid',
      '  else: lo = mid + 1',
      'return lo'
    ],
    steps: [
      ['Bound the capacity', 'Ship packages weighing 3, 2, 4 and 1 in order within two days. Capacity must fit the heaviest package, and ten fits everything.', 'Weights: 3 2 *4 1|Range: *4 5 6 7 8 9 *10|Days: 2', 8],
      ['Try seven', 'The first midpoint is seven. Load the longest prefix that fits each day. Sending more now can only reduce the work left for later days.', 'Range: 4 5 6 *7 8 9 10|Day1: 3 2|Day2: 4 1', 10],
      ['Keep seven as an option', 'Two days suffice. Every higher capacity also works, so lower the upper bound to seven.', 'Range: 4 5 6 *7 ~8 ~9 ~10|Loads: 5 5|Days: *2', 11],
      ['Test five', 'The next midpoint is five. Both daily loads fit exactly, so five becomes the new upper bound.', 'Range: 4 *5 ~6 ~7 ~8 ~9 ~10|Day1: 3 2|Day2: 4 1|Days: *2', 11],
      ['Try four', 'At capacity four, the first two packages must travel separately. The package weighing four then fills a third day and the final package needs a fourth.', 'Capacity: *4|Loads: 3 2 4 1|Days: *4', 7],
      ['Exclude the failure', 'Four days exceeds the limit of two. Move the lower bound past four.', 'Range: ~4 *5 ~6 ~7 ~8 ~9 ~10|Bounds: *5 5', 12],
      ['Return the minimum', 'Both bounds meet at five. Five works and the next smaller capacity fails.', 'Capacity: *5|Day1: +3 +2|Day2: +4 +1', 13]
    ],
    quiz: ['In order, ship weights 2, 6 and 3 within two days. What is the smallest capacity?', '8', '6', '9', 'A split after the first package needs nine. A split after the second needs eight, which is the better choice.']
  },
  {
    id: 'simple-sorts',
    title: 'Simple sorts and insertion sort',
    summary: 'Grow a sorted prefix by lifting each new value and shifting larger neighbors one slot to the right.',
    time: 'O(n²) worst case', space: 'O(1)',
    code: [
      'for i from 1 to length(a) - 1:',
      '  key = a[i]',
      '  j = i',
      '  while j > 0 and a[j - 1] > key:',
      '    a[j] = a[j - 1]',
      '    j = j - 1',
      '  a[j] = key'
    ],
    steps: [
      ['Start with one sorted item', 'Selection sort picks a minimum and bubble sort swaps adjacent inversions. Here we insert each new item into place, starting with 6 already sorted.', 'Array: +6 *2 5 3|Prefix: 6', 1],
      ['Lift the second item', 'Hold 2 in a temporary variable. The dot tracks the slot available for writing.', 'Array: +6 *· 5 3|Held: *2', 2],
      ['Make room', '6 is larger than 2. Shift 6 one position right and move the open slot to the start.', 'Array: *· *6 5 3|Held: 2', 6],
      ['Insert at the front', 'Write 2 into slot zero. The first two values are now in order.', 'Array: *2 +6 5 3|Prefix: +2 +6', 7],
      ['Fit 5 between them', 'Lift 5 and shift 6 right. Since 2 is smaller, place 5 immediately after it.', 'Array: +2 *5 +6 3|Prefix: 2 *5 6', 7],
      ['Move two larger neighbors', 'Hold 3 aside and shift 6, then 5, to the right. Stop when the neighbor to the left is 2.', 'Array: +2 *· *5 *6|Held: 3', 6],
      ['Finish the prefix', 'Place 3 in the gap. The prefix now covers the array. Strict comparison keeps equal values in their original order.', 'Array: +2 *3 +5 +6|Prefix: 2 3 5 6', 7]
    ],
    quiz: ['In a stable insertion sort, how many values shift right when inserting another 4 into the sorted prefix 1, 4, 7, 9?', '2', '3', '1', 'Only 7 and 9 are larger than the incoming 4. The existing 4 stays in place.']
  },
  {
    id: 'merge-sort',
    title: 'Merge sort',
    summary: 'Combine neighboring sorted runs by repeatedly taking the smaller front item and doubling the run width after each pass.',
    time: 'O(n log n)', space: 'O(n)',
    code: [
      'width = 1',
      'while width < length(a):',
      '  for each adjacent pair of runs of width up to width:',
      '    L, R = copies of the left and right runs',
      '    for each slot in the pair from left to right:',
      '      if R empty or (L nonempty and front(L) <= front(R)):',
      '        write and remove front of L',
      '      else: write and remove front of R',
      '  width = 2 * width'
    ],
    steps: [
      ['Start with singleton runs', 'Every individual value is already sorted. Pair adjacent runs from the left, leaving a lone final run untouched.', 'Array: *8 *3 6 1 5|Width: *1', 1],
      ['Merge the first pair', '3 is smaller than 8, so take it first. Copy the remaining 8 into the next slot.', 'Array: *3 *8 6 1 5|Width: 1', 7],
      ['Merge the next pair', 'Take 1 before 6. Carry 5 forward unchanged and double the run width to two.', 'Array: +3 +8 *1 *6 5|Width: *2', 9],
      ['Compare the two fronts', 'Copy the runs 3, 8 and 1, 6. The smaller front is 1, so consume it from the right run.', 'Left: 3 8|Right: 6|Output: *1', 8],
      ['Take from the left', 'Compare 3 with 6. Write 3 and advance the left front to 8.', 'Left: 8|Right: 6|Output: 1 *3', 7],
      ['Finish the four-item run', 'Take 6 and then the remaining 8. The next width is four, so the final pair has lengths four and one.', 'Left: +1 +3 +6 *8|Right: 5|Width: *4', 9],
      ['Insert the last run by merging', 'Take 1 and 3 from the left before taking 5 from the right. Only 6 and 8 remain.', 'Left: 6 8|Right: ∅|Output: 1 3 *5', 8],
      ['Drain the left run', 'Copy 6 and 8 into the last two slots. The entire array is now a single sorted run.', 'Array: +1 +3 +5 *6 *8', 7]
    ],
    quiz: ['Merge the runs 2, 7, 9 and 1, 4, 6. Which value is written fourth?', '6', '7', '4', 'The first three values are 1, 2 and 4. The next comparison takes 6 before 7.']
  },
  {
    id: 'quick-sort',
    title: 'Quicksort',
    summary: 'Partition a range around a pivot, fix the pivot in its final slot and sort the two remaining ranges recursively.',
    time: 'O(n log n) average, O(n²) worst', space: 'O(log n) average, O(n) worst',
    code: [
      'sort(lo, hi):',
      '  if lo >= hi: return',
      '  pivot = a[hi], p = lo',
      '  for j from lo through hi - 1:',
      '    if a[j] < pivot:',
      '      swap a[p] and a[j]',
      '      p = p + 1',
      '  swap a[p] and a[hi]',
      '  sort(lo, p - 1)',
      '  sort(p + 1, hi)',
      'sort(0, length(a) - 1)'
    ],
    steps: [
      ['Reserve the pivot', 'Use the last value, 4, as the pivot. The boundary p starts at zero and marks the next slot for a smaller value.', 'Array: 7 2 6 1 *4|Index: 0 1 2 3 4|p: *0', 3],
      ['Pass over 7', '7 is larger than 4. Leave it in place and keep the boundary at zero.', 'Array: *7 2 6 1 4|Pivot: 4|p: 0', 5],
      ['Move 2 left', '2 is smaller than 4. Exchange it with 7 and advance the boundary to one.', 'Array: *2 *7 6 1 4|Pivot: 4|p: *1', 7],
      ['Move 1 left', 'Skip 6 and swap 1 with the value at the boundary, 7. The first two slots now hold values below 4.', 'Array: 2 *1 6 *7 4|Pivot: 4|p: *2', 7],
      ['Fix the pivot', 'Swap 4 with 6 at index two. All smaller values are to its left and all larger ones are to its right.', 'Array: 2 1 *4 7 6|Index: 0 1 *2 3 4', 8],
      ['Sort the left pair', 'Recurse on 2 and 1. The new pivot 1 swaps with 2, leaving a one-item subproblem that returns immediately.', 'Array: *1 *2 +4 7 6|Range: 0 1', 9],
      ['Sort the right pair', 'Recurse on 7 and 6. Place 6 before 7. The two sorted sides already surround 4 in the correct order.', 'Array: +1 +2 +4 *6 *7|Range: 3 4', 10]
    ],
    quiz: ['Partition 8, 3, 1, 9, 5 using the last value as pivot. Which zero-based index receives 5?', '2', '3', '4', 'Exactly two values, 3 and 1, are smaller than 5. They occupy slots zero and one.']
  },
  {
    id: 'quickselect',
    title: 'Quickselect',
    summary: 'Locate a requested rank by partitioning and continuing only on the side that still contains the target index.',
    time: 'O(n) expected, O(n²) worst', space: 'O(1)',
    code: [
      'target = rank - 1',
      'lo = 0, hi = length(a) - 1',
      'while lo <= hi:',
      '  swap a[random index in lo..hi] and a[hi]',
      '  p = lo',
      '  for j from lo through hi - 1:',
      '    if a[j] < a[hi]:',
      '      swap a[p] and a[j], then increment p',
      '  swap a[p] and a[hi]',
      '  if p == target: return a[p]',
      '  if p > target: hi = p - 1',
      '  else: lo = p + 1'
    ],
    steps: [
      ['Translate the rank', 'Find the fourth smallest value among seven distinct numbers. Its zero-based index in sorted order is three.', 'Array: 9 4 7 2 8 5 3|Index: 0 1 2 *3 4 5 6|Rank: *4', 1],
      ['Choose a pivot', 'Suppose the random choice lands on the final value, 3. Only 2 is smaller, so move 2 into the first slot.', 'Array: *2 4 7 *9 8 5 3|Pivot: *3|p: 1', 8],
      ['Place 3', 'Swap 3 with 4 at the boundary. The pivot now occupies index one permanently.', 'Array: 2 *3 7 9 8 5 4|Index: 0 *1 2 3 4 5 6', 9],
      ['Keep the right side', 'The target index is three. Discard the first two positions and keep the original target index.', 'Array: ~2 ~3 *7 9 8 5 4|Bounds: *2 6|Target: 3', 12],
      ['Choose 5 next', 'The next random index is five. Exchange 5 with the last value, 4, to reserve the pivot at the end.', 'Array: ~2 ~3 7 9 8 *4 *5|Pivot: *5', 4],
      ['Partition the active range', 'Only 4 is smaller than 5 in this range. Swap it with 7 at index two and advance the boundary to three.', 'Array: ~2 ~3 *4 9 8 *7 5|p: *3', 8],
      ['Stop at the requested index', 'Exchange 5 with 9. The pivot lands at index three, so the fourth smallest value is 5. The larger values can stay unsorted.', 'Array: ~2 ~3 4 *5 8 7 9|Index: 0 1 2 *3 4 5 6|Result: *5', 10]
    ],
    quiz: ['You want the second smallest item. A pivot lands at zero-based index four. Which range can still contain the answer?', 'Indices zero through three', 'Only index four', 'Indices five and above', 'Rank two means target index one, which is left of the pivot.']
  },
  {
    id: 'counting-radix-sort',
    title: 'Counting sort and radix sort',
    summary: 'Sort nonnegative integers one digit at a time, using stable frequency-based passes from the least significant digit upward.',
    time: 'O(d(n + b))', space: 'O(n + b)',
    code: [
      'for place in the d digit positions from right to left:',
      '  end = array of b zeros',
      '  for x in a: end[digit(x, place)] += 1',
      '  for k from 1 to b - 1: end[k] += end[k - 1]',
      '  for x in a from right to left:',
      '    k = digit(x, place)',
      '    end[k] -= 1',
      '    output[end[k]] = x',
      '  a = copy of output',
      'return a'
    ],
    steps: [
      ['Count the units', 'Use base ten for these two-digit numbers. The units digits 1, 2 and 4 appear once, twice and twice. The other counts are zero.', 'Array: 24 12 31 22 14|Digit: 1 2 4|Count: *1 *2 *2', 3],
      ['Find bucket ends', 'Accumulate the counts. Exclusive end positions are 1, 3 and 5. A digit of 4 belongs in slot three or four.', 'Digit: 1 2 4|End: *1 *3 *5|Index: 0 1 2 3 4', 4],
      ['Place the last number first', 'Read 14 from the right. Decrease the end for digit 4 from five to four, then write 14 at index four.', 'Array: 24 12 31 22 *14|End: 1 3 *4|Output: · · · · *14', 8],
      ['Fill the remaining slots', 'Place 22 at index two, 31 at zero, 12 at one and 24 at three. Reading backward preserves the original order within each digit.', 'Index: 0 1 2 3 4|Output: 31 *12 *22 24 14', 8],
      ['Count the tens', 'Take the units-sorted output as the next input. Two values have tens digit 1, two have 2 and one has 3.', 'Array: 31 12 22 24 14|Digit: 1 2 3|Count: *2 *2 *1', 3],
      ['Place by tens', 'The new exclusive ends are 2, 4 and 5. Place 14, 24 and 22 in that order from the right, keeping 22 before 24.', 'Digit: 1 2 3|End: 1 2 5|Output: · 14 *22 *24 ·', 8],
      ['Finish both digits', 'Write 12 at index zero and 31 at index four. Equal tens retain the order established by units, giving the full numeric order.', 'Output: *12 +14 +22 +24 *31', 10]
    ],
    quiz: ['After one stable units-digit pass on 42, 11, 32, 21, what is the order?', '11, 21, 42, 32', '11, 21, 32, 42', '21, 11, 42, 32', 'Values ending in 1 come first. The two ending in 2 retain their input order, with 42 before 32.']
  },
  {
    id: 'stability-and-limits',
    title: 'Sort stability and comparison limits',
    summary: 'Preserve the arrival order of tied records and count the distinct outcomes a comparison sort must be able to distinguish.',
    time: 'O(n log n) for merge sort', space: 'O(n)',
    code: [
      'stableSort(a):',
      '  if length(a) < 2: return a',
      '  split a into consecutive halves L and R',
      '  L = stableSort(L), R = stableSort(R)',
      '  out = []',
      '  while L and R are nonempty:',
      '    if key(front(L)) <= key(front(R)): take front of L into out',
      '    else: take front of R into out',
      '  return out followed by the remaining records',
      'comparisonLowerBound(n):',
      '  return ceil(log2(factorial(n)))'
    ],
    steps: [
      ['Read the tags', 'The digit is a priority and the letter records arrival order. Sort by digit alone. Equal priorities must keep the earlier arrival first.', 'Input: *2A 1B 2C 1D|Arrival: A B C D', 1],
      ['Split consecutive records', 'The left half contains A and B. Both arrived before either record in the right half.', 'Left: *2A *1B|Right: 2C 1D', 3],
      ['Sort each half', 'Each recursive call moves its priority-one record ahead of its priority-two record.', 'Left: *1B 2A|Right: *1D 2C', 4],
      ['Resolve the first tie', 'Both front keys are one. Take B from the left because it arrived before D.', 'Left: 2A|Right: 1D 2C|Output: *1B', 7],
      ['Take the smaller key', 'The front keys are now two and one. Take D from the right, completing the priority-one group.', 'Left: 2A|Right: 2C|Output: 1B *1D', 8],
      ['Resolve the second tie', 'A and C share priority two. Taking A first keeps the second pair stable as well.', 'Left: ∅|Right: 2C|Output: 1B 1D *2A', 7],
      ['Append the remainder', 'Append C. The equal-key pairs retain their arrival order. Stability depends on how ties are handled.', 'Output: +1B +1D +2A *2C|Ties: BD *AC', 9],
      ['Count possible orders', 'For four distinct keys a comparison sort must distinguish 24 permutations. Four binary comparisons distinguish at most 16, so some input needs at least five. In general, log₂(n!) gives an Ω(n log n) worst-case lower bound.', 'Keys: 1 2 3 4|Orders: *24|Bits: 4 5|Leaves: 16 *32', 11]
    ],
    quiz: ['Three distinct items can arrive in six orders. What is the smallest binary decision tree depth with room for all six orders?', '3', '6', '2', 'Two comparisons distinguish at most four outcomes. Three allow up to eight and are the first depth that can cover six.']
  },
  {
    id: 'a-star',
    title: 'A* search',
    summary: 'Prioritize routes by the cost already paid plus a lower estimate of the remaining distance to the goal.',
    time: 'O((V + E) log V)', space: 'O(V)',
    code: [
      'g = map with default ∞, parent = empty map',
      'g[start] = 0',
      'open = indexed min heap containing (start, h(start))',
      'while open is not empty:',
      '  u = extract vertex with lowest priority',
      '  if u == goal: return path via parent, g[u]',
      '  for each edge (u, v, w):',
      '    candidate = g[u] + w',
      '    if candidate < g[v]:',
      '      g[v] = candidate, parent[v] = u',
      '      insert or decrease v in open to g[v] + h(v)',
      'return unreachable'
    ],
    steps: [
      ['Estimate the trip to D', 'Use nonnegative costs and a consistent estimate h. Across each edge, h at its start is at most the edge cost plus h at its end. The goal estimate is zero.', 'Edges: A>B2 A>C1 B>D4 C>D8 C>E2 E>D1|h: *A3 B4 C2 D0 E1|Open: *A3', 3],
      ['Expand A', 'B costs two so far and has four estimated units left. C costs one with two left. Their priorities are six and three.', 'Edges: *A>B2 *A>C1 B>D4 C>D8 C>E2 E>D1|Paid: A0 *B2 *C1|Open: *C3 B6', 11],
      ['Choose C', 'C has the lowest sum of paid and estimated costs. Remove it from the queue to inspect its outgoing edges.', 'Edges: A>B2 *A>C1 B>D4 C>D8 C>E2 E>D1|Paid: A0 B2 *C1|Open: B6', 5],
      ['Find an initial route', 'Via C, the goal D costs nine. Queue it with priority nine. A cheaper route may still exist until the goal leaves the queue.', 'Edges: A>B2 +A>C1 B>D4 *C>D8 C>E2 E>D1|Paid: A0 B2 C1 *D9|Open: B6 *D9', 11],
      ['Price the detour through E', 'E costs three so far. Add its estimate of one to get priority four, ahead of B and D.', 'Edges: A>B2 +A>C1 B>D4 C>D8 *C>E2 E>D1|Paid: A0 B2 C1 D9 *E3|Open: *E4 B6 D9', 11],
      ['Improve the goal', 'Remove E. Its edge to D brings the actual cost down to four. Replace the parent of D with E and lower its priority.', 'Edges: A>B2 +A>C1 B>D4 ~C>D8 +C>E2 *E>D1|Paid: A0 B2 C1 *D4 E3|Open: *D4 B6', 11],
      ['Stop when D comes out', 'D now has the lowest priority. Follow its parents back to A to recover the route A, C, E, D. Its cost is four and B never needed expansion.', 'Edges: ~A>B2 +A>C1 ~B>D4 ~C>D8 +C>E2 *E>D1|Path: A C E *D|Cost: *4', 6]
    ],
    quiz: ['X has paid cost 5 and estimate 2. Y has paid cost 3 and estimate 6. Z has paid cost 7 and estimate 1. Which vertex is next?', 'X', 'Y', 'Z', 'The priorities are 7 for X, 9 for Y and 8 for Z. The smallest total belongs to X.']
  }
]
