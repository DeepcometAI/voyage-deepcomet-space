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
          <TextTypewriter text="Compiler & Parser" />
        </h1>
        <p class="text-xl text-silver-300 max-w-2xl mx-auto">
          A deep dive into the hand-written recursive-descent parser and where it stands today.
        </p>
      </div>
    </section>

    <!-- Content -->
    <section class="py-16">
      <div class="max-w-4xl mx-auto px-6">
        <ScrollReveal direction="up">
          <AnimatedCard>
            <h2 class="font-display font-bold text-3xl text-gradient mb-6">Technical Deep Dive: The Voyage Compiler</h2>
            <p class="text-silver-400 mb-6">
              The compiler lives at github.com/voyage-org/voyage-lang, built against
              dotnet-sdk-10.0 as voyage-lang.slnx, with a canonical directory structure and
              per-directory READMEs. Work happens on the dev branch; the completed spec lives
              on main.
            </p>

            <h3 class="font-display font-semibold text-2xl text-silver-100 mb-4">Lexer & Parser</h3>
            <p class="text-silver-400 mb-4">
              Per ADR-0010, the parser is hand-written and recursive-descent, matching Swift's
              own approach rather than a generated parser. Progress so far:
            </p>
            <ol class="list-decimal list-inside text-silver-400 space-y-2 mb-6">
              <li><span class="text-silver-200">Lexer:</span> Fully implemented, 46 checks passing, with paren-depth-tracking string interpolation</li>
              <li><span class="text-silver-200">Parser — 248 checks:</span> hello-world, let/var bindings and operators, func declarations</li>
              <li><span class="text-silver-200">Control flow:</span> if/else/while/break/continue</li>
              <li><span class="text-silver-200">Types:</span> struct/enum/case with type annotations, assignment, protocol/extension, generics</li>
              <li><span class="text-silver-200">Latest:</span> member access, richer type syntax, string interpolation, switch statements with pattern matching</li>
            </ol>

            <h3 class="font-display font-semibold text-2xl text-silver-100 mb-4">Known Gaps</h3>
            <p class="text-silver-400 mb-4">
              A sweep against the spec's own examples surfaced the parser work still ahead:
            </p>
            <ul class="list-disc list-inside text-silver-400 space-y-2 mb-6">
              <li>Labeled call arguments (highest impact)</li>
              <li>Generic-call disambiguation</li>
              <li>Attributes and declaration modifiers</li>
              <li>associatedtype dispatch</li>
              <li>Computed property get/set</li>
              <li>A spec inconsistency: <code class="text-silver-200">class</code> appears in memory-model.md but not yet in grammar.md</li>
            </ul>

            <h3 class="font-display font-semibold text-2xl text-silver-100 mb-4">Testing Without a Package Registry</h3>
            <p class="text-silver-400">
              The development sandbox has no access to NuGet, so instead of xUnit the project
              uses a hand-rolled test harness to verify the lexer and parser as they grow.
            </p>
          </AnimatedCard>
        </ScrollReveal>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Compiler & Parser | Voyage'
})
</script>
