<template>
  <div class="pb-20">
    <!-- Enhanced Background -->
    <CometBackground :star-count="50" />
    
    <!-- Header -->
    <section class="py-24 relative overflow-hidden">
      <div class="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <NuxtLink to="/blog" class="inline-flex items-center gap-2 text-silver-400 hover:text-comet-400 mb-6 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          Back to Blog
        </NuxtLink>
        <h1 class="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-gradient mb-6">
          <TextTypewriter text="Parser Milestone: 248 Passing Checks" />
        </h1>
        <div class="flex items-center justify-center gap-4 text-sm text-silver-400">
          <span class="flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"/>
            </svg>
            Aug 2026
          </span>
          <span class="flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
            Voyage Team
          </span>
        </div>
      </div>
    </section>

    <!-- Content -->
    <section class="py-16">
      <div class="max-w-4xl mx-auto px-6">
        <ScrollReveal direction="up">
          <AnimatedCard>
            <div class="prose prose-invert max-w-none">
              <h2 class="font-display font-semibold text-2xl text-silver-100 mb-4">Spec Complete, Compiler Underway</h2>
              <p class="text-silver-400 mb-6">
                We're marking two milestones together: the full Voyage language specification —
                ADR-0001 through ADR-0010, grammar.md, type-system.md, and memory-model.md — is
                now complete and pushed to main (23 commits). And on the dev branch, the
                hand-written recursive-descent parser has reached 248 passing checks.
              </p>

              <h3 class="font-display font-semibold text-xl text-silver-100 mb-3">What the Parser Covers</h3>
              <p class="text-silver-400 mb-6">
                Coverage now runs from hello-world through let/var bindings and operators, func
                declarations, if/else/while/break/continue, struct/enum/case with type
                annotations, assignment, protocol/extension, generics, member access, richer
                type syntax, string interpolation, and switch statements with pattern matching.
              </p>

              <h3 class="font-display font-semibold text-xl text-silver-100 mb-3">Lexer Foundation</h3>
              <p class="text-silver-400 mb-6">
                The lexer is fully implemented with 46 passing checks, including paren-depth
                tracking for string interpolation — the piece that lets <code class="text-silver-200">\(...)</code>
                nest correctly inside strings.
              </p>

              <h3 class="font-display font-semibold text-xl text-silver-100 mb-3">What's Next</h3>
              <p class="text-silver-400">
                A sweep of the spec's own examples turned up the remaining parser gaps: labeled
                call arguments (the highest-impact item), generic-call disambiguation,
                attributes, declaration modifiers, associatedtype dispatch, and computed
                property get/set — plus reconciling a spec inconsistency where
                <code class="text-silver-200">class</code> appears in memory-model.md but not
                yet in grammar.md.
              </p>
            </div>
          </AnimatedCard>
        </ScrollReveal>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Parser Milestone: 248 Passing Checks | Voyage'
})
</script>
