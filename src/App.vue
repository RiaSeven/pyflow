<script setup>
import AppNavbar from './components/AppNavbar.vue';
</script>

<template>
  <div class="min-h-screen relative overflow-hidden">
    <div
      class="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -z-10">
    </div>
    <div class="absolute bottom-0 right-0 w-[800px] h-[600px] bg-purple-600/10 rounded-full blur-[100px] -z-10"></div>

    <AppNavbar />

    <main class="pt-32 px-6">
      <div class="max-w-4xl mx-auto text-center space-y-8">
        <h1 class="text-6xl md:text-8xl font-black">
          Maîtrisez <span class="text-gradient-animated">Python</span>
          <br /> sans limites.
        </h1>
        <p class="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          L'environnement d'apprentissage du futur. Exécutez du code dans votre navigateur, apprenez avec l'IA et
          visualisez vos progrès.
        </p>

        <div class="flex justify-center gap-4 pt-4">
          <button class="btn-primary flex items-center gap-2">
            Commencer maintenant
          </button>
        </div>
      </div>
    </main>
  </div>
</template>