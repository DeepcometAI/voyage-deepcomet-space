<template>
  <div class="pb-20">
    <!-- Enhanced Background -->
    <CometBackground :star-count="80" />
    
    <!-- Header -->
    <section class="py-24 relative overflow-hidden">
      <div class="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h1 class="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-gradient mb-6">
          <TextTypewriter text="The Project" />
        </h1>
        <p class="text-xl text-silver-300 max-w-2xl mx-auto">
          Everything that makes up Voyage today — the specification, the compiler, and the
          toolchain it's built with.
        </p>
      </div>
    </section>

    <!-- Core Technology -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-6">
        <ScrollReveal direction="left" class="flex items-center gap-3 mb-8">
          <div class="w-2 h-8 bg-comet-500 rounded-full animate-pulse"></div>
          <h2 class="font-display font-bold text-2xl text-silver-100">Core Technology</h2>
        </ScrollReveal>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- Voyage Compiler -->
          <ScrollReveal direction="up" :delay="1">
            <AnimatedCard>
              <div class="flex items-start justify-between mb-6">
                <div class="w-14 h-14 rounded-xl bg-comet-600/20 flex items-center justify-center">
                  <svg class="w-7 h-7 text-comet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                  </svg>
                </div>
                <span class="px-3 py-1 text-xs font-medium bg-comet-600/20 text-comet-300 rounded-full">Core Tech</span>
              </div>
              <h3 class="font-display font-bold text-xl text-silver-100 mb-2 group-hover:text-comet-400 transition-colors">Voyage Compiler</h3>
              <p class="text-silver-400 mb-4">
                A hand-written recursive-descent parser, matching Swift's own approach. Lexer
                complete at 46 checks; parser has reached 248 passing checks.
              </p>
              <div class="flex flex-wrap gap-2">
                <span class="px-2 py-1 text-xs bg-space-700 text-silver-300 rounded">dotnet-sdk-10.0</span>
                <span class="px-2 py-1 text-xs bg-space-700 text-silver-300 rounded">Recursive-Descent</span>
                <span class="px-2 py-1 text-xs bg-space-700 text-silver-300 rounded">CLR</span>
              </div>
            </AnimatedCard>
          </ScrollReveal>

          <!-- Language Specification -->
          <ScrollReveal direction="up" :delay="2">
            <AnimatedCard>
              <div class="flex items-start justify-between mb-6">
                <div class="w-14 h-14 rounded-xl bg-glow-purple/20 flex items-center justify-center">
                  <svg class="w-7 h-7 text-glow-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                </div>
                <span class="px-3 py-1 text-xs font-medium bg-glow-purple/20 text-glow-purple rounded-full">Spec</span>
              </div>
              <h3 class="font-display font-bold text-xl text-silver-100 mb-2 group-hover:text-glow-purple transition-colors">Language Specification</h3>
              <p class="text-silver-400 mb-4">
                ADR-0001 through ADR-0010, plus grammar.md, type-system.md, and memory-model.md.
                The full spec phase is complete and pushed to main.
              </p>
              <div class="flex flex-wrap gap-2">
                <span class="px-2 py-1 text-xs bg-space-700 text-silver-300 rounded">10 ADRs</span>
                <span class="px-2 py-1 text-xs bg-space-700 text-silver-300 rounded">Grammar</span>
                <span class="px-2 py-1 text-xs bg-space-700 text-silver-300 rounded">Type System</span>
              </div>
            </AnimatedCard>
          </ScrollReveal>

          <!-- Runtime & Interop -->
          <ScrollReveal direction="up" :delay="3">
            <AnimatedCard>
              <div class="flex items-start justify-between mb-6">
                <div class="w-14 h-14 rounded-xl bg-glow-cyan/20 flex items-center justify-center">
                  <svg class="w-7 h-7 text-glow-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                </div>
                <span class="px-3 py-1 text-xs font-medium bg-glow-cyan/20 text-glow-cyan rounded-full">Runtime</span>
              </div>
              <h3 class="font-display font-bold text-xl text-silver-100 mb-2 group-hover:text-glow-cyan transition-colors">Runtime & Interop</h3>
              <p class="text-silver-400 mb-4">
                Structs as CLR value types, classes and actors as CLR reference types under a
                tracing GC — with bidirectional C# interop by construction.
              </p>
              <div class="flex flex-wrap gap-2">
                <span class="px-2 py-1 text-xs bg-space-700 text-silver-300 rounded">Tracing GC</span>
                <span class="px-2 py-1 text-xs bg-space-700 text-silver-300 rounded">C# Interop</span>
                <span class="px-2 py-1 text-xs bg-space-700 text-silver-300 rounded">No FFI</span>
              </div>
            </AnimatedCard>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <!-- Parser Progress -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex items-center gap-3 mb-8">
          <div class="w-2 h-8 bg-glow-amber rounded-full"></div>
          <h2 class="font-display font-bold text-2xl text-silver-100">Parser Progress</h2>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div class="glass-panel p-8 rounded-2xl card-hover group">
            <div class="flex items-start justify-between mb-6">
              <div class="w-14 h-14 rounded-xl bg-glow-amber/20 flex items-center justify-center">
                <svg class="w-7 h-7 text-glow-amber" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <span class="px-3 py-1 text-xs font-medium bg-glow-amber/20 text-glow-amber rounded-full">248 Checks</span>
            </div>
            <h3 class="font-display font-bold text-xl text-silver-100 mb-2 group-hover:text-glow-amber transition-colors">What's Passing</h3>
            <p class="text-silver-400 mb-4">
              From hello-world through let/var bindings, operators, func declarations,
              control flow, struct/enum/case, protocol/extension, generics, member access,
              richer type syntax, string interpolation, and switch pattern matching.
            </p>
            <div class="flex items-center gap-4 text-sm text-silver-500">
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
                Lexer: 46 checks
              </span>
            </div>
          </div>

          <div class="glass-panel p-8 rounded-2xl card-hover group">
            <div class="flex items-start justify-between mb-6">
              <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-comet-600/20 to-glow-purple/20 flex items-center justify-center">
                <svg class="w-7 h-7 text-comet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                </svg>
              </div>
              <span class="px-3 py-1 text-xs font-medium bg-comet-600/20 text-comet-300 rounded-full">In Progress</span>
            </div>
            <h3 class="font-display font-bold text-xl text-silver-100 mb-2 group-hover:text-comet-400 transition-colors">What's Left</h3>
            <p class="text-silver-400 mb-4">
              Labeled call arguments, generic-call disambiguation, attributes, declaration
              modifiers, associatedtype dispatch, and computed property get/set.
            </p>
            <div class="flex flex-wrap gap-2">
              <span class="px-2 py-1 text-xs bg-space-700 text-silver-300 rounded">Labeled Args</span>
              <span class="px-2 py-1 text-xs bg-space-700 text-silver-300 rounded">Generics</span>
              <span class="px-2 py-1 text-xs bg-space-700 text-silver-300 rounded">Attributes</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-16">
      <div class="max-w-4xl mx-auto px-6">
        <div class="glass-panel p-12 rounded-3xl text-center glow-effect">
          <h2 class="font-display font-bold text-3xl text-gradient mb-4">Explore the Documentation</h2>
          <p class="text-silver-400 mb-8">
            Dive into the spec, the syntax, and how the compiler is put together.
          </p>
          <a href="https://github.com/voyage-org/voyage-lang" target="_blank" rel="noopener" class="btn-primary">
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Projects | Voyage'
})
</script>
