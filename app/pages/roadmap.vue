<template>
  <div class="pb-20">
    <!-- Enhanced Background -->
    <CometBackground :star-count="60" />
    
    <!-- Header -->
    <section class="py-24 relative overflow-hidden">
      <div class="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h1 class="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-gradient mb-6">
          <TextTypewriter text="Master Roadmap" />
        </h1>
        <p class="text-xl text-silver-300 max-w-2xl mx-auto">
          From a spec-first foundation to a full CLR backend and public tooling —
          the path Voyage is charting.
        </p>
      </div>
    </section>

    <!-- Timeline -->
    <section class="py-16">
      <div class="max-w-5xl mx-auto px-6">
        <!-- Phase 1 -->
        <ScrollReveal direction="left" class="relative mb-16">
          <div class="flex flex-col md:flex-row gap-8 items-start">
            <div class="md:w-48 flex-shrink-0">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full bg-comet-500 animate-pulse"></div>
                <span class="font-display font-bold text-comet-400">2026</span>
              </div>
              <div class="ml-1.5 mt-2 w-1 h-32 bg-gradient-to-b from-comet-500 to-transparent rounded-full hidden md:block"></div>
            </div>
            
            <AnimatedCard class="flex-1 border-l-4 border-comet-500 !rounded-2xl">
              <div class="flex items-start justify-between mb-4">
                <div>
                  <span class="inline-block px-3 py-1 text-xs font-medium bg-comet-600/20 text-comet-300 rounded-full mb-3">Complete</span>
                  <h2 class="font-display font-bold text-2xl text-silver-100">Phase 1: Specification</h2>
                </div>
                <div class="w-14 h-14 rounded-xl bg-comet-600/20 flex items-center justify-center">
                  <svg class="w-7 h-7 text-comet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                </div>
              </div>
              
              <p class="text-silver-400 mb-6">
                Ten ADRs, a full grammar, type system, and memory model — settled before any
                compiler code was written.
              </p>
              
              <div class="space-y-3">
                <h4 class="font-display font-semibold text-silver-200 text-sm uppercase tracking-wider">Key Milestones</h4>
                <ul class="space-y-2">
                  <li class="flex items-start gap-3 text-silver-300">
                    <svg class="w-5 h-5 text-comet-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Settle on Swift-inspired syntax and semantics</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-300">
                    <svg class="w-5 h-5 text-comet-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Design the reentrant actor model and atomic{'{}'} rules</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-300">
                    <svg class="w-5 h-5 text-comet-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Write ADR-0001 through ADR-0010, grammar.md, type-system.md, memory-model.md</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-300">
                    <svg class="w-5 h-5 text-comet-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Push the complete spec to main (23 commits)</span>
                  </li>
                </ul>
              </div>
            </AnimatedCard>
          </div>
        </ScrollReveal>

        <!-- Phase 2 -->
        <ScrollReveal direction="right" class="relative mb-16">
          <div class="flex flex-col md:flex-row gap-8 items-start">
            <div class="md:w-48 flex-shrink-0">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full bg-glow-purple animate-pulse"></div>
                <span class="font-display font-bold text-glow-purple">2026</span>
              </div>
              <div class="ml-1.5 mt-2 w-1 h-32 bg-gradient-to-b from-glow-purple to-transparent rounded-full hidden md:block"></div>
            </div>
            
            <AnimatedCard class="flex-1 border-l-4 border-glow-purple !rounded-2xl">
              <div class="flex items-start justify-between mb-4">
                <div>
                  <span class="inline-block px-3 py-1 text-xs font-medium bg-glow-purple/20 text-glow-purple rounded-full mb-3">In Progress</span>
                  <h2 class="font-display font-bold text-2xl text-silver-100">Phase 2: Lexer & Parser</h2>
                </div>
                <div class="w-14 h-14 rounded-xl bg-glow-purple/20 flex items-center justify-center">
                  <svg class="w-7 h-7 text-glow-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                  </svg>
                </div>
              </div>
              
              <p class="text-silver-400 mb-6">
                A hand-written recursive-descent parser, per ADR-0010, matching Swift's own
                approach — actively being implemented on the dev branch.
              </p>
              
              <div class="space-y-3">
                <h4 class="font-display font-semibold text-silver-200 text-sm uppercase tracking-wider">Key Milestones</h4>
                <ul class="space-y-2">
                  <li class="flex items-start gap-3 text-silver-300">
                    <svg class="w-5 h-5 text-glow-purple flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Lexer complete: 46 checks, paren-depth-tracking string interpolation</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-300">
                    <svg class="w-5 h-5 text-glow-purple flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    <span>Parser milestone: 248 passing checks through switch pattern matching</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-600 flex-shrink-0 mt-0.5"></span>
                    <span>Close remaining gaps: labeled call arguments, generic-call disambiguation</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-600 flex-shrink-0 mt-0.5"></span>
                    <span>Attributes, declaration modifiers, associatedtype dispatch, computed properties</span>
                  </li>
                </ul>
              </div>
            </AnimatedCard>
          </div>
        </ScrollReveal>

        <!-- Phase 3 -->
        <ScrollReveal direction="left" class="relative mb-16">
          <div class="flex flex-col md:flex-row gap-8 items-start">
            <div class="md:w-48 flex-shrink-0">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full bg-glow-cyan/50"></div>
                <span class="font-display font-bold text-glow-cyan/70">2026-2027</span>
              </div>
              <div class="ml-1.5 mt-2 w-1 h-32 bg-gradient-to-b from-glow-cyan/50 to-transparent rounded-full hidden md:block"></div>
            </div>
            
            <AnimatedCard class="flex-1 border-l-4 border-glow-cyan/50 !rounded-2xl">
              <div class="flex items-start justify-between mb-4">
                <div>
                  <span class="inline-block px-3 py-1 text-xs font-medium bg-glow-cyan/20 text-glow-cyan/70 rounded-full mb-3">Upcoming</span>
                  <h2 class="font-display font-bold text-2xl text-silver-100">Phase 3: Semantic Analysis</h2>
                </div>
                <div class="w-14 h-14 rounded-xl bg-glow-cyan/20 flex items-center justify-center">
                  <svg class="w-7 h-7 text-glow-cyan/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>
                  </svg>
                </div>
              </div>
              
              <p class="text-silver-400 mb-6">
                Type checking and name resolution against real CLR assembly metadata — the
                bridge between a parsed AST and a program the CLR can run.
              </p>
              
              <div class="space-y-3">
                <h4 class="font-display font-semibold text-silver-200 text-sm uppercase tracking-wider">Key Milestones</h4>
                <ul class="space-y-2">
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-600 flex-shrink-0 mt-0.5"></span>
                    <span>Build symbol tables and scoping rules</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-600 flex-shrink-0 mt-0.5"></span>
                    <span>Resolve modules against CLR assembly metadata</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-600 flex-shrink-0 mt-0.5"></span>
                    <span>Reconcile the class/grammar.md spec inconsistency</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-600 flex-shrink-0 mt-0.5"></span>
                    <span>Implement typed and untyped throws checking</span>
                  </li>
                </ul>
              </div>
            </AnimatedCard>
          </div>
        </ScrollReveal>

        <!-- Phase 4 -->
        <ScrollReveal direction="right" class="relative mb-16">
          <div class="flex flex-col md:flex-row gap-8 items-start">
            <div class="md:w-48 flex-shrink-0">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full bg-glow-amber/50"></div>
                <span class="font-display font-bold text-glow-amber/70">2027</span>
              </div>
              <div class="ml-1.5 mt-2 w-1 h-32 bg-gradient-to-b from-glow-amber/50 to-transparent rounded-full hidden md:block"></div>
            </div>
            
            <AnimatedCard class="flex-1 border-l-4 border-glow-amber/50 !rounded-2xl">
              <div class="flex items-start justify-between mb-4">
                <div>
                  <span class="inline-block px-3 py-1 text-xs font-medium bg-glow-amber/20 text-glow-amber/70 rounded-full mb-3">Planned</span>
                  <h2 class="font-display font-bold text-2xl text-silver-100">Phase 4: CLR Code Generation</h2>
                </div>
                <div class="w-14 h-14 rounded-xl bg-glow-amber/20 flex items-center justify-center">
                  <svg class="w-7 h-7 text-glow-amber/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                </div>
              </div>
              
              <p class="text-silver-400 mb-6">
                Lowering the checked AST to CLR IL — structs, classes, and actors compiled to
                their native CLR representations.
              </p>
              
              <div class="space-y-3">
                <h4 class="font-display font-semibold text-silver-200 text-sm uppercase tracking-wider">Key Milestones</h4>
                <ul class="space-y-2">
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-600 flex-shrink-0 mt-0.5"></span>
                    <span>Emit IL for structs, classes, and actors</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-600 flex-shrink-0 mt-0.5"></span>
                    <span>Lower actor mailboxes to Channel&lt;T&gt; on the ThreadPool</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-600 flex-shrink-0 mt-0.5"></span>
                    <span>Validate bidirectional C# interop end-to-end</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-600 flex-shrink-0 mt-0.5"></span>
                    <span>Run first Voyage program on the CLR</span>
                  </li>
                </ul>
              </div>
            </AnimatedCard>
          </div>
        </ScrollReveal>

        <!-- Phase 5 -->
        <ScrollReveal direction="left" class="relative">
          <div class="flex flex-col md:flex-row gap-8 items-start">
            <div class="md:w-48 flex-shrink-0">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full bg-silver-600/50"></div>
                <span class="font-display font-bold text-silver-500">2027+</span>
              </div>
            </div>
            
            <AnimatedCard class="flex-1 border-l-4 border-silver-600/50 !rounded-2xl">
              <div class="flex items-start justify-between mb-4">
                <div>
                  <span class="inline-block px-3 py-1 text-xs font-medium bg-silver-700/50 text-silver-400 rounded-full mb-3">Future</span>
                  <h2 class="font-display font-bold text-2xl text-silver-100">Phase 5: Tooling & Ecosystem</h2>
                </div>
                <div class="w-14 h-14 rounded-xl bg-silver-700/30 flex items-center justify-center">
                  <svg class="w-7 h-7 text-silver-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"/>
                  </svg>
                </div>
              </div>
              
              <p class="text-silver-400 mb-6">
                A CLI, package manager, and Language Server Protocol support, leading to a
                public 0.1 release for early adopters.
              </p>
              
              <div class="space-y-3">
                <h4 class="font-display font-semibold text-silver-200 text-sm uppercase tracking-wider">Key Milestones</h4>
                <ul class="space-y-2">
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-700 flex-shrink-0 mt-0.5"></span>
                    <span>Ship the Voyage CLI and package manager</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-700 flex-shrink-0 mt-0.5"></span>
                    <span>Build a Language Server Protocol implementation</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-700 flex-shrink-0 mt-0.5"></span>
                    <span>Publish standard library and interop guides</span>
                  </li>
                  <li class="flex items-start gap-3 text-silver-400">
                    <span class="w-5 h-5 rounded-full border border-silver-700 flex-shrink-0 mt-0.5"></span>
                    <span>Release v0.1.0-alpha to early adopters</span>
                  </li>
                </ul>
              </div>
            </AnimatedCard>
          </div>
        </ScrollReveal>
      </div>
    </section>

    <!-- Summary Stats -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-6">
        <ScrollReveal direction="scale">
          <AnimatedCard>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div class="font-display font-bold text-3xl md:text-4xl text-comet-400 mb-2">5</div>
                <p class="text-silver-400 text-sm">Major Phases</p>
              </div>
              <div>
                <div class="font-display font-bold text-3xl md:text-4xl text-glow-purple mb-2">10</div>
                <p class="text-silver-400 text-sm">Spec ADRs</p>
              </div>
              <div>
                <div class="font-display font-bold text-3xl md:text-4xl text-glow-cyan mb-2">248</div>
                <p class="text-silver-400 text-sm">Parser Checks Passing</p>
              </div>
              <div>
                <div class="font-display font-bold text-3xl md:text-4xl text-glow-amber mb-2">1</div>
                <p class="text-silver-400 text-sm">Runtime, No FFI</p>
              </div>
            </div>
          </AnimatedCard>
        </ScrollReveal>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Roadmap | Voyage'
})
</script>
