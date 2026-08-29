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
          <TextTypewriter text="Design Spec & ADRs" />
        </h1>
        <p class="text-xl text-silver-300 max-w-2xl mx-auto">
          Every settled decision behind Voyage, recorded before the compiler existed.
        </p>
      </div>
    </section>

    <!-- Content -->
    <section class="py-16">
      <div class="max-w-4xl mx-auto px-6">
        <ScrollReveal direction="up">
          <AnimatedCard>
            <h2 class="font-display font-bold text-3xl text-gradient mb-6">Spec-First, Always</h2>
            <p class="text-silver-400 mb-6">
              Before writing a compiler, the Voyage team wrote the language down: ten
              Architecture Decision Records (ADR-0001 through ADR-0010), plus grammar.md,
              type-system.md, and memory-model.md. The full spec phase is complete and lives
              on the main branch of voyage-org/voyage-lang (23 commits).
            </p>

            <h3 class="font-display font-semibold text-2xl text-silver-100 mb-4">Settled Decisions</h3>
            <ul class="list-disc list-inside text-silver-400 space-y-2 mb-6">
              <li><span class="text-silver-200">Syntax:</span> Swift-inspired — func/struct/enum/protocol/extension, \(...) interpolation</li>
              <li><span class="text-silver-200">Concurrency:</span> fully reentrant actors via lock-free Channel&lt;T&gt;-backed mailbox loops on the CLR ThreadPool</li>
              <li><span class="text-silver-200">Safety:</span> atomic{'{}'} blocks with zero-runtime-cost compile-time rules — no await inside, transitive-await detection across the whole compilation unit</li>
              <li><span class="text-silver-200">Errors:</span> both typed and untyped throws are supported</li>
              <li><span class="text-silver-200">Returns:</span> implicit return for single-expression function bodies only</li>
              <li><span class="text-silver-200">Modules:</span> resolve directly against CLR assembly metadata — bidirectional C# interop by construction</li>
              <li><span class="text-silver-200">Memory:</span> struct is a CLR value type; class and actor are CLR reference types under a tracing GC, not ARC</li>
              <li><span class="text-silver-200">Keywords:</span> defer adopted, weak repurposed, unowned dropped</li>
            </ul>

            <h3 class="font-display font-semibold text-2xl text-silver-100 mb-4">Parser Strategy</h3>
            <p class="text-silver-400 mb-6">
              ADR-0010 settles on a hand-written recursive-descent parser, matching Swift's own
              approach rather than a parser-generator toolchain.
            </p>

            <h3 class="font-display font-semibold text-2xl text-silver-100 mb-4">Design Lineage</h3>
            <p class="text-silver-400">
              Voyage's single-runtime, no-FFI stance is a direct response to lessons learned
              building Nova AI Lang — where bridging two runtimes added friction the language
              couldn't design its way out of. Voyage avoids that by targeting the CLR alone.
            </p>
          </AnimatedCard>
        </ScrollReveal>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Design Spec & ADRs | Voyage'
})
</script>
