<template>
  <div class="min-h-screen flex flex-col">
  <header class="bg-white shadow p-4 flex items-center justify-between">
  <div class="flex items-center gap-3">
  <h1 class="text-xl font-bold">Trello Clone</h1>
  <span class="text-sm text-gray-500">(Vue 3 + PrimeVue 4 + Tailwind)</span>
  </div>
  <div>
  <PButton icon="pi pi-refresh" class="p-button-text" @click="resetSample" />
  </div>
  </header>


  <main class="flex-1 overflow-auto">
  <Board />
  </main>
  </div>
  </template>


  <script setup>
  import Board from './components/Board.vue'


  function resetSample(){ if(confirm('Reset board to demo state?')){ localStorage.removeItem('trello_clone_state_v1'); location.reload() } }
  </script>