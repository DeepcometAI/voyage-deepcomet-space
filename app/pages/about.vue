<template>
  <div class="pb-20">
    <!-- Enhanced Background -->
    <CometBackground :star-count="70" />
    
    <!-- Header Section -->
    <section class="py-24 relative overflow-hidden">
      <div class="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h1 class="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-gradient mb-6">
          <TextTypewriter text="Our Mission" />
        </h1>
        <p class="text-xl text-silver-300 max-w-2xl mx-auto">
          Voyage is a modern systems and application language, built directly on the CLR,
          named for the spirit of exploration behind Voyager 1 and 2.
        </p>
      </div>
    </section>

    <!-- Vision Section -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-6">
        <ScrollReveal direction="up">
          <div class="grid lg:grid-cols-2 gap-12 items-center">
            <div>
            <h2 class="font-display font-bold text-3xl text-silver-100 mb-6">The Vision</h2>
            <div class="space-y-4 text-silver-300 text-lg leading-relaxed">
              <p>
                The Voyage ecosystem takes its name and spirit from the Voyager 1 and 2 probes,
                and from the manned spacecraft of science fiction — vessels built to travel far,
                carry their crew safely, and keep working long after launch.
              </p>
              <p>
                We believe a language shouldn't ask you to bridge two runtimes to get real work
                done. <span class="text-comet-400 font-medium">Voyage</span> compiles directly
                against CLR assembly metadata, so Voyage and C# code interoperate by construction
                — one memory model, one GC, no foreign function interface.
              </p>
              <p>
                That single-runtime, no-FFI philosophy comes from hard-won lessons in Nova AI Lang.
                Voyage keeps Swift's clarity — <code class="text-silver-200">func</code>,
                <code class="text-silver-200">struct</code>, <code class="text-silver-200">enum</code>,
                <code class="text-silver-200">protocol</code>, <code class="text-silver-200">extension</code>
                — while building concurrency and safety in from the start.
              </p>
            </div>
            </div>
            
            <ScrollReveal direction="right" :delay="2">
              <AnimatedCard>
                <div class="aspect-square relative">
                  <!-- Orbital Visualization -->
                  <div class="absolute inset-0 flex items-center justify-center">
                    <div class="w-32 h-32 rounded-full bg-gradient-to-br from-comet-600/30 to-glow-cyan/30 flex items-center justify-center">
                      <div class="w-16 h-16 rounded-full bg-gradient-to-br from-comet-500 to-glow-cyan flex items-center justify-center">
                        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <!-- Orbital Rings -->
                  <div class="absolute inset-4 border border-comet-500/20 rounded-full animate-spin" style="animation-duration: 20s;"></div>
                  <div class="absolute inset-8 border border-glow-cyan/20 rounded-full animate-spin" style="animation-duration: 15s; animation-direction: reverse;"></div>
                  <div class="absolute inset-12 border border-glow-purple/20 rounded-full animate-spin" style="animation-duration: 10s;"></div>
                </div>
              </AnimatedCard>
            </ScrollReveal>
          </div>
        </ScrollReveal>
      </div>
    </section>

    <!-- Built on the CLR -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-6">
        <div class="glass-panel p-8 md:p-12 rounded-3xl">
          <div class="grid md:grid-cols-2 gap-12">
            <div>
              <h2 class="font-display font-bold text-3xl text-gradient mb-6">Built on the CLR</h2>
              <p class="text-silver-300 mb-6">
                Voyage isn't a language that transpiles or bridges to the CLR — it targets it
                directly. Structs are CLR value types; classes and actors are CLR reference types
                under a tracing GC. There's no separate Voyage runtime to keep in sync.
              </p>
              <ul class="space-y-3">
                <li class="flex items-center gap-3 text-silver-300">
                  <span class="w-6 h-6 rounded-full bg-comet-600/20 flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-comet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                  </span>
                  <span>Reentrant actors: lock-free Channel&lt;T&gt; mailboxes on the CLR ThreadPool</span>
                </li>
                <li class="flex items-center gap-3 text-silver-300">
                  <span class="w-6 h-6 rounded-full bg-comet-600/20 flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-comet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                  </span>
                  <span>atomic blocks: zero-runtime-cost concurrency safety, checked at compile time</span>
                </li>
                <li class="flex items-center gap-3 text-silver-300">
                  <span class="w-6 h-6 rounded-full bg-comet-600/20 flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-comet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                  </span>
                  <span>C# interop: no wrappers, no bindings — just shared assembly metadata</span>
                </li>
              </ul>
            </div>
            
            <div class="font-mono text-sm">
              <div class="bg-space-900/80 rounded-xl p-6 border border-silver-700/30">
                <div class="text-silver-500 mb-2">// Voyage Language Example</div>
                <pre class="text-silver-300 overflow-x-auto"><code><span class="text-glow-purple">protocol</span> <span class="text-glow-cyan">Instrument</span> {
  <span class="text-glow-purple">func</span> <span class="text-comet-400">read</span>() -> <span class="text-glow-amber">Double</span>
}

<span class="text-glow-purple">actor</span> <span class="text-glow-cyan">Probe</span>: <span class="text-glow-cyan">Instrument</span> {
  <span class="text-glow-purple">var</span> lastReading: <span class="text-glow-amber">Double</span> = <span class="text-glow-amber">0.0</span>

  <span class="text-glow-purple">func</span> <span class="text-comet-400">read</span>() -> <span class="text-glow-amber">Double</span> {
    <span class="text-glow-purple">atomic</span> {
      lastReading
    }
  }
}</code></pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-6">
        <h2 class="font-display font-bold text-3xl text-gradient text-center mb-12">Our Principles</h2>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ScrollReveal direction="up" :delay="1">
            <AnimatedCard>
            <div class="w-12 h-12 rounded-xl bg-comet-600/20 flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-comet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
              </svg>
            </div>
            <h3 class="font-display font-semibold text-lg text-silver-100 mb-2">Clarity</h3>
              <p class="text-silver-400 text-sm">Swift-inspired syntax that reads the way it runs, with implicit returns and clean interpolation.</p>
            </AnimatedCard>
          </ScrollReveal>

          <ScrollReveal direction="up" :delay="2">
            <AnimatedCard>
            <div class="w-12 h-12 rounded-xl bg-glow-purple/20 flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-glow-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
            </div>
            <h3 class="font-display font-semibold text-lg text-silver-100 mb-2">Safety</h3>
              <p class="text-silver-400 text-sm">Concurrency mistakes caught at compile time, not left to runtime crashes.</p>
            </AnimatedCard>
          </ScrollReveal>

          <ScrollReveal direction="up" :delay="3">
            <AnimatedCard>
            <div class="w-12 h-12 rounded-xl bg-glow-cyan/20 flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-glow-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h3 class="font-display font-semibold text-lg text-silver-100 mb-2">Performance</h3>
              <p class="text-silver-400 text-sm">Native CLR value and reference semantics, no bridging or marshalling overhead.</p>
            </AnimatedCard>
          </ScrollReveal>

          <ScrollReveal direction="up" :delay="4">
            <AnimatedCard>
            <div class="w-12 h-12 rounded-xl bg-glow-amber/20 flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-glow-amber" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
            </div>
            <h3 class="font-display font-semibold text-lg text-silver-100 mb-2">Openness</h3>
              <p class="text-silver-400 text-sm">Spec-first, ADR-driven design, developed openly on GitHub before code ships.</p>
            </AnimatedCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'About | Voyage'
})
</script>
