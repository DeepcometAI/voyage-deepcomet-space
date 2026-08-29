<template>
  <div class="pb-20">
    <!-- Enhanced Background -->
    <CometBackground :star-count="60" />
    
    <!-- Header -->
    <section class="py-24 relative overflow-hidden">
      <div class="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <NuxtLink to="/docs" class="inline-flex items-center gap-2 text-silver-400 hover:text-comet-400 mb-6 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          Back to Docs
        </NuxtLink>
        <h1 class="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-gradient mb-6">
          <TextTypewriter text="Introduction to Voyage" />
        </h1>
        <p class="text-xl text-silver-300 max-w-2xl mx-auto">
          A systems and application language built directly on the CLR.
        </p>
      </div>
    </section>

    <!-- Content -->
    <section class="py-16">
      <div class="max-w-4xl mx-auto px-6">
        <ScrollReveal direction="up">
          <AnimatedCard>
            <h2 class="font-display font-bold text-3xl text-gradient mb-6">The Genesis of Voyage</h2>
            <p class="text-silver-400 mb-6">
              Voyage takes its name from the Voyager 1 and 2 probes, and from the manned
              spacecraft of science fiction — built to travel far and keep working. The
              project, developed under voyage-org, starts from a single thesis: a language
              that targets the CLR directly, with no bridging layer, keeps interop simple and
              performance predictable.
            </p>

            <h3 class="font-display font-semibold text-2xl text-silver-100 mb-4">Swift-Inspired Syntax</h3>
            <p class="text-silver-400 mb-6">
              Voyage keeps the parts of Swift's syntax that read clearly: <code class="text-silver-200">func</code>,
              <code class="text-silver-200">struct</code>, <code class="text-silver-200">enum</code>,
              <code class="text-silver-200">protocol</code>, <code class="text-silver-200">extension</code>,
              and <code class="text-silver-200">\(...)</code> string interpolation. Single-expression
              function bodies get an implicit return.
            </p>
            <div class="bg-space-900/90 rounded-lg p-6 font-mono text-sm mb-6">
              <div class="flex items-center gap-2 mb-4">
                <div class="w-3 h-3 rounded-full bg-red-500"></div>
                <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div class="w-3 h-3 rounded-full bg-green-500"></div>
                <span class="text-silver-500 ml-2">voyage</span>
              </div>
              <pre class="text-silver-300 overflow-x-auto whitespace-pre font-mono text-sm leading-relaxed">struct Coordinate {
  let x: Double
  let y: Double

  func distance(to other: Coordinate) -> Double
    sqrt((x - other.x) * (x - other.x) + (y - other.y) * (y - other.y))
}</pre>
            </div>

            <h3 class="font-display font-semibold text-2xl text-silver-100 mb-4">Reentrant Actors & Atomic Blocks</h3>
            <p class="text-silver-400">
              Actors are fully reentrant, backed by lock-free Channel&lt;T&gt; mailbox loops
              running on the CLR ThreadPool. <code class="text-silver-200">atomic{'{}'}</code> blocks
              give you zero-runtime-cost concurrency safety, checked entirely at compile time —
              no await is allowed inside one, and the compiler performs transitive-await
              detection across the whole compilation unit.
            </p>
          </AnimatedCard>
        </ScrollReveal>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Introduction to Voyage | Voyage'
})
</script>
