<template>
  <div>
    <!-- Enhanced Background -->
    <CometBackground :star-count="100" />
    <FloatingOrbs :count="6" />
    
    <!-- Hero Section -->
    <section class="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <!-- Hero-Specific Comet Trail -->
      <svg class="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
        <defs>
          <linearGradient id="cometTrailHero" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0080ff" stop-opacity="0"/>
            <stop offset="50%" stop-color="#0080ff" stop-opacity="0.3"/>
            <stop offset="100%" stop-color="#00f5ff" stop-opacity="0.8"/>
          </linearGradient>
        </defs>
        <path 
          d="M -100 200 Q 400 100 800 300 T 1600 200" 
          stroke="url(#cometTrailHero)" 
          stroke-width="2" 
          fill="none"
          class="animate-pulse-slow"
        />
      </svg>

      <!-- Hero Content -->
      <div class="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-2 glass-panel rounded-full mb-8">
          <span class="w-2 h-2 rounded-full bg-comet-500 animate-pulse"></span>
          <span class="text-sm text-silver-300">One Runtime. No FFI.</span>
        </div>

        <!-- Main Title with Typewriter Effect -->
        <h1 class="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-gradient mb-6 leading-tight cursor-default">
          <TextTypewriter text="Voyage" />
        </h1>
        
        <p class="text-xl md:text-2xl text-silver-300 font-light mb-4">
          Charting New Frontiers in Language Design
        </p>
        
        <p class="text-silver-400 max-w-2xl mx-auto mb-12 text-lg">
          A modern systems and application language built directly on the CLR. Swift-inspired
          syntax, reentrant actors, and compile-time safe concurrency — with C# interop by construction.
        </p>

        <!-- Quick Links to Subdomains -->
        <div class="flex flex-wrap justify-center gap-4 mb-12">
          <a href="https://deepcomet.space" class="glass-panel px-6 py-3 rounded-xl hover:border-comet-500/50 transition-all duration-300 group">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg bg-comet-600/20 flex items-center justify-center">
                <svg class="w-5 h-5 text-comet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
              </div>
              <div class="text-left">
                <p class="text-sm font-medium text-silver-200 group-hover:text-white">deepcomet.space</p>
                <p class="text-xs text-silver-500">Deepcomet Home</p>
              </div>
            </div>
          </a>

          <a href="https://ai.deepcomet.space" class="glass-panel px-6 py-3 rounded-xl hover:border-comet-500/50 transition-all duration-300 group">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg bg-glow-cyan/20 flex items-center justify-center">
                <svg class="w-5 h-5 text-glow-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <div class="text-left">
                <p class="text-sm font-medium text-silver-200 group-hover:text-white">ai.deepcomet.space</p>
                <p class="text-xs text-silver-500">AI Platform</p>
              </div>
            </div>
          </a>
          
          <a href="https://science.deepcomet.space" class="glass-panel px-6 py-3 rounded-xl hover:border-comet-500/50 transition-all duration-300 group">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg bg-glow-purple/20 flex items-center justify-center">
                <svg class="w-5 h-5 text-glow-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>
              </div>
              <div class="text-left">
                <p class="text-sm font-medium text-silver-200 group-hover:text-white">science.deepcomet.space</p>
                <p class="text-xs text-silver-500">Research</p>
              </div>
            </div>
          </a>
        </div>

        <!-- CTA Buttons -->
        <div class="flex flex-wrap justify-center gap-4">
          <AnimatedButton to="/projects" variant="primary" arrow>
            Explore the Language
          </AnimatedButton>
          <AnimatedButton to="/about" variant="outline">
            Learn More
          </AnimatedButton>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg class="w-6 h-6 text-silver-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
        </svg>
      </div>
    </section>

    <!-- Built on the CLR Section -->
    <section class="py-24 relative">
      <div class="max-w-7xl mx-auto px-6">
        <ScrollReveal direction="up" class="text-center mb-16">
          <h2 class="font-display font-bold text-3xl md:text-4xl text-gradient mb-4">Built on the CLR</h2>
          <p class="text-silver-400 max-w-2xl mx-auto">
            Voyage doesn't reinvent the runtime — it embraces it. Swift-inspired syntax compiles
            directly against CLR assembly metadata, giving you reentrant actors, safe concurrency,
            and bidirectional C# interop by construction.
          </p>
        </ScrollReveal>

        <div class="grid md:grid-cols-3 gap-8 mb-16">
          <ScrollReveal direction="up" :delay="1">
            <AnimatedCard>
              <div class="w-14 h-14 rounded-xl bg-comet-600/20 flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-comet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
              </div>
              <h3 class="font-display font-semibold text-xl text-silver-100 mb-3">Reentrant Actors</h3>
              <p class="text-silver-400">
                Fully reentrant actors backed by lock-free Channel&lt;T&gt; mailbox loops running on
                the CLR ThreadPool — no hand-rolled schedulers required.
              </p>
            </AnimatedCard>
          </ScrollReveal>

          <ScrollReveal direction="up" :delay="2">
            <AnimatedCard>
              <div class="w-14 h-14 rounded-xl bg-glow-purple/20 flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-glow-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <h3 class="font-display font-semibold text-xl text-silver-100 mb-3">Compile-Time Safe Concurrency</h3>
              <p class="text-silver-400">
                <code class="text-silver-300">atomic{'{}'}</code> blocks enforce zero-runtime-cost safety
                rules at compile time, with transitive-await detection across the whole compilation unit.
              </p>
            </AnimatedCard>
          </ScrollReveal>

          <ScrollReveal direction="up" :delay="3">
            <AnimatedCard>
              <div class="w-14 h-14 rounded-xl bg-glow-cyan/20 flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-glow-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h3 class="font-display font-semibold text-xl text-silver-100 mb-3">Native C# Interop</h3>
              <p class="text-silver-400">
                Modules resolve directly against CLR assembly metadata, so Voyage and C# code call
                each other without wrappers, bindings, or a foreign function interface.
              </p>
            </AnimatedCard>
          </ScrollReveal>
        </div>

        <!-- Code Example -->
        <ScrollReveal direction="up" :delay="4">
          <AnimatedCard class="overflow-hidden">
            <div class="bg-space-900/90 rounded-lg p-6 font-mono text-sm">
              <div class="flex items-center gap-2 mb-4">
                <div class="w-3 h-3 rounded-full bg-red-500"></div>
                <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div class="w-3 h-3 rounded-full bg-green-500"></div>
                <span class="text-silver-500 ml-2">voyage</span>
              </div>
              <pre class="text-silver-300 overflow-x-auto whitespace-pre font-mono text-sm leading-relaxed">actor TelemetryHub {
  var readings: [Double] = []

  func record(_ value: Double) {
    readings.append(value)
  }

  func average() -> Double {
    atomic {
      readings.reduce(0, +) / Double(readings.count)
    }
  }
}

struct Probe {
  let name: String
  \(name) is reporting in
}</pre>
            </div>
          </AnimatedCard>
        </ScrollReveal>
      </div>
    </section>

    <!-- Single Runtime, No FFI Section -->
    <section class="py-24 relative">
      <div class="max-w-7xl mx-auto px-6">
        <ScrollReveal direction="up" class="text-center mb-16">
          <h2 class="font-display font-bold text-3xl md:text-4xl text-gradient mb-4">Single Runtime, No FFI</h2>
          <p class="text-silver-400 max-w-2xl mx-auto">
            Voyage is designed spec-first, taking lessons learned from Nova AI Lang: one runtime,
            one memory model, no bridging layer between languages.
          </p>
        </ScrollReveal>

        <div class="grid md:grid-cols-3 gap-8">
          <ScrollReveal direction="up" :delay="1">
            <AnimatedCard>
              <div class="w-14 h-14 rounded-xl bg-comet-600/20 flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-comet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                </svg>
              </div>
              <h3 class="font-display font-semibold text-xl text-silver-100 mb-3">Value & Reference Semantics</h3>
              <p class="text-silver-400">
                <code class="text-silver-300">struct</code> maps to a CLR value type;
                <code class="text-silver-300">class</code> and <code class="text-silver-300">actor</code>
                map to CLR reference types under a tracing GC, not ARC.
              </p>
            </AnimatedCard>
          </ScrollReveal>

          <ScrollReveal direction="up" :delay="2">
            <AnimatedCard>
              <div class="w-14 h-14 rounded-xl bg-glow-purple/20 flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-glow-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                </svg>
              </div>
              <h3 class="font-display font-semibold text-xl text-silver-100 mb-3">Typed & Untyped Throws</h3>
              <p class="text-silver-400">
                Choose precise, typed error propagation where it helps, or fall back to untyped
                throws for flexibility — both are first-class in the type system.
              </p>
            </AnimatedCard>
          </ScrollReveal>

          <ScrollReveal direction="up" :delay="3">
            <AnimatedCard>
              <div class="w-14 h-14 rounded-xl bg-glow-cyan/20 flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-glow-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
              </div>
              <h3 class="font-display font-semibold text-xl text-silver-100 mb-3">Spec-First Development</h3>
              <p class="text-silver-400">
                Every design decision is recorded as an ADR before a line of compiler code is
                written — ten ADRs, a full grammar, type system, and memory model, up front.
              </p>
            </AnimatedCard>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 relative">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal direction="scale">
          <AnimatedCard>
            <h2 class="font-display font-bold text-3xl md:text-4xl text-gradient mb-4">
              Ready to chart the course?
            </h2>
            <p class="text-silver-400 mb-8 max-w-xl mx-auto">
              Follow the spec, track the parser's progress, and see where Voyage is headed next.
            </p>
            <div class="flex flex-wrap justify-center gap-4">
              <AnimatedButton to="/roadmap" variant="primary" arrow>
                View Roadmap
              </AnimatedButton>
              <AnimatedButton to="https://github.com/voyage-org/voyage-lang" variant="outline">
                View on GitHub
              </AnimatedButton>
            </div>
          </AnimatedCard>
        </ScrollReveal>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Voyage — Charting New Frontiers in Language Design'
})
</script>
