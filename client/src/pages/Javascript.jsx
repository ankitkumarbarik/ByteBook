import React from "react";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Separator } from "../components/ui/separator";

const Javascript = () => {
  return (
    <div className="max-w-5xl mx-auto pt-8 pb-32 px-6 md:px-0 font-sans min-h-screen">
      
      {/* Header Section */}
      <div className="mb-16 border-b border-black/10 pb-12">
        <Badge variant="outline" className="mb-6 font-mono tracking-widest uppercase text-xs border-black/20 text-slate-600">
          Module 01 // Execution Model & Runtime Mechanics
        </Badge>
        <h1 className="text-5xl md:text-7xl font-[1000] tracking-tighter uppercase leading-[0.85] text-amber-500 mb-6 drop-shadow-sm">
          JavaScript <br/>Internals
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed font-medium">
          A definitive structural analysis of the JavaScript runtime. This module bypasses syntax abstractions to document compiler heuristics, memory allocation lifecycles, and the asynchronous event loop architecture required for senior-level engineering validation.
        </p>
      </div>

      <div className="space-y-24">
        
        {/* SECTION 1: Execution Context */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-white font-bold text-sm shadow-md">1</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">V8 Execution Context Architecture</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
             <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
               <p>
                 Everything in JavaScript happens inside an <strong>Execution Context</strong>. 
                 When a JavaScript engine (like V8) reads a script, it first creates the <strong>Global Execution Context (GEC)</strong> and pushes it onto the <strong>Call Stack</strong>.
               </p>
               <p>Every Execution Context operates in two phases:</p>
               <ol className="list-decimal pl-5 space-y-2">
                 <li><strong>Memory Allocation Phase:</strong> The compiler performs a preemptive sweep, mapping identifiers to memory addresses. Variables declared with <code>var</code> are initialized as <code>undefined</code>. Function declarations are fully hoisted into contiguous memory blocks.</li>
                 <li><strong>Code Execution Phase:</strong> The engine interprets operations sequentially. Variables receive concrete assignments. At function invocation, a dedicated <strong>Function Execution Context (FEC)</strong> is initialized and pushed to the Call Stack constraint.</li>
               </ol>
             </div>
             <div>
               <Card className="bg-slate-50 border-black/10 shadow-sm">
                  <CardHeader className="bg-white border-b border-black/5 pb-4">
                    <CardTitle className="text-sm font-mono tracking-wide uppercase text-slate-800">Lexical Environment & Scope</CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 text-sm text-slate-600 leading-relaxed">
                    <p className="mb-4">
                      A <strong>Lexical Environment</strong> is essentially the local memory along with a reference to the lexical environment of its parent. 
                    </p>
                    <p>
                      When the JS engine cannot find a variable in the current local memory, it traverses down this <strong>Scope Chain</strong> (following the parent references) until it reaches the Global Scope. If it's not found there, it throws a <code>ReferenceError</code>.
                    </p>
                  </CardContent>
               </Card>
             </div>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 2: Prototype System */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-white font-bold text-sm shadow-md">2</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Objects & The Prototype System</h2>
          </div>
          
          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed mb-8">
            <p>
              JavaScript relies entirely on <strong>Prototypal Delegation</strong> rather than classical inheritance schemas (the <code>class</code> keyword is simply syntactic sugar over prototypes). 
              Every object retains a hidden internal <code>[[Prototype]]</code> property, establishing an active memory reference to its ancestral constructor.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full mb-8">
            <AccordionItem value="chain" className="border-black/10">
              <AccordionTrigger className="text-lg font-bold hover:no-underline text-slate-800">The Prototype Chain & Property Lookup</AccordionTrigger>
              <AccordionContent className="bg-slate-50 p-6 rounded-b-lg border-x border-b border-black/5 text-slate-700">
                <p className="mb-4">
                  When you try to access a property on an object (e.g., <code>obj.name</code>), the engine first checks if the object itself has that property. If it doesn't, it looks at the object's <code>__proto__</code>. It continues checking up this <strong>Prototype Chain</strong> until it finds the property or reaches <code>null</code>.
                </p>
                <pre className="bg-slate-950 text-amber-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
{`const parent = { greet: () => "Hello" };
const child = Object.create(parent); // child.__proto__ === parent

console.log(child.greet()); // "Hello" 
// Engine checks 'child'. No 'greet'. 
// Engine checks 'child.__proto__'. Found 'greet'. Execute.`}</pre>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="constructor" className="border-black/10">
              <AccordionTrigger className="text-lg font-bold hover:no-underline text-slate-800">Constructor Functions vs Factory Functions</AccordionTrigger>
              <AccordionContent className="bg-slate-50 p-6 border-x border-b border-black/5 text-slate-700">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold mb-2 text-sm uppercase tracking-widest text-slate-500">Factory Function</h4>
                    <pre className="bg-slate-950 text-slate-300 p-4 rounded-lg font-mono text-xs overflow-x-auto">
{`function createUser(name) {
  // Creates a brand new object every time
  return {
    name,
    sayName() { console.log(this.name) }
  };
}
// Problem: sayName is recreated in memory 
// for every user.`}</pre>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 text-sm uppercase tracking-widest text-slate-500">Constructor Function + Prototype</h4>
                    <pre className="bg-slate-950 text-slate-300 p-4 rounded-lg font-mono text-xs overflow-x-auto">
{`function User(name) {
  this.name = name;
}
// Shared in memory via prototype link!
User.prototype.sayName = function() {
  console.log(this.name);
}
const user1 = new User("Alice");`}</pre>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="new" className="border-black/10">
              <AccordionTrigger className="text-lg font-bold hover:no-underline text-blue-600 bg-blue-50/50 px-4 rounded-t-lg">Deep Dive: What does the 'new' keyword actually do?</AccordionTrigger>
              <AccordionContent className="bg-blue-50/30 p-6 border-x border-b border-blue-100 text-slate-700 px-4">
                <ol className="list-decimal pl-5 space-y-2">
                  <li>Creates a brand new empty object: <code>{`{}`}</code>.</li>
                  <li>Links the newly created object to another object by setting its <code>[[Prototype]]</code> to the Constructor Function's <code>prototype</code> object.</li>
                  <li>Calls the Constructor Function with the <code>this</code> context bound to the newly created object.</li>
                  <li>Automatically returns the newly created object (unless the constructor explicitly returns a non-primitive object).</li>
                </ol>
                <div className="mt-4 p-4 border border-blue-200 bg-white rounded-md text-sm">
                  <p><strong>Class Syntax Proof:</strong> JavaScript <code>class</code> is merely a proxy instruction for this exact prototype-linking mechanism. Method declarations within a class block are physically mapped to the <code>Constructor.prototype</code> memory address during instantiation.</p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 3: THIS Keyword */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-white font-bold text-sm shadow-md">3</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">The <code>this</code> Keyword Mastery</h2>
          </div>
          
          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed mb-6">
             <p>The evaluation of <code>this</code> is strictly determined at <strong>runtime</strong> based on the execution calculus of <strong>invocation</strong>, not lexical scoping. This dynamic pointer binding is a primary failure vector in asynchronous architectures.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <Card className="border-black/5 shadow-sm">
              <CardHeader className="p-4 border-b border-black/5 bg-slate-50">
                <CardTitle className="text-md">1. Global Scope</CardTitle>
              </CardHeader>
              <CardContent className="p-4 text-sm text-slate-600">
                In browsers, <code>this</code> is the <code>window</code> object. In Node.js, it is the <code>global</code> object (or an empty object <code>{`{}`}</code> in modules).
              </CardContent>
            </Card>

            <Card className="border-black/5 shadow-sm">
              <CardHeader className="p-4 border-b border-black/5 bg-slate-50">
                <CardTitle className="text-md">2. Normal Function Call</CardTitle>
              </CardHeader>
              <CardContent className="p-4 text-sm text-slate-600">
                <code>this</code> points to the global object. However, in <code>"use strict"</code> mode, it is strictly bound to <code>undefined</code>.
              </CardContent>
            </Card>

            <Card className="border-black/5 shadow-sm">
              <CardHeader className="p-4 border-b border-black/5 bg-slate-50">
                <CardTitle className="text-md">3. Method Call (Dot notation)</CardTitle>
              </CardHeader>
              <CardContent className="p-4 text-sm text-slate-600">
                Look to the left of the dot. The object before the dot at call-time becomes <code>this</code>. E.g., in <code>user.printName()</code>, <code>this</code> is <code>user</code>.
              </CardContent>
            </Card>

            <Card className="border-black/5 shadow-sm border-amber-200">
              <CardHeader className="p-4 border-b border-amber-200 bg-amber-50 rounded-t-lg">
                <CardTitle className="text-md text-amber-900">4. Arrow Functions (Lexical this)</CardTitle>
              </CardHeader>
              <CardContent className="p-4 text-sm text-amber-900 font-medium">
                Arrow functions <strong>do not have their own <code>this</code> binding</strong>. They lexically resolve <code>this</code> by looking up the scope chain into the outer normal function. They also don't have an <code>arguments</code> object.
              </CardContent>
            </Card>
          </div>

          <Card className="bg-slate-950 text-slate-300 border-none shadow-xl border border-black/20">
             <CardHeader className="border-b border-white/10">
               <CardTitle className="text-white text-lg font-mono">Interview Trap Scenario</CardTitle>
             </CardHeader>
             <CardContent className="p-0">
               <div className="grid grid-cols-1 md:grid-cols-2">
                 <div className="p-6 border-b md:border-b-0 md:border-r border-white/10">
                   <pre className="font-mono text-xs">{`const obj = {
  name: "ByteAtlas",
  regularFunc: function() {
    console.log(this.name);
    
    const arrowFunc = () => {
      console.log(this.name);
    };
    arrowFunc();
  }
};
const unbound = obj.regularFunc;
unbound(); // Execution`}</pre>
                 </div>
                 <div className="p-6">
                   <h4 className="text-amber-400 font-bold mb-2">Execution Flow:</h4>
                   <ol className="list-decimal pl-4 text-sm space-y-2">
                     <li><code>unbound()</code> is called as a normal function (no dot).</li>
                     <li>Therefore, inside <code>regularFunc</code>, <code>this</code> is <code>window</code> (or undefined in strict).</li>
                     <li><code>this.name</code> logs <code>undefined</code>.</li>
                     <li><code>arrowFunc</code> is called. It has no <code>this</code>. It looks up lexically to <code>regularFunc</code>'s <code>this</code>, which is currently <code>window</code>.</li>
                     <li>It also logs <code>undefined</code>.</li>
                   </ol>
                 </div>
               </div>
             </CardContent>
          </Card>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 4: Functions Mastery */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-white font-bold text-sm shadow-md">4</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Functions & Closures Mastery</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="border-black/5 shadow-sm col-span-1 md:col-span-2">
              <CardHeader className="bg-slate-50 border-b border-black/5 pb-4">
                 <CardTitle className="text-lg">Closures (Memory Architecture)</CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-slate-700 text-sm leading-relaxed">
                <p className="mb-4">
                  A closure is an active memory reference boundary. It allows an inner function to permanently access variables declared in outer, enclosing lexical scopes, regardless of execution timeline constraints.
                </p>
                <p>
                  <strong>Architectural Mechanism:</strong> Upon return of an inner function, the outer Function Execution Context is destroyed from the Call Stack. However, any persistent variable references required by the inner function are actively shielded from Garbage Collection and stored in a dedicated heap space via the hidden <code>[[Environment]]</code> property.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-black/5 shadow-sm bg-slate-950 text-slate-300">
              <CardContent className="p-6 flex flex-col justify-center h-full">
                <h4 className="font-bold text-white mb-2">Hoisting Diff</h4>
                <p className="text-xs mb-2"><span className="text-green-400">Declaration:</span> Entirely hoisted. Usable before initialization.</p>
                <p className="text-xs"><span className="text-amber-400">Expression (let/const):</span> Hoisted into Temporal Dead Zone (TDZ). Throws error if used before init line.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 5: Async JS */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-white font-bold text-sm shadow-md">5</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Async JavaScript & The Event Loop</h2>
          </div>
          
          <p className="text-slate-700 leading-relaxed mb-6">
            The V8 engine runtime is strictly single-threaded and synchronously blocking. Asynchronous I/O operations are offloaded entirely to Browser Runtime environments (Web APIs) or Node's C++ <code>libuv</code> thread pool to prevent catastrophic main-thread locking.
          </p>

          <Tabs defaultValue="loop" className="w-full">
            <TabsList className="w-full justify-start rounded-none border-b border-black/5 bg-transparent p-0 mb-6">
              <TabsTrigger value="loop" className="rounded-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 font-bold">The Event Loop</TabsTrigger>
              <TabsTrigger value="promises" className="rounded-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 font-bold">Promises State Machine</TabsTrigger>
            </TabsList>
            
            <TabsContent value="loop" className="animate-in fade-in slide-in-from-bottom-2">
              <div className="bg-slate-50 border border-black/10 rounded-xl p-6 text-sm text-slate-700">
                <ol className="list-decimal pl-5 space-y-4">
                  <li><strong>Asynchronous Offload:</strong> Synchronous operations (e.g., <code>fetch()</code>, <code>setTimeout</code>) are delegated to external byteatlas APIs, decoupling their execution latency from the main V8 thread.</li>
                  <li><strong>Callback Queuing:</strong> Upon external resolution, payloads are routed back into designated memory queues:
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                       <li>DOM Events / Timers queue into the <strong>Macrotask Queue</strong>.</li>
                       <li>Promises / Observers skip the line into the high-priority <strong>Microtask Queue</strong>.</li>
                    </ul>
                  </li>
                  <li><strong>The Event Loop Arbitration:</strong> The Event Loop continuously monitors the active Call Stack. If idle, it aggressively dequeues operations. <strong>Crucially: The Event Loop enforces microtask exhaustion; it will systematically evaluate every pending Microtask before permitting a single Macrotask execution.</strong></li>
                </ol>
              </div>
            </TabsContent>

            <TabsContent value="promises" className="animate-in fade-in slide-in-from-bottom-2">
              <div className="bg-slate-50 border border-black/10 rounded-xl p-6 text-sm text-slate-700">
                <p className="mb-4">Internal State Machine of a Promise:</p>
                <div className="flex gap-4 mb-4">
                  <Badge className="bg-slate-200 text-slate-700 hover:bg-slate-200">Pending</Badge> ➔
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Fulfilled (Resolved)</Badge> OR
                  <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Rejected</Badge>
                </div>
                <p className="mb-4">
                  Upon settlement, resolution data is written directly to the hidden <code>[[PromiseResult]]</code> memory slot. Concurrent <code>.then()</code> subscriptions are instantaneously compiled and moved into the <strong>Microtask Queue</strong>.
                </p>
                <p className="p-3 bg-amber-50 border border-amber-200 rounded text-amber-900 font-medium">
                  <strong>async/await Syntax:</strong> This is strict generator-based syntactic sugar over Promise state machines. An <code>await</code> instruction forces a hard yield back to the main thread, suspending local Execution Context state entirely until Promise resolution is verified.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 6 & 7: Array Methods & Call/Apply/Bind */}
        <section>
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
             
             {/* Array Methods */}
             <div>
                <div className="flex items-center gap-4 mb-6">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-white font-bold text-sm shadow-md">6</span>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">Array Internals</h2>
                </div>
                <ul className="space-y-4 text-sm text-slate-700 border-l-2 border-slate-200 pl-4">
                  <li><strong><code>map()</code>:</strong> Iterates over an array, calls the callback for each element, and <em>returns a brand new array</em>. Use when transforming data.</li>
                  <li><strong><code>filter()</code>:</strong> Iterates and returns a new array containing only elements where the callback evaluated to <code>true</code>.</li>
                  <li><strong><code>reduce()</code>:</strong> Accumulates an array into a single value (e.g., sum, or flattening). Takes an accumulator and current value.</li>
                  <li><strong><code>forEach()</code>:</strong> Iterates and executes the callback, but <em>returns <code>undefined</code></em>. Cannot be chained. Used for side-effects (e.g., logging).</li>
                </ul>
             </div>

             {/* Call, Apply, Bind */}
             <div>
                <div className="flex items-center gap-4 mb-6">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-white font-bold text-sm shadow-md">7</span>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">Call, Apply, Bind</h2>
                </div>
                <p className="text-sm text-slate-600 mb-4">These methods belong to <code>Function.prototype</code>. They are used to explicitly alter the <code>this</code> context of a function.</p>
                <div className="space-y-3">
                  <div className="bg-slate-50 p-3 rounded border border-black/5">
                    <p className="text-sm font-bold"><code>func.call(thisArg, arg1, arg2)</code></p>
                    <p className="text-xs text-slate-600">Invokes the function immediately, injecting <code>thisArg</code> as the <code>this</code> context.</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded border border-black/5">
                    <p className="text-sm font-bold"><code>func.apply(thisArg, [argsArray])</code></p>
                    <p className="text-xs text-slate-600">Same as call, but takes arguments as an array. Useful historically for <code>Math.max.apply(null, arr)</code>.</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded border border-black/5 border-l-4 border-l-blue-500">
                    <p className="text-sm font-bold"><code>func.bind(thisArg, arg1)</code></p>
                    <p className="text-xs text-slate-600">Returns a <strong>brand new copied function</strong> with the <code>this</code> context permanently bound. It is not executed immediately. Used heavily in React class components or event listeners.</p>
                  </div>
                </div>
             </div>
           </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 8: Polyfills */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 text-white font-bold text-sm shadow-md">8</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Writing Polyfills</h2>
          </div>

          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed mb-6">
            <p>
              Polyfills are crucial compatibility scripts injected to replicate modern ECMA specifications within deprecated runtime environments.
              Engineering interviews weaponize polyfill creation strictly to audit your localized comprehension of low-level data structures and prototype injection vulnerabilities.
            </p>
          </div>

          <Tabs defaultValue="map" className="w-full">
            <TabsList className="bg-slate-100 p-1 rounded-lg inline-flex mb-6">
              <TabsTrigger value="map" className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">Array.map() polyfill</TabsTrigger>
              <TabsTrigger value="bind" className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">Function.bind() polyfill</TabsTrigger>
            </TabsList>
            
            <TabsContent value="map">
              <div className="bg-slate-950 p-6 rounded-xl border border-black/10 text-sm shadow-xl">
                 <pre className="font-mono text-green-400 overflow-x-auto">
{`// 1. Attach to prototype so all arrays can use it
Array.prototype.myMap = function(callback, thisArg) {
  // 2. Validate early
  if (typeof callback !== 'function') throw new TypeError(callback + ' is not a function');
  
  // 3. 'this' refers to the array calling the method
  const arr = this;
  const result = [];
  
  // 4. Loop mapping logic
  for (let i = 0; i < arr.length; i++) {
    if (i in arr) { // Check for empty slots
      // 5. Execute callback with applied thisArg context
      result[i] = callback.call(thisArg, arr[i], i, arr);
    }
  }
  
  // 6. Return new array
  return result;
};`}</pre>
              </div>
            </TabsContent>

            <TabsContent value="bind">
              <div className="bg-slate-950 p-6 rounded-xl border border-black/10 text-sm shadow-xl">
                 <pre className="font-mono text-blue-400 overflow-x-auto">
{`Function.prototype.myBind = function(context, ...args) {
  // 1. 'this' points to the original function being bound
  const originalFunc = this;
  
  if (typeof originalFunc !== 'function') {
    throw new TypeError('Bind must be called on a function');
  }

  // 2. Return a new executable function
  return function(...newArgs) {
    // 3. Execute original function using apply. 
    //    Combine args passed at binding time + execution time.
    return originalFunc.apply(context, [...args, ...newArgs]);
  };
};

const user = { name: "Ankit" };
function greet(greeting) { return greeting + " " + this.name; }

const bound = greet.myBind(user, "Hello");
console.log(bound()); // "Hello Ankit"`}</pre>
              </div>
            </TabsContent>
          </Tabs>

        </section>

      </div>
    </div>
  );
};

export default Javascript;
