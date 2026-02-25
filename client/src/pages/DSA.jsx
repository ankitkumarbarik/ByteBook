import React from "react";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Separator } from "../components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

const DSA = () => {
  return (
    <div className="max-w-5xl mx-auto pt-8 pb-32 px-6 md:px-0 font-sans min-h-screen">
      
      {/* Header Section */}
      <div className="mb-16 border-b border-black/10 pb-12">
        <Badge variant="outline" className="mb-6 font-mono tracking-widest uppercase text-xs border-emerald-200 text-emerald-700 bg-emerald-50">
          Module 03 // Algorithmic Architecture
        </Badge>
        <h1 className="text-5xl md:text-7xl font-[1000] tracking-tighter uppercase leading-[0.85] text-emerald-600 mb-6 drop-shadow-sm">
          Data Structures <br/>& Algorithms
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed font-medium">
          A definitive, pattern-centric specification. Algorithmic architecture is not syntax memorization; it requires mathematical intuition, strict degradation from brute-force complexity, and the ability to recognize fundamental data architectures.
        </p>
      </div>

      <div className="space-y-20">
        
        {/* SECTION 1: Foundations of DSA */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm shadow-md">1</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Foundations of DSA</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
             <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
               <p>
                 A <strong>Data Structure</strong> is simply a way to organize and store data in memory (like Arrays or Trees) to query or update it efficiently. An <strong>Algorithm</strong> is a strict set of instructions executed to solve a specific problem.
               </p>
               <p>
                 Interviews use DSA to test your <em>problem-solving proxy</em>. Can you identify an inefficient process, reason about CPU and RAM constraints, and mathematically prove your optimization using Asymptotic Notation?
               </p>
             </div>
             <div>
               <Card className="bg-slate-50 border-emerald-100 shadow-sm">
                  <CardHeader className="bg-white border-b border-emerald-50 pb-4">
                    <CardTitle className="text-sm font-mono tracking-wide uppercase text-emerald-800">Time & Space Complexity</CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 text-sm text-slate-600 leading-relaxed font-mono">
                     <ul className="space-y-2 list-none p-0 m-0">
                       <li><strong>Big-O (O):</strong> Worst-case scenario. The absolute upper bound of execution time/memory. (Always evaluated in interviews).</li>
                       <li><strong>Big-Omega (Ω):</strong> Best-case scenario (lower bound).</li>
                       <li><strong>Big-Theta (Θ):</strong> Average-case (tight bound).</li>
                     </ul>
                     <p className="mt-4 font-sans text-xs bg-yellow-50 text-yellow-800 p-2 border border-yellow-200 rounded">
                        <strong>Asymptotic Reduction:</strong> Constants are mathematically discarded. <code className="bg-yellow-100 px-1">O(2N + 1000)</code> rigorously reduces to <code className="bg-yellow-100 px-1">O(N)</code>. Technical validation relies entirely on calculating the highest order of growth as input payloads approach infinity.
                     </p>
                  </CardContent>
               </Card>
             </div>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 2: Recursion & Backtracking */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm shadow-md">2</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Recursion & Backtracking</h2>
          </div>
          
          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed mb-6">
             <p>Recursion defines a call stack segment invoking itself until intercepting a strict memory termination boundary (Base Case). Architecturally, it resolves massive computational trees by subdividing them into granular instances of identical sub-problems.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="border-black/5 shadow-sm bg-slate-50">
              <CardHeader className="pb-2">
                 <CardTitle className="text-lg">Internal Memory (Stack Frames)</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                <p className="mb-4">Every time a recursive call is made, the OS creates a new <strong>Stack Frame</strong> in memory allocating space for that call's local variables and execution pointer. The execution pauses, waiting for the deeper recursion to evaluate and return.</p>
                <p>If you miss a base case, you trigger a <strong>Stack Overflow</strong> because you exhaust physical RAM allocating infinite frames.</p>
              </CardContent>
            </Card>

            <Card className="border-black/5 shadow-sm bg-slate-950 text-slate-300">
              <CardHeader className="pb-2 border-b border-white/10 mb-4">
                 <CardTitle className="text-lg text-emerald-400">Backtracking Pattern</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="mb-3">Backtracking is just recursion with an "undo" step. It builds a solution incrementally.</p>
                <ol className="list-decimal pl-4 space-y-1 text-slate-400">
                  <li>Make a choice (Modify state).</li>
                  <li>Recurse (Explore that path to completion).</li>
                  <li><strong>Undo the choice</strong> (Revert state).</li>
                </ol>
                <p className="mt-3 italic opacity-80">Commonly used in: Permutations, Combinations, Sudoku Solver, N-Queens.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 3: Arrays (Pattern Section) */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm shadow-md">3</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Arrays: Core Pattern Recognition</h2>
          </div>

          <Tabs defaultValue="twopointer" className="w-full">
            <TabsList className="flex flex-wrap h-auto bg-slate-100 p-1 rounded-lg mb-6">
              <TabsTrigger value="twopointer" className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">Two Pointer</TabsTrigger>
              <TabsTrigger value="sliding" className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">Sliding Window</TabsTrigger>
              <TabsTrigger value="prefix" className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">Prefix Sum</TabsTrigger>
              <TabsTrigger value="kadane" className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">Kadane's Algorithm</TabsTrigger>
            </TabsList>
            
            <TabsContent value="twopointer">
              <div className="bg-slate-50 border border-black/10 rounded-xl p-6 text-sm text-slate-700">
                 <h3 className="font-bold text-lg mb-2">Two Pointer Technique</h3>
                 <p className="mb-4"><strong>Intuition:</strong> Used primarily on <em>sorted</em> arrays to find pairs or subsets. Instead of nested loops O(N²), you place pointers at the opposite ends of the array and squeeze inward based on a condition, achieving O(N) time.</p>
                 <pre className="bg-slate-950 text-emerald-300 p-4 rounded-lg font-mono text-xs overflow-x-auto">
{`// Target Sum in Sorted Array
let left = 0, right = arr.length - 1;
while(left < right) {
  const sum = arr[left] + arr[right];
  if(sum === target) return [left, right];
  else if(sum < target) left++; // Need bigger number, move left pointer
  else right--; // Need smaller number, move right pointer
}`}</pre>
              </div>
            </TabsContent>

            <TabsContent value="sliding">
              <div className="bg-slate-50 border border-black/10 rounded-xl p-6 text-sm text-slate-700">
                 <h3 className="font-bold text-lg mb-2">Sliding Window</h3>
                 <p className="mb-4"><strong>Intuition:</strong> Used when asking for a "longest/shortest <em>contiguous subarray or substring</em>". Rather than re-evaluating overlapping subsets, maintain a "window" of valid elements, expanding the right edge and shrinking the left edge when constraints break.</p>
                 <p className="font-bold text-emerald-700">Architectural Indicators: "Contiguous Sequence Constraints", "Max Sum Subarray Payload Size K", "Longest Substring Execution Bounds".</p>
              </div>
            </TabsContent>

            <TabsContent value="prefix">
              <div className="bg-slate-50 border border-black/10 rounded-xl p-6 text-sm text-slate-700">
                 <h3 className="font-bold text-lg mb-2">Prefix Sum</h3>
                 <p className="mb-4"><strong>Intuition:</strong> Used when you need to run multiple sum queries on varying ranges of an array. Pre-compute a cumulative sum array. The sum between indices <code>i</code> and <code>j</code> is simply <code>prefix[j] - prefix[i-1]</code>. Reduces O(N) queries to O(1) queries.</p>
              </div>
            </TabsContent>
            
            <TabsContent value="kadane">
              <div className="bg-slate-50 border border-black/10 rounded-xl p-6 text-sm text-slate-700">
                 <h3 className="font-bold text-lg mb-2">Kadane's Algorithm</h3>
                 <p className="mb-4"><strong>Intuition:</strong> The definitive O(N) solution for the "Maximum Subarray Sum" problem. Conceptually: maintain a running sum. If the running sum ever drops below zero, it's a liability to future subarrays, so reset it to 0.</p>
                 <pre className="bg-slate-950 text-emerald-300 p-4 rounded-lg font-mono text-xs overflow-x-auto">
{`let max_so_far = -Infinity;
let current_max = 0;

for (let i = 0; i < nums.length; i++) {
  current_max += nums[i];
  if (current_max > max_so_far) max_so_far = current_max;
  if (current_max < 0) current_max = 0; // The reset logic
}`}</pre>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 4 & 5: Strings & Linked Lists */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm shadow-md">4</span>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Strings</h2>
              </div>
              <ul className="space-y-4 text-sm text-slate-700 border-l-2 border-slate-200 pl-4">
                <li><strong>Frequency Counter:</strong> Optimal mitigation for Anagram or "Isomorphic String" validations. Implement Hash Mapping or fixed-size Arrays (Size 26 for ASCII constraint) to aggregate character frequencies, achieving linear O(N) evaluation.</li>
                <li><strong>Palindromic Iteration:</strong> Center-expansion heuristics are mandatory for calculating maximum palindromic substrings, systematically eliminating catastrophic O(N³) brute-force boundaries.</li>
                <li><strong>String Immutability:</strong> String primitives in JS/Java operate on strict immutability. Unchecked concatenation triggers devastating memory overheads creating distinct objects per loop. Engineering standards demand pushing data to an Array buffer followed by an aggregated <code>.join('')</code> execution for unified O(N) memory allocations.</li>
              </ul>
            </div>
            
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm shadow-md">5</span>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Linked Lists</h2>
              </div>
              <p className="text-sm text-slate-600 mb-4">Unlike Arrays, LL memory is scattered everywhere. Nodes are connected strictly via pointer references (<code>next</code>).</p>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="fastslow" className="border-black/10">
                  <AccordionTrigger className="text-sm font-bold">Fast & Slow Pointers (Floyd's)</AccordionTrigger>
                  <AccordionContent className="text-xs text-slate-600">
                    One pointer moves 1 step, the other moves 2 steps. If they ever intersect, you have proven a Cycle exists in the LL. Also used to dynamically find the exact middle of an LL in one pass.
                  </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="reverse" className="border-black/10">
                  <AccordionTrigger className="text-sm font-bold">Reversal Logic Intuiton</AccordionTrigger>
                  <AccordionContent className="text-xs text-slate-600">
                    To reverse an LL in place (O(1) memory), you must juggle three pointers: `prev`, `curr`, and `next`. You temporarily store `curr.next`, re-point `curr.next` to `prev`, and shift all pointers forward until `curr` falls off the end (hits null).
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 6 & 7: Stack/Queue & Hashing */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm shadow-md">6 & 7</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Stacks, Queues, & Hashing</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="border-black/5 shadow-sm bg-slate-50">
              <CardHeader className="pb-2">
                 <CardTitle className="text-lg">The Monotonic Stack</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                <p className="mb-4"><strong>Pattern Isolation:</strong> "Next Greater Element" evaluations and "Largest Rectangle Histogram" computation.</p>
                <p>A monotonic stack mechanically enforces ascending or descending memory order. Iterating through payloads, if an operation breaches sequential order, the stack aggressively executes a <code>pop()</code> cycle to process bypassed references. This guarantees amortized O(N) constraints irrespective of encapsulated `while` loops.</p>
              </CardContent>
            </Card>

            <Card className="border-black/5 shadow-sm bg-slate-50">
              <CardHeader className="pb-2">
                 <CardTitle className="text-lg">Hashing (O(N²) ➔ O(N))</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                <p className="mb-4">Hash Maps (Objects/Maps in JS) provide O(1) amortized lookup. They are the ultimate weapon for trading Space Complexity to obliterate Time Complexity.</p>
                <p><strong>Two Sum Logic:</strong> Instead of nested loops comparing every pair, iterate once. Calculate the <code>complement = target - current</code>. If <code>complement</code> exists in the Hash Map, return immediately. Otherwise, insert the <code>current</code> value into the map.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 8: Trees */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm shadow-md">8</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Trees (High Priority)</h2>
          </div>
          
           <p className="text-slate-700 leading-relaxed mb-6">
            Trees are structurally constrained Graphs, lacking cyclical reference pointers and anchoring on a singular root coordinate. The majority of node traversal challenges are resolved by adapting classical DFS or BFS memory schemas.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <Card className="bg-slate-950 text-slate-300 border-none rounded-xl overflow-hidden shadow-xl">
               <div className="p-4 border-b border-white/10 flex justify-between items-center bg-slate-900">
                  <span className="font-mono text-sm font-bold text-emerald-400">Depth First Search (DFS)</span>
               </div>
               <div className="p-5 text-sm space-y-4">
                 <p>Dives aggressively down to the leaf node before exploring lateral branches. Utilizes the <strong>Call Stack (Recursion)</strong> naturally.</p>
                 <ul className="list-disc pl-5 opacity-80 text-xs text-slate-400">
                   <li><strong>Pre-order (N-L-R):</strong> Root, Left, Right (Used for copying/serialization).</li>
                   <li><strong>In-order (L-N-R):</strong> Left, Root, Right (Yields strictly sorted data in a Binary Search Tree).</li>
                   <li><strong>Post-order (L-R-N):</strong> Left, Right, Root (Used to delete trees or bubble-up values from leaves).</li>
                 </ul>
               </div>
            </Card>

            <Card className="bg-slate-950 text-slate-300 border-none rounded-xl overflow-hidden shadow-xl">
               <div className="p-4 border-b border-white/10 flex justify-between items-center bg-slate-900">
                  <span className="font-mono text-sm font-bold text-blue-400">Breadth First Search (BFS)</span>
               </div>
               <div className="p-5 text-sm space-y-4">
                 <p>Explores the tree level-by-level spreading outwards. Requires explicitly managing a <strong>Queue (FIFO)</strong> data structure.</p>
                 <p className="opacity-80 text-xs text-slate-400 leading-relaxed">
                   <strong>Intuition:</strong> Push the root into a Queue. While Queue is not empty, pop the front, process it, and push its Left and Right children into the back of the Queue. Essential for finding the "Shortest Path" or solving "Level Order Traversal".
                 </p>
               </div>
            </Card>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 11 & 12: Dynamic Programming & Greedy */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm shadow-md">11 & 12</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Dynamic Programming & Greedy Approaches</h2>
          </div>

          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed mb-8">
            <p>
              <strong>Dynamic Programming (DP)</strong> is simply an optimization over plain recursion. It works when a problem exhibits two traits: <em>Overlapping Subproblems</em> (you evaluate the same branch repeatedly like in Fibonacci) and <em>Optimal Substructure</em> (the global optimum is derived from local optimums).
            </p>
          </div>

          <Tabs defaultValue="dp" className="w-full">
            <TabsList className="bg-slate-100 p-1 rounded-lg inline-flex mb-6">
              <TabsTrigger value="dp" className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">DP Modalities</TabsTrigger>
              <TabsTrigger value="greedy" className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">Greedy Fallacy</TabsTrigger>
            </TabsList>
            
            <TabsContent value="dp">
              <div className="bg-slate-50 border border-black/10 rounded-xl p-6 text-sm text-slate-700">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                     <h4 className="font-bold text-emerald-700 mb-2">Top-Down (Memoization)</h4>
                     <p>Write the recursive solution first. Then, pass an Array/Map storing the results of costly recursive calls. If your recursive call hits a state already evaluated in the dictionary, return the cached value. O(2^N) collapses instantly into O(N).</p>
                   </div>
                   <div>
                     <h4 className="font-bold text-blue-700 mb-2">Bottom-Up (Tabulation)</h4>
                     <p>Ditch recursion entirely to avoid Stack Overflows. Create a DP array, establish the strict base cases at `dp[0]` and `dp[1]`, and construct an iterative `for` loop that builds the final answer upward by referencing previous indices.</p>
                   </div>
                 </div>
              </div>
            </TabsContent>

            <TabsContent value="greedy">
              <div className="bg-slate-50 border border-black/10 rounded-xl p-6 text-sm text-slate-700">
                 <p className="mb-4"><strong>Greedy Algorithms</strong> aggressively pick the local optimal choice at the current isolated step, hoping it leads to a global optimal solution. (e.g., Fractional Knapsack, Dijkstra's).</p>
                 <p className="p-3 bg-red-50 border border-red-200 rounded text-red-900 font-medium">
                  <strong>Why it fails:</strong> Greedy lacks foresight. In solving the 0/1 Knapsack problem or Coin Change (with non-standard coin denominations), greedy might take the largest coin first, immediately blocking the true mathematical optimal combination. When a problem requires exhaustive combinatorial foresight, you MUST use DP.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 13: Final Strategy */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-sm shadow-md">13</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Structured Implementation Protocol</h2>
          </div>

          <Card className="bg-slate-950 text-white border-none shadow-xl">
             <CardContent className="p-8">
               <ol className="list-decimal pl-5 space-y-6 text-slate-300">
                 <li>
                   <strong className="text-white block mb-1">Establish Constraints Boundary.</strong>
                   <span className="text-sm">Never blind-compile. Outline edge cases. Ascertain array emptiness protocols, negative value handling, integer overflow parameters, and maximum memory payload size.</span>
                 </li>
                 <li>
                   <strong className="text-emerald-400 block mb-1">Define Baseline Degradation.</strong>
                   <span className="text-sm">Verbally acknowledge the O(N²) unoptimized baseline. Example: "A nested sequential sort costs O(N²) time. I will eliminate this delay bypassing array loops entirely and introducing an O(1) amortized Hash Map."</span>
                 </li>
                 <li>
                   <strong className="text-white block mb-1">Isolate the Architecture Pattern.</strong>
                   <span className="text-sm">Classify the physical limitation: Are memory blocks contiguous? (Sliding Window). Does data naturally stratify geographically? (BFS). Does the dataset maintain ascending validity? (Two Pointers / Binary Search).</span>
                 </li>
                 <li>
                   <strong className="text-white block mb-1">Execute Manual Simulation.</strong>
                   <span className="text-sm">Systematically trace algorithmic logic with a granular dataset payload internally before mapping structural code implementations. Ensure memory bounds remain fully deterministic.</span>
                 </li>
               </ol>
             </CardContent>
          </Card>
        </section>

      </div>
    </div>
  );
};

export default DSA;
