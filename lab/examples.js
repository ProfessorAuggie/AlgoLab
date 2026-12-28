export const examples = new Map([
  {
    id:'big-o',
    title:'Counting positive values',
    code:[
      'countPositive(a)',
      '  hits = 0',
      '  for value in a',
      '    if value > 0',
      '      hits = hits + 1',
      '  return hits'
    ],
    steps:[
      ['Choose what to count','Let n be the number of values. Count each test against zero as one unit of work.','Input: 4 -2 0 9 | n: *4 | Tests: 0',1],
      ['Start the counter','Setting hits to zero takes the same work for any input length.','Input: 4 -2 0 9 | Hits: *0 | Tests: 0',2],
      ['Test the first value','Four is positive, so the first test earns one hit.','Input: *4 -2 0 9 | Hits: *1 | Tests: 1',5],
      ['Skip the negative','The test on −2 still counts as work even though hits stays at one.','Input: +4 *-2 0 9 | Hits: 1 | Tests: *2',4],
      ['Test zero','The strict comparison rejects zero. Three tests have produced one hit.','Input: +4 +-2 *0 9 | Hits: 1 | Tests: *3',4],
      ['Count the last hit','Nine passes. The loop has tested all four values exactly once.','Input: +4 +-2 +0 *9 | Hits: *2 | Tests: 4',5],
      ['Separate the result from the cost','The function returns two. Even an input with no positives would still require four tests.','Input: +4 +-2 +0 +9 | Result: *2 | Tests: 4',6],
      ['Scale the input','Doubling n doubles the number of tests. One counter and one current value suffice, giving linear time and constant extra space.','n: 4 *8 16 | Tests: 4 *8 16',3]
    ],
  },
  {
    id:'memory',
    title:'Space complexity',
    code:[
      'doubled(a)',
      '  out = new array(length(a))',
      '  for i = 0 to length(a) - 1',
      '    temp = 2 × a[i]',
      '    out[i] = temp',
      '  return out'
    ],
    steps:[
      ['Set the boundary','The caller already owns three input cells. Count new space, including the returned array.','Input: 6 1 8 | New: *0',1],
      ['Reserve the result','A three-cell result needs all three slots at once, even before any values have been written.','Input: 6 1 8 | Output: *_ *_ *_',2],
      ['Compute one value','Doubling six puts twelve in a temporary variable. Its size stays fixed.','Input: *6 1 8 | Temp: *12 | Output: _ _ _',4],
      ['Keep the first answer','Store twelve at index zero. That cell survives the next iteration.','Input: +6 1 8 | Temp: 12 | Output: *12 _ _',5],
      ['Reuse the temporary','The same variable now holds two. Write it into the second output slot.','Input: +6 *1 8 | Temp: *2 | Output: +12 *2 _',5],
      ['Fill the last slot','The third product is sixteen. Both earlier products still occupy their cells.','Input: +6 +1 *8 | Temp: 16 | Output: +12 +2 *16',5],
      ['Account for the peak','The result uses n slots. Excluding the result, only a fixed number of working variables are needed.','Output: +12 +2 +16 | Slots: *3',6]
    ],
  },
  {
    id:'arrays',
    title:'Swapping two cells',
    code:[
      'swap(a, i, j)',
      '  require 0 ≤ i < length(a)',
      '  require 0 ≤ j < length(a)',
      '  saved = a[i]',
      '  a[i] = a[j]',
      '  a[j] = saved',
      '  return a'
    ],
    steps:[
      ['Choose two positions','Swap the second and fourth values. With zero-based indexing their positions are one and three.','Index: 0 *1 2 *3 4 | Cells: 8 4 6 2 9',1],
      ['Check the first index','Index one lies inside the five-cell array. It points to four.','Index: 0 *1 2 3 4 | Cells: 8 *4 6 2 9',2],
      ['Check the second index','Index three also lies in bounds. Direct indexing reaches two without scanning the earlier cells.','Index: 0 1 2 *3 4 | Cells: 8 4 6 *2 9',3],
      ['Save the original','Copy four into one temporary cell so the next write cannot lose it.','Cells: 8 *4 6 2 9 | Saved: *4',4],
      ['Copy across','Write two at index one. Both positions briefly contain two.','Cells: 8 *2 6 2 9 | Saved: 4',5],
      ['Restore the saved value','Write four at index three. The number of reads and writes stays fixed as the array grows.','Index: 0 1 2 *3 4 | Cells: 8 +2 6 *4 9',6]
    ],
  },
].map(item=>[item.id,item]))
