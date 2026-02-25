import React from "react";
import { motion } from "framer-motion";
import { Terminal, Code2, Cpu, BrainCircuit, Activity, BookOpen, Layers, Route } from "lucide-react";
import { FlipWords } from "../components/ui/flip-words";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "../components/ui/card";
import { SparklesCore } from "../components/ui/sparkles";
import { Separator } from "../components/ui/separator";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const words = ["Architecture", "Internals", "Patterns", "Systems"];

  return (
    <div className="w-full relative font-sans min-h-full flex flex-col items-center pb-32">
      
      {/* Absolute "Wow" Sparkles Hero Background */}
      <div className="w-full bg-slate-950 rounded-b-3xl md:rounded-3xl overflow-hidden relative flex flex-col items-center justify-center min-h-[60vh] md:min-h-[70vh] shadow-2xl md:mt-4 max-w-full md:max-w-[96%]">
        <div className="absolute inset-0 w-full h-full">
          <SparklesCore
            id="tsparticlesfullpage"
            background="transparent"
            minSize={0.6}
            maxSize={1.4}
            particleDensity={100}
            className="w-full h-full"
            particleColor="#4F46E5" // Indigo sparkles
          />
        </div>
        
        {/* Hero Content positioned over Sparkles */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-12 w-full max-w-5xl">
          <Badge variant="outline" className="mb-6 md:mb-8 font-mono tracking-widest uppercase text-[10px] md:text-xs border-indigo-500/30 bg-indigo-500/10 text-indigo-400 backdrop-blur-md px-4 py-1.5 flex items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 md:mr-3 animate-pulse" />
            Daemon_Docs // Knowledge Architecture [v3.0.0]
          </Badge>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-[1000] tracking-tighter uppercase leading-[0.9] text-white/90 mb-6 drop-shadow-lg">
            Engineering <br />
            <FlipWords words={words} className="text-indigo-400" />
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-slate-400/90 max-w-2xl leading-relaxed font-medium mb-10 md:mb-12">
            An internal engineering knowledge base. Built to codify deeply technical architectural patterns, engine-level language specifications, and distributed system trade-offs for senior development contexts.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-8 mt-16 space-y-24 w-full">

        {/* SECTION 1: Introduction */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <div className="flex-1">
              <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-200 border-none mb-4 uppercase tracking-widest text-xs">Section 1</Badge>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-4">The Philosophy</h2>
              <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-sm md:text-base">
                <p>
                  This documentation serves as a formalized technical specification. It is structured to systematically deconstruct black-box abstractions, enforcing a rigorous understanding of the underlying computational mechanics that govern modern software systems.
                </p>
                <p>
                  <strong>Intended Use: Senior Engineering Review & Staff-Level Interview Preparation.</strong><br/>
                  The core philosophy is immutable: <em>Understand the engine internals, and you control the output.</em> We actively disregard syntax tutorials in favor of mapping memory allocation phases, detailing compile-time type erasure limitations, and mathematically validating distributed scaling bottlenecks.
                </p>
              </div>
            </div>
            <div className="flex-1">
               <Card className="bg-slate-950 text-slate-300 border-none shadow-xl transform rotate-1 hover:rotate-0 transition-transform duration-300">
                 <CardContent className="p-8">
                   <BrainCircuit className="text-indigo-400 mb-6" size={40} />
                   <h3 className="text-xl font-bold text-white mb-2">Design Principles</h3>
                   <ul className="text-sm text-slate-400 leading-relaxed space-y-2 list-disc list-inside">
                     <li><strong>Clarity</strong> over rote memorization.</li>
                     <li><strong>Internals</strong> over blind abstraction.</li>
                     <li><strong>Trade-offs</strong> over assumed "best practices".</li>
                     <li><strong>System-wide perspective</strong> over isolated tutorials.</li>
                   </ul>
                 </CardContent>
               </Card>
            </div>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 2: Learning Approach */}
        <section>
          <div className="text-center mb-12">
             <Badge className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-indigo-200 mb-4 uppercase tracking-widest text-xs">Section 2</Badge>
             <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Structured Knowledge Hierarchy</h2>
             <p className="text-slate-500 mt-4 max-w-2xl mx-auto">Technical challenges are first identified by the physical constraints that necessitate their code, not the code itself.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
             <Card className="border-black/5 shadow-sm bg-slate-50">
               <CardContent className="p-6">
                 <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center mb-4 text-red-600 font-bold">1</div>
                 <h4 className="font-bold text-slate-900 mb-2 whitespace-nowrap">Concept First</h4>
                 <p className="text-sm text-slate-600">Establish the mathematical or architectural intuition before writing a single bracket of code.</p>
               </CardContent>
             </Card>
             <Card className="border-black/5 shadow-sm bg-slate-50">
               <CardContent className="p-6">
                 <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center mb-4 text-orange-600 font-bold">2</div>
                 <h4 className="font-bold text-slate-900 mb-2 whitespace-nowrap">Internal Mechanics</h4>
                 <p className="text-sm text-slate-600">Map the Call Stack, analyze Memory Phases, and trace the Compiler behavior natively.</p>
               </CardContent>
             </Card>
             <Card className="border-black/5 shadow-sm bg-slate-50">
               <CardContent className="p-6">
                 <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-4 text-blue-600 font-bold">3</div>
                 <h4 className="font-bold text-slate-900 mb-2 whitespace-nowrap">Pattern Recognition</h4>
                 <p className="text-sm text-slate-600">Strip away the specific problem context to identify the core algorithmic or scaling pattern within.</p>
               </CardContent>
             </Card>
             <Card className="border-black/5 shadow-sm bg-slate-50">
               <CardContent className="p-6">
                 <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center mb-4 text-emerald-600 font-bold">4</div>
                 <h4 className="font-bold text-slate-900 mb-2 whitespace-nowrap">4. Mitigation Strategies</h4>
                 <p className="text-sm text-slate-600">Establish fault-tolerant defenses against critical edge cases and concurrent race conditions.</p>
               </CardContent>
             </Card>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 3: Sections Included */}
        <section>
          <div className="mb-12">
             <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200 mb-4 uppercase tracking-widest text-xs">Section 3</Badge>
             <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Protocol Modules</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-black/5 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                <div className="p-3 rounded-lg bg-yellow-100 text-yellow-700"><Code2 size={24} /></div>
                <div>
                  <CardTitle className="text-xl">JavaScript Execution Model</CardTitle>
                  <CardDescription className="mt-2 text-sm leading-relaxed">Engine-level memory mechanics. Analyzing V8 Execution Context creation, lexical environment bindings, closure memory retention, and precise mappings of the asynchronous task/microtask queues.</CardDescription>
                </div>
              </CardHeader>
            </Card>

             <Card className="border-black/5 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                <div className="p-3 rounded-lg bg-blue-100 text-blue-700"><Terminal size={24} /></div>
                <div>
                  <CardTitle className="text-xl">TypeScript Type Infrastructure</CardTitle>
                  <CardDescription className="mt-2 text-sm leading-relaxed">Strict analysis of compile-time vs runtime boundaries. Exploring structural typing matrices, type erasure mechanics, conditional control flow narrowing, and the algorithmic logic behind complex generic utility types.</CardDescription>
                </div>
              </CardHeader>
            </Card>

            <Card className="border-black/5 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                <div className="p-3 rounded-lg bg-emerald-100 text-emerald-700"><Activity size={24} /></div>
                <div>
                  <CardTitle className="text-xl">Algorithmic Architecture (DSA)</CardTitle>
                  <CardDescription className="mt-2 text-sm leading-relaxed">Advanced pattern recognition and optimization. Replacing high-complexity O(N²) iterations with amortized O(1) space-time architectures utilizing pointers, hash mapping, and dynamic programming tabulation.</CardDescription>
                </div>
              </CardHeader>
            </Card>

            <Card className="border-black/5 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                <div className="p-3 rounded-lg bg-indigo-100 text-indigo-700"><Cpu size={24} /></div>
                <div>
                  <CardTitle className="text-xl">Distributed System Design</CardTitle>
                  <CardDescription className="mt-2 text-sm leading-relaxed">Scalability heuristics. Defending strict architectural trade-offs between ACID compliance and BASE eventual consistency. Navigating network partitions within the CAP theorem, evaluating caching topologies, and enforcing highly available state.</CardDescription>
                </div>
              </CardHeader>
            </Card>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 4: How to Use */}
        <section className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-black/5">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="flex-1">
               <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-6">Execution Hierarchy</h2>
               <p className="text-slate-600 mb-6 leading-relaxed">To ensure robust system comprehension, knowledge acquisition must follow a strict dependency graph. Core language asynchronous limitations must be understood before attempting to scale multi-node distributed environments.</p>
               
               <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                     <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                        <Code2 size={16} />
                     </div>
                     <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between mb-1">
                           <div className="font-bold text-sm text-slate-900 uppercase">Stage 01</div>
                        </div>
                        <div className="text-slate-500 text-xs">Conquer JS / TS Mechanics.</div>
                     </div>
                  </div>
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                     <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                        <Activity size={16} />
                     </div>
                     <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between mb-1">
                           <div className="font-bold text-sm text-slate-900 uppercase">Stage 02</div>
                        </div>
                        <div className="text-slate-500 text-xs">Analyze Algorithms (DSA).</div>
                     </div>
                  </div>
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                     <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                        <Cpu size={16} />
                     </div>
                     <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between mb-1">
                           <div className="font-bold text-sm text-slate-900 uppercase">Stage 03</div>
                        </div>
                        <div className="text-slate-500 text-xs">Architect Distributed Systems.</div>
                     </div>
                  </div>
               </div>

            </div>
            <div className="flex-1 flex flex-col justify-center">
               <Card className="bg-slate-900 text-slate-300 border-none shadow-xl">
                 <CardContent className="p-8">
                   <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><BookOpen size={20} className="text-blue-400" /> Method of Engagement</h3>
                   <ul className="space-y-4 text-sm text-slate-400">
                     <li><strong className="text-slate-200 block">1. Isolate the Constraint</strong> Review the underlying architectural limitation before examining the code. Implementations are meaningless without an understanding of the bottleneck they resolve.</li>
                     <li><strong className="text-slate-200 block">2. Internal Simulation</strong> Mentally trace physical memory allocation phases, threading constraints, and database replication lag against assumed requirements.</li>
                     <li><strong className="text-slate-200 block">3. Defend Trade-Offs</strong> Validate performance tax. If RAM caching is prioritized, explicitly acknowledge the volatility risks. The value lies in the engineering cost-benefit analysis.</li>
                   </ul>
                 </CardContent>
               </Card>
            </div>
          </div>
        </section>

        {/* SECTION 5: Mindset */}
        <section className="text-center md:px-12">
          <div className="inline-block mb-6 p-4 rounded-full bg-slate-100 text-slate-800">
             <Route size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase mb-6 drop-shadow-sm">Think Like An Engineer</h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Developers write syntax to satisfy an immediate compilation requirement. Engineers design resilient systems mathematically, demanding strict rationale for every byte of memory allocated or millisecond delayed. 
          </p>
          <div className="text-3xl md:text-5xl font-black text-indigo-600 uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-emerald-500 drop-shadow-lg mb-8">
            Justify The Architecture.
          </div>
          <Button size="lg" className="bg-slate-950 text-white font-bold tracking-widest uppercase hover:bg-slate-800 py-6 px-10 shadow-xl" onClick={() => navigate('/javascript')}>
             Begin Protocol execution 
          </Button>
        </section>

      </div>
    </div>
  );
};

export default Home;
