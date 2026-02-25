import React from "react";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Separator } from "../components/ui/separator";

const Typescript = () => {
  return (
    <div className="max-w-5xl mx-auto pt-8 pb-32 px-6 md:px-0 font-sans min-h-screen">
      
      {/* Header Section */}
      <div className="mb-16 border-b border-black/10 pb-12">
        <Badge variant="outline" className="mb-6 font-mono tracking-widest uppercase text-xs border-blue-200 text-blue-700 bg-blue-50">
          Module 02 // Compilation & Type Architecture
        </Badge>
        <h1 className="text-5xl md:text-7xl font-[1000] tracking-tighter uppercase leading-[0.85] text-blue-700 mb-6 drop-shadow-sm">
          TypeScript <br/>Internals
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed font-medium">
          A rigorous structural analysis of the TypeScript compiler. This module defines the strict boundaries between compile-time type validation and runtime execution, exploring architectural type erasure, control flow narrowing, and complex generic constraints.
        </p>
      </div>

      <div className="space-y-24">
        
        {/* SECTION 1: Why TypeScript Exists */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-700 text-white font-bold text-sm shadow-md">1</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">The Architectural Imperative</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
             <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
               <p>
                 JavaScript inherently operates on <strong>dynamic typing</strong>, determining variable allocation exclusively at runtime. This introduces critical instability vectors in enterprise architectures, allowing null-reference exceptions and type mismatches to trigger catastrophic runtime failures.
               </p>
               <p>
                 TypeScript enforces a <strong>static type safety layer</strong> operating entirely within the <strong>compilation phase</strong>.
               </p>
               <ul className="list-disc pl-5 mt-4 space-y-2">
                 <li><strong>Compile-time Isolation:</strong> TypeScript’s authority ends the moment compilation succeeds. It statically analyzes logic for type violations, then systematically strips away all structural interfaces, type aliases, and generic constraints.</li>
                 <li><strong>Zero-Cost Abstraction (Type Erasure):</strong> The final deployment artifact is standardized JavaScript. TypeScript carries absolutely zero runtime performance penalty.</li>
               </ul>
             </div>
             <div>
               <Card className="bg-slate-50 border-blue-100 shadow-sm">
                  <CardHeader className="bg-white border-b border-blue-50 pb-4">
                    <CardTitle className="text-sm font-mono tracking-wide uppercase text-blue-800">Compilation Output</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Tabs defaultValue="ts" className="w-full">
                      <TabsList className="w-full justify-start rounded-none border-b border-black/5 bg-transparent p-0">
                        <TabsTrigger value="ts" className="rounded-none data-[state=active]:bg-white data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600">TypeScript (Dev)</TabsTrigger>
                        <TabsTrigger value="js" className="rounded-none data-[state=active]:bg-white data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-yellow-500">JavaScript (Runtime)</TabsTrigger>
                      </TabsList>
                      <TabsContent value="ts" className="m-0 p-4 font-mono text-sm bg-slate-950 text-blue-300">
                        <pre>{`interface User { name: string; }

function greet(u: User): void {
  console.log("Hi", u.name);
}`}</pre>
                      </TabsContent>
                      <TabsContent value="js" className="m-0 p-4 font-mono text-sm bg-slate-950 text-yellow-400">
                        <pre>{`// All interfaces and types are erased
function greet(u) {
  console.log("Hi", u.name);
}`}</pre>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
               </Card>
             </div>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 2: Type System Fundamentals */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-700 text-white font-bold text-sm shadow-md">2</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Type System Fundamentals</h2>
          </div>
          
          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed mb-8">
            <p>
              TypeScript validates primitive constraints (<code>string</code>, <code>number</code>, <code>boolean</code>), but derives its true power from complex structural compositions via Unions and Intersections. Engineering interviews heavily audit a candidate's mastery over how the compiler handles unknown inputs and impossible states.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="border-red-200 shadow-sm border-l-4">
              <CardHeader className="p-4 border-b border-black/5 bg-slate-50">
                <CardTitle className="text-md flex items-center justify-between">
                   <code>any</code> vs <code>unknown</code>
                   <Badge className="bg-red-500 hover:bg-red-600 border-none">Critical Trap</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 text-sm text-slate-600 space-y-3">
                <p><strong><code>any</code></strong> forcibly disables the TypeScript compiler pipeline for a given reference. It allows illegal property access and method invocations without compilation warnings, fundamentally re-introducing runtime crash liabilities.</p>
                <p><strong><code>unknown</code></strong> guarantees memory safety. It enforces an "unknown state" assumption, mathematically requiring developers to execute native runtime type guards before the compiler will authorize property access.</p>
                <pre className="bg-slate-950 text-slate-300 p-2 rounded mt-2">{`let data: unknown;
// data.toUpperCase(); // ERROR!
if (typeof data === "string") {
  data.toUpperCase(); // OK!
}`}</pre>
              </CardContent>
            </Card>

            <Card className="border-purple-200 shadow-sm border-l-4">
              <CardHeader className="p-4 border-b border-black/5 bg-slate-50">
                <CardTitle className="text-md">The <code>never</code> Type</CardTitle>
              </CardHeader>
              <CardContent className="p-4 text-sm text-slate-600 space-y-3">
                <p><code>never</code> represents an execution segment that mathematically <em>cannot</em> occur. It defines the return signature of functions that trigger an infinite loop or throw a halting exception.</p>
                <p><strong>Architectural Defense:</strong> It is standard practice to utilize <code>never</code> for Exhaustive Type Checking in switch statements. If a union type is completely exhausted through narrowing blocks, the default branch should exclusively accept a <code>never</code> assignment to intercept unhandled extensions at compile-time.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 3: Type Narrowing & CFA */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-700 text-white font-bold text-sm shadow-md">3</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Type Narrowing & Control Flow</h2>
          </div>
          
          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed mb-6">
             <p><strong>Control Flow Analysis (CFA)</strong> is the internal heuristic the TS compiler utilizes to evaluate conditional blocks (like `if` statements and `switch` cases), programmatically narrowing broad reference types into highly precise structural guarantees.</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-black/10">
              <AccordionTrigger className="text-lg font-bold hover:no-underline text-slate-800">Discriminated Unions</AccordionTrigger>
              <AccordionContent className="bg-slate-50 p-6 rounded-b-lg border-x border-b border-black/5 font-mono text-sm overflow-x-auto text-slate-700">
                <p className="mb-4 text-sm font-sans">The enterprise standard for managing heterogeneous data payloads. Discriminated unions require a shared literal scalar property (the "discriminator") accessible across all models.</p>
                <pre className="bg-slate-950 text-blue-300 p-4 rounded-lg">
{`interface Circle { kind: "circle"; radius: number; }
interface Square { kind: "square"; sideLength: number; }

type Shape = Circle | Square;

function getArea(shape: Shape) {
  // TS Compiler natively understands 'kind' is shared
  switch (shape.kind) {
    case "circle": 
      // Inside this block, TS knows shape is strictly a Circle
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
  }
}`}</pre>
              </AccordionContent>
            </AccordionItem>
             <AccordionItem value="item-2" className="border-black/10">
              <AccordionTrigger className="text-lg font-bold hover:no-underline text-slate-800">The <code>in</code> Operator & <code>instanceof</code></AccordionTrigger>
              <AccordionContent className="bg-slate-50 p-6 rounded-b-lg border-x border-b border-black/5 text-sm  text-slate-700">
                <ul className="list-disc pl-5 space-y-4">
                  <li><strong><code>typeof</code></strong>: Only effective for evaluating base primitives (string, number, boolean, symbol).</li>
                  <li><strong><code>instanceof</code></strong>: Validates if an object conforms to a specific Class prototype chain or constructor function. Critical for isolating Custom Error boundaries.</li>
                  <li><strong><code>in</code> operator</strong>: Mandatory for narrowing interface payloads lacking a shared discriminator field by validating the explicit presence of a specific property key.</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 4: Interfaces vs Types */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-700 text-white font-bold text-sm shadow-md">4</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Interfaces vs Types</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
             <div>
               <h3 className="text-xl font-bold mb-4 text-blue-800">Internal Design Philosophy</h3>
               <p className="text-sm text-slate-700 leading-relaxed mb-4">
                 They are extremely similar and generally interchangeable when describing object shapes. However, they are processed differently by the compiler.
               </p>
               <ul className="text-sm text-slate-700 space-y-3 list-disc pl-4">
                 <li><strong>Types (Aliases):</strong> Can define aliases for <em>any</em> structural permutation (Primitives, Tuples, complex Unions). Types evaluate instantaneously and globally.</li>
                 <li><strong>Interfaces:</strong> Strictly confined to modeling object shapes and class implementations. They possess <strong>Declaration Merging</strong> capabilities, meaning duplicate identifier declarations are inherently aggregated by the compiler.</li>
               </ul>
             </div>
             <div>
               <Card className="bg-slate-950 text-slate-300 border-none rounded-xl overflow-hidden shadow-xl">
                 <div className="p-4 border-b border-white/10 flex justify-between items-center">
                    <span className="font-mono text-xs font-bold text-slate-400">Declaration Merging</span>
                    <Badge className="bg-blue-600 hover:bg-blue-700 border-none">Interfaces Only</Badge>
                 </div>
                 <pre className="p-4 font-mono text-xs overflow-x-auto">
{`interface Window { title: string; }
interface Window { ts: boolean; }

// TS merges them under the hood:
const myWin: Window = {
  title: "Main",
  ts: true
};

// Types CANNOT do this.
type App = { name: string }
// ERROR: Duplicate identifier 'App'
type App = { size: number }`}</pre>
               </Card>
             </div>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 5: Functions */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-700 text-white font-bold text-sm shadow-md">5</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Functions & Overloads</h2>
          </div>
          
          <p className="text-slate-700 leading-relaxed mb-6">
            TypeScript enforces rigid parameter alignment. Function overloads represent a critical API scaling technique, permitting the definition of multiple strict public signatures that predictably resolve down into a single, aggressively loosened internal implementation block.
          </p>

          <Card className="bg-slate-50 border border-black/10 overflow-hidden shadow-sm">
             <CardHeader className="bg-slate-100/50 border-b border-black/5 pb-4">
               <CardTitle className="text-sm font-mono tracking-wide uppercase text-slate-800">Function Overloads Internals</CardTitle>
             </CardHeader>
             <CardContent className="p-0">
               <div className="grid grid-cols-1 md:grid-cols-2">
                 <div className="p-6 border-b md:border-b-0 md:border-r border-black/10 bg-slate-950">
                    <pre className="font-mono text-xs text-blue-300">
{`// 1. Overload Signatures (Public API)
function makeDate(t: number): Date;
function makeDate(m: number, d: number, y: number): Date;

// 2. Implementation Signature (Internal - Hidden from caller)
function makeDate(mOrT: number, d?: number, y?: number): Date {
  if (d !== undefined && y !== undefined) {
    return new Date(y, mOrT, d);
  } else {
    return new Date(mOrT);
  }
}

const d1 = makeDate(12345678); // OK
const d2 = makeDate(5, 5, 5); // OK
// const d3 = makeDate(1, 4); // ERROR! No 2-arg signature exists
`}</pre>
                 </div>
                 <div className="p-6 text-sm text-slate-600 space-y-4">
                   <p><strong>Compiler Logic:</strong> When an invocation occurs, the compiler strictly parses the <em>Overload Signatures</em> sequentially from top to bottom. The implementation signature is ignored entirely during the caller validation phase.</p>
                   <p><strong>The Implementation constraint:</strong> The internal implementation signature must be structurally loose enough (via optional flags `?` or `any`/`unknown`) to safely encapsulate every public overload declared above it.</p>
                 </div>
               </div>
             </CardContent>
          </Card>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 6: Generics Deep Dive */}
        <section>
           <div className="flex items-center gap-4 mb-6">
             <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-700 text-white font-bold text-sm shadow-md">6</span>
             <h2 className="text-3xl font-black text-slate-900 tracking-tight">Generics Deep Dive</h2>
           </div>
           
           <p className="text-slate-700 leading-relaxed mb-6">
             Generics inject abstract variables into type definitions. They are utilized to preserve structural safety continuously throughout data transformation layers without requiring hardcoded, repetitive interface logic.
           </p>

           <div className="bg-slate-950 p-6 rounded-xl border border-black/10 text-sm shadow-xl mb-6">
              <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-2">
                 <span className="text-white font-mono uppercase tracking-widest text-xs font-bold">Generic Constraints & keyof</span>
                 <Badge className="bg-blue-600 hover:bg-blue-600 text-white border-transparent">Advanced Concept</Badge>
              </div>
              <pre className="font-mono text-slate-300 overflow-x-auto text-xs">
{`// We want a function that securely plucks a property from an object.
// Type K MUST be one of the exact string keys generated from Type T.

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const student = { name: "Alice", age: 24, graduated: true };

// Types inferred automatically!
// T = { name: string, age: number, graduated: boolean }
// K = "name"
const val = getProperty(student, "name"); // Returns string

// COMPILER ERROR! "salary" is not a keyof the student object!
// getProperty(student, "salary"); `}</pre>
           </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 7: Advanced Types */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-700 text-white font-bold text-sm shadow-md">7</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Advanced Utility & Conditional Types</h2>
          </div>

          <p className="text-slate-700 leading-relaxed mb-6">
            Utility types are synthesized natively through <strong>Mapped Types</strong>. A Mapped Type programmatically iterates over an existing type's property keys to computationally construct a derivative structure.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <Card className="border-black/5 shadow-sm bg-slate-50">
              <CardHeader className="pb-2">
                 <CardTitle className="text-lg">Internal Build of <code>Partial&lt;T&gt;</code></CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-slate-950 text-blue-300 p-4 rounded-lg font-mono text-xs overflow-x-auto shadow-inner">
{`type MyPartial<T> = {
  [P in keyof T]?: T[P];
};

// Breakdown:
// 1. "keyof T" gets union of keys
// 2. "P in" loops over the union
// 3. "?" makes that looped key optional
// 4. "T[P]" assigns the original value type`}</pre>
              </CardContent>
            </Card>

            <Card className="border-black/5 shadow-sm bg-slate-50">
              <CardHeader className="pb-2">
                 <CardTitle className="text-lg">Conditional Types & <code>infer</code></CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                <p className="mb-4">Conditional types operate on the syntax <code>T extends U ? X : Y</code>. The compiler systematically evaluates if <code>T</code> structurally satisfies the constraints of <code>U</code>.</p>
                <p>The <code>infer</code> keyword is strictly utilized within conditional blocks to programmatically extract an embedded type from a complex signature (e.g., dynamically isolating the internal return type of a Promise or Function structure).</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="bg-black/5" />
        
        {/* SECTION 8 & 9 & 10 Combined: Compiler, Classes, and Confusions */}
        <section>
          <Accordion type="multiple" className="w-full">
            <AccordionItem value="classes" className="border-black/10">
              <AccordionTrigger className="text-lg font-bold hover:no-underline text-slate-800">Section 8: Classes & Visibility Modifiers</AccordionTrigger>
              <AccordionContent className="bg-slate-50 p-6 border-x border-b border-black/5 text-slate-700 text-sm">
                <p className="mb-4">TypeScript attempts to emulate classical OOP visibility by injecting strict access flags at <strong>compile-time</strong>. It is critical to recognize that runtime JavaScript entirely ignores TS `private` or `protected` markers.</p>
                <ul className="list-disc pl-5 space-y-2 mb-4">
                  <li><strong>public</strong> (default): Globally accessible reference.</li>
                  <li><strong>private</strong>: Access is strictly isolated within the declaring class boundaries. </li>
                  <li><strong>protected</strong>: Access is granted to the declaring class and inheriting subclasses.</li>
                </ul>
                <p>Because these are erased during compilation, external memory access to a `private` variable is still physically possible at runtime. To enforce genuine memory-layer privacy, engineering standards dictate utilizing ECMA `#` private fields.</p>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="modules" className="border-black/10">
              <AccordionTrigger className="text-lg font-bold hover:no-underline text-slate-800">Section 9: Modules & <code>tsconfig.json</code></AccordionTrigger>
              <AccordionContent className="bg-slate-50 p-6 border-x border-b border-black/5 text-slate-700 text-sm">
                 <ul className="list-disc pl-5 space-y-3">
                   <li><strong>strict: true</strong>: The absolute most vital flag. Enables `noImplicitAny`, `strictNullChecks`, etc., guaranteeing the compiler protects you against unsafe implicit fallback behavior.</li>
                   <li><strong>target</strong>: Specifies which ECMAScript version the TS compiler should spit out. Targeting `ES5` will transpile modern code (like arrow functions or async/await) down to lengthy backwards-compatible polyfilled strings.</li>
                   <li><strong>module</strong>: Determines what module system to compile to. (e.g. `CommonJS` converts `import/export` to `require()`, while `ESNext` preserves modern imports).</li>
                 </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="confusions" className="border-black/10">
              <AccordionTrigger className="text-lg font-bold hover:no-underline text-red-600 bg-red-50/50 px-4 rounded-t-lg">Section 10: Common Interview Confusions</AccordionTrigger>
              <AccordionContent className="bg-red-50/30 p-6 border-x border-b border-red-100 text-slate-800 px-4 text-sm">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold underline mb-1"><code>as</code> Assertions vs Static Runtime Casting</h4>
                    <p>Enforcing <code>data as string</code> does NOT cast or mutate the underlying memory value at runtime. It functions exclusively as a compiler override tag: "Silently trust this type." If the assumption is incorrect, the application will circumvent compilation guards and throw catastrophic undefined exceptions when encountering conflicting runtime operations.</p>
                  </div>
                  <div>
                    <h4 className="font-bold underline mb-1">Enums vs Constant String Unions</h4>
                    <p>Enums compile down into inefficient IIFE (Immediately Invoked Function Expression) objects within the deployment bundle. String Literal Unions (`"up" | "down"`) are completely erased, incurring zero byte-weight penalty while delivering mathematically identical IDE safety.</p>
                  </div>
                  <div>
                    <h4 className="font-bold underline mb-1">Ambient Declaration Files (.d.ts)</h4>
                    <p>When orchestrating external JS dependencies (like Lodash), TS lacks structural guarantees. `.d.ts` files function strictly as "Ambient Declarations"—virtual mapping layers that define foreign function shapes to the TS Compiler without executing or storing any operational logic.</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

      </div>
    </div>
  );
};

export default Typescript;
