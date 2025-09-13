<template>
  <div class="flex items-start overflow-x-auto p-4">
  <Column v-for="col in columns" :key="col.id" :column="col" />


  <div class="w-80 p-3 flex-shrink-0">
  <div class="bg-white rounded shadow p-4">
  <PButton label="+ Add Column" icon="pi pi-plus" @click="openAdd = true" />
  </div>
  </div>


  <ModalAddItem v-model="openAdd" title="Add Column" :showDesc="false" @save="addColumn"/>
  </div>
  </template>


  <script setup>
  import { computed, ref } from 'vue'
  import store from '../store'
  import Column from './Column.vue'
  import ModalAddItem from './ModalAddItem.vue'


  const columns = computed(()=> store.state.columns)
  const openAdd = ref(false)
  function addColumn(payload){ store.addColumn(payload.title) }
  </script>