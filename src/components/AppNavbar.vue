<script setup>
import { Code2 } from 'lucide-vue-next'; // Icône du logo
</script>

<template>
  <nav class="fixed top-0 w-full z-50 h-[72px] glass-panel border-b border-white/5">
    <div class="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
      <div class="flex items-center gap-3 group cursor-pointer">
        <div
          class="p-2 rounded-lg bg-gradient-to-br from-blue-600/20 to-cyan-500/20 border border-blue-500/30 group-hover:border-cyan-400/50 transition-colors">
          <Code2 class="w-6 h-6 text-cyan-400" />
        </div>
        <span class="text-xl font-bold text-white tracking-tight">PyFlow</span>
      </div>

      <div class="hidden md:flex gap-8 text-sm font-medium text-slate-400">
        <a href="#" class="hover:text-cyan-400 transition-colors">Leçons</a>
        <a href="#" class="hover:text-cyan-400 transition-colors">Playground</a>
        <a href="#" class="hover:text-cyan-400 transition-colors">Défis</a>
      </div>

      <button
        class="px-4 py-2 text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all">
        Connexion
      </button>
    </div>
  </nav>
</template>