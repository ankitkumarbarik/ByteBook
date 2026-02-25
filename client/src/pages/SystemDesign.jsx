import React from "react";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Separator } from "../components/ui/separator";

const SystemDesign = () => {
  return (
    <div className="max-w-5xl mx-auto pt-8 pb-32 px-6 md:px-0 font-sans min-h-screen">
      
      {/* Header Section */}
      <div className="mb-16 border-b border-black/10 pb-12">
        <Badge variant="outline" className="mb-6 font-mono tracking-widest uppercase text-xs border-indigo-200 text-indigo-700 bg-indigo-50">
          Module 04 // Architectural Scale
        </Badge>
        <h1 className="text-5xl md:text-7xl font-[1000] tracking-tighter uppercase leading-[0.85] text-indigo-600 mb-6 drop-shadow-sm">
          System <br/>Design
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed font-medium">
          A definitive specification for distributed backend architectures. System design requires navigating massive physical constraints, mathematically defending trade-offs, and horizontally scaling out of hard computational bottlenecks.
        </p>
      </div>

      <div className="space-y-20">
        
        {/* SECTION 1: What is System Design */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm shadow-md">1</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">System Design Fundamentals</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
             <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-sm">
               <p>
                 System architecture validation evaluates the translation of ambiguous product requirements into a structured, distributed ecosystem engineered to survive millions of concurrent physical connections.
               </p>
               <ul className="list-disc pl-5 mt-4 space-y-2">
                 <li><strong>Functional Requirements:</strong> What the system <em>must do</em> (e.g., "Users can upload 50MB videos").</li>
                 <li><strong>Non-Functional Requirements:</strong> How the system <em>behaves</em> (e.g., "The API must respond in &lt;200ms", "The system must survive a datacenter fire").</li>
               </ul>
               <p className="mt-4 font-bold text-slate-900">The Core Pillars:</p>
               <ul className="list-disc pl-5 space-y-1">
                 <li><strong>Scalability:</strong> Handling increased load gracefully.</li>
                 <li><strong>Reliability:</strong> The probability a system won't fail (surviving hardware death).</li>
                 <li><strong>Availability:</strong> The % of time the system is operational (e.g., "Five Nines" = 99.999% uptime).</li>
               </ul>
             </div>
             
             <div>
               <Card className="bg-slate-950 text-slate-300 border-none rounded-xl overflow-hidden shadow-xl">
                 <div className="p-4 border-b border-white/10 flex justify-between items-center bg-slate-900">
                    <span className="font-mono text-sm font-bold text-indigo-400">The CAP Theorem</span>
                 </div>
                 <div className="p-5 text-sm space-y-4">
                   <p>In any distributed data store, you can only guarantee <strong>TWO</strong> of the following three guarantees simultaneously in the event of a network failure:</p>
                   <ul className="list-disc pl-5 opacity-90 text-slate-400 space-y-2">
                     <li><strong><span className="text-white font-bold">C</span>onsistency:</strong> Every read receives the most recent write (no stale data).</li>
                     <li><strong><span className="text-white font-bold">A</span>vailability:</strong> Every request receives a non-error response (system stays up).</li>
                     <li><strong><span className="text-white font-bold">P</span>artition Tolerance:</strong> The system operates despite arbitrary network packet drops between nodes.</li>
                   </ul>
                   <p className="text-xs text-indigo-300 font-mono mt-2 bg-indigo-900/30 p-2 rounded">Architectural Axiom: Since network partitions are statistically guaranteed over time, <strong>P is mandatory</strong>. Therefore, engineering trade-offs resolve strictly between CP vs AP.</p>
                 </div>
               </Card>
             </div>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 2: Design Thinking Framework */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm shadow-md">2</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">The Structural Design Framework</h2>
          </div>
          
          <Card className="border-black/5 shadow-sm bg-slate-50">
            <CardContent className="p-6">
               <ol className="list-decimal pl-5 space-y-4 text-sm text-slate-700">
                  <li><strong>Clarification Protocol:</strong> Aggressively narrow the scope. Define geographic distribution, read/write ratios, and payload structures.</li>
                  <li><strong>Capacity Estimation:</strong> Calculate DAU, Read/Write QPS, and 5-year storage projections. Mathematical proofs are required to justify subsequent database and cache provisioning.</li>
                  <li><strong>Contract Interfaces:</strong> Define the strict REST/GraphQL payload constraints (e.g., <code>POST /api/v1/ingest</code>).</li>
                  <li><strong>High-Level Topology:</strong> Map the routing. Client ➔ Load Balancer ➔ Gateway/Services ➔ Database. Delineate read vs write paths.</li>
                  <li><strong>Deep Dive & Mitigation:</strong> Isolate the physical bottlenecks within the topology. Introduce Sharding, Caching algorithms, and Async Message Queues to logically resolve them. Mathematically defend all trade-offs.</li>
               </ol>
            </CardContent>
          </Card>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 3 & 4: Client-Server & Load Balancing */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Context 3: Client Server */}
            <div>
               <div className="flex items-center gap-4 mb-6">
                 <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm shadow-md">3</span>
                 <h2 className="text-2xl font-black text-slate-900 tracking-tight">Client-Server & REST</h2>
               </div>
               <p className="text-sm text-slate-600 mb-4">REST relies strictly on <strong>Statelessness</strong>. The server must not store any client context between requests.</p>
               <ul className="space-y-4 text-sm text-slate-700 border-l-2 border-indigo-200 pl-4">
                 <li><strong>Stateful vs Stateless:</strong> If an API holds session state in RAM, load balancing breaks because subsequent requests might hit a different server. Stateless APIs rely on the client sending tokenized context (JWTs) on every request.</li>
                 <li><strong>JWT Auth:</strong> Cryptographically signed self-contained tokens. Pro: No DB lookup required to verify auth. Con: Cannot be forcefully invalidated before expiration without adding a Redis blacklist (which re-adds state).</li>
               </ul>
            </div>

            {/* Context 4: Load Balancing */}
            <div>
               <div className="flex items-center gap-4 mb-6">
                 <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm shadow-md">4</span>
                 <h2 className="text-2xl font-black text-slate-900 tracking-tight">Load Balancing</h2>
               </div>
               <p className="text-sm text-slate-600 mb-4">You cannot scale infinitely by adding RAM to a single server (Vertical Scaling). You must add more servers (Horizontal Scaling), requiring a Load Balancer (LB).</p>
               
               <Accordion type="single" collapsible className="w-full">
                 <AccordionItem value="lb" className="border-black/10">
                   <AccordionTrigger className="text-sm font-bold">Algorithms & Reverse Proxies</AccordionTrigger>
                   <AccordionContent className="text-xs text-slate-600 space-y-3">
                     <p><strong>Round Robin:</strong> Distributes requests sequentially. Good for identical hardware.</p>
                     <p><strong>Least Connections:</strong> Sends requests to the server with the fewest active connections. Good for long-lived socket connections.</p>
                     <p><strong>Reverse Proxy:</strong> An LB (like NGINX) also acts as a secure shield. It hides internal IPs, terminates SSL handshakes, and serves static files to protect the internal Node/Java applications from CPU overhead.</p>
                   </AccordionContent>
                 </AccordionItem>
               </Accordion>
            </div>

          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 5 & 6: Caching & Databases */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm shadow-md">5 & 6</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Data Layer: Databases & Caching</h2>
          </div>
          
          <Tabs defaultValue="db" className="w-full">
            <TabsList className="bg-slate-100 p-1 rounded-lg inline-flex mb-6">
              <TabsTrigger value="db" className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">SQL vs NoSQL</TabsTrigger>
              <TabsTrigger value="scale" className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">DB Scaling Strategies</TabsTrigger>
              <TabsTrigger value="cache" className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm">Caching Topologies</TabsTrigger>
            </TabsList>
            
            <TabsContent value="db">
              <div className="bg-slate-50 border border-black/10 rounded-xl p-6 text-sm text-slate-700">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                     <h4 className="font-bold text-indigo-700 mb-2">Relational (SQL)</h4>
                     <p className="mb-2">Strict schemas, heavy normalization, relies entirely on ACID compliance. Excellent for financial grids or strict reporting.</p>
                     <p><strong>Drawback:</strong> Very difficult to horizontally scale writes across multiple machines because JOINs across network partitions are mathematically horrific.</p>
                   </div>
                   <div>
                     <h4 className="font-bold text-emerald-700 mb-2">Document / Key-Value (NoSQL)</h4>
                     <p className="mb-2">Denormalized schema-less JSON. Relies on BASE (Eventual Consistency). Excellent for social feeds, chat logs, and rapid scaling.</p>
                     <p><strong>Advantage:</strong> Built natively to horizontally shard across hundreds of commodity servers via Consistent Hashing.</p>
                   </div>
                 </div>
              </div>
            </TabsContent>

            <TabsContent value="scale">
              <div className="bg-slate-50 border border-black/10 rounded-xl p-6 text-sm text-slate-700 space-y-4">
                 <p><strong>Master-Slave Replication:</strong> One Master node accepts ALL write traffic and asynchronously streams logs to multiple Read Replicas. If a read hits a replica before the log arrives, you experience <em>Replication Lag</em> (Stale Data).</p>
                 <p><strong>Database Sharding:</strong> When the dataset is too big for one hard drive, you mathematically split rows across multiple DB servers. E.g., <code>User ID % 4</code> dictates which server holds the user. Changing the number of servers later requires a full DB remap (Unless you use <em>Consistent Hashing</em> to map the ring).</p>
              </div>
            </TabsContent>

            <TabsContent value="cache">
              <div className="bg-slate-50 border border-black/10 rounded-xl p-6 text-sm text-slate-700">
                 <p className="mb-4">RAM is incredibly fast (ns) but volatile. Databases writing to disk are slow (ms). We use Redis or Memcached to offload read-heavy QPS from the primary DB.</p>
                 <ul className="list-disc pl-5 space-y-2">
                   <li><strong>Cache-Aside:</strong> Application checks Redis. A <em>Cache Miss</em> forces a DB read, then writes to Redis, then returns to client.</li>
                   <li><strong>Write-Through:</strong> Application writes to Redis AND the DB simultaneously. Slower writes, but ultra-consistent reads.</li>
                   <li><strong>The Problem:</strong> Cache Invalidation is the hardest problem in computer science. Stale data ruins user experience. TTL (Time To Live) fallbacks are mandatory.</li>
                 </ul>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 7, 8, & 9: Async Architecture */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm shadow-md">7, 8, 9</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Async Queues, Microservices & Rate Limits</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="border-black/5 shadow-sm bg-slate-50">
              <CardHeader className="pb-2">
                 <CardTitle className="text-lg">Message Queues</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                <p><strong>Why:</strong> You cannot block an HTTP thread for 30 seconds processing a video. Fast acknowledgement is mandatory.</p>
                <p className="mt-2"><strong>How:</strong> API responds "202 Accepted" immediately and pushes a job object into Kafka or RabbitMQ. Background worker nodes independently pull from the queue, process the video, and update the DB/trigger a WebSocket event upon completion.</p>
              </CardContent>
            </Card>

            <Card className="border-black/5 shadow-sm bg-slate-50">
              <CardHeader className="pb-2">
                 <CardTitle className="text-lg">Microservices Trade-offs</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                <p><strong>The Good:</strong> Independent deployments, fault isolation (billing crashes, chat stays up), and polyglot stacks.</p>
                <p className="mt-2 text-red-700 font-medium"><strong>The Bad:</strong> Network latency between services, massive DevOps overhead, Distributed Logging nightmares, and the catastrophic difficulty of Distributed Transactions (Saga pattern required).</p>
              </CardContent>
            </Card>

            <Card className="border-black/5 shadow-sm bg-slate-50">
              <CardHeader className="pb-2">
                 <CardTitle className="text-lg">Rate Limiting</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                <p>Without it, a single malicious user or sloppy client retry-loop will DDoS your database.</p>
                <p className="mt-2"><strong>Token Bucket Algorithm:</strong> Typically enforced at the API Gateway using Redis. User gets 100 API tokens. Every request drops a token. A cron job refills the bucket every minute. If bucket is empty, return <code>429 Too Many Requests</code>.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="bg-black/5" />

        {/* SECTION 10: Designing Real Systems */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm shadow-md">10</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Designing Real Systems (Architectural Case Studies)</h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="url" className="border-black/10">
              <AccordionTrigger className="text-lg font-bold hover:no-underline text-slate-800">Design a URL Shortener (TinyURL)</AccordionTrigger>
              <AccordionContent className="bg-slate-50 p-6 rounded-b-lg border-x border-b border-black/5 text-slate-700 text-sm">
                <div className="space-y-4">
                  <p><strong>Nature:</strong> Extremely read-heavy. 100:1 read-to-write ratio.</p>
                  <div>
                    <h4 className="font-bold text-indigo-700">Core Strategy (Base62 Encoding):</h4>
                    <p>Instead of generating random hashes and risking collisions, use a global DB auto-incrementing ID. Convert that base-10 numerical ID into Base62 `[a-z, A-Z, 0-9]`. E.g., ID 125 ➔ `cb`. Store the mapping in a NoSQL DB.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-indigo-700">Scaling the Reads:</h4>
                    <p>Put a massive Redis cluster in front of the DB mapping short URLs to Long URLs. Since old URLs are rarely accessed but viral ones are spammed, an LRU (Least Recently Used) cache eviction policy fits perfectly.</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="chat" className="border-black/10">
              <AccordionTrigger className="text-lg font-bold hover:no-underline text-slate-800">Design a Chat Application (WhatsApp/Discord)</AccordionTrigger>
              <AccordionContent className="bg-slate-50 p-6 rounded-b-lg border-x border-b border-black/5 text-slate-700 text-sm">
                <div className="space-y-4">
                  <p><strong>Nature:</strong> Massive persistent connection requirements. Bi-directional data flow.</p>
                  <div>
                    <h4 className="font-bold text-indigo-700">Core Strategy (WebSockets):</h4>
                    <p>Client establishes a persistent WebSocket connection to a stateful Chat Server. Heartbeats (ping/pong) maintain the connection to prevent TCP timeouts.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-indigo-700">Scaling the Fleet (Pub/Sub):</h4>
                    <p>User A is connected to Chat Server #1. User B is connected to Chat Server #50. When User A messages B, Server #1 pushes the payload to a Pub/Sub layer (Redis PubSub or Kafka). Server #50 is subscribed to User B's channel, receives the event, and pushes the socket frame down to User B.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-indigo-700">Database Choice:</h4>
                    <p>Cassandra or DynamoDB. You need a NoSQL wide-column store optimized for insanely fast temporal sequential writes and massive pagination queries ("get last 50 messages").</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="feed" className="border-black/10">
              <AccordionTrigger className="text-lg font-bold hover:no-underline text-slate-800">Design a News Feed (Twitter/Instagram)</AccordionTrigger>
              <AccordionContent className="bg-slate-50 p-6 rounded-b-lg border-x border-b border-black/5 text-slate-700 text-sm">
                <div className="space-y-4">
                  <p><strong>Nature:</strong> Read-heavy, insanely high fan-out logic.</p>
                  <div>
                    <h4 className="font-bold text-indigo-700">Core Architecture (Fan-out on Write):</h4>
                    <p>It takes too long to execute DB JOINs across millions of "followers" tables during a read request. Instead, compute feeds <em>asynchronously at write time</em>.</p>
                    <p>When User A posts a photo, a background worker rips through User A's follower list and pushes the Post ID directly into an isolated "Feed List" stored in Redis for every single follower. When a user logs in, the API instantly pulls their pre-computed list directly from RAM.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-700">The Celebrity Bottleneck:</h4>
                    <p>If Justin Bieber posts a photo, pushing the ID to 150 Million Redis lists will crash the worker queue. Solution: Hybrid Fan-out. Pre-compute feeds for normal users, but for absolute megastars, force the app to pull their posts via a live DB/Cache query at view time and merge it dynamically into the pre-computed feed.</p>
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

export default SystemDesign;
