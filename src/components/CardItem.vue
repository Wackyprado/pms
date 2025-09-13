<template>
  <div class="bg-white rounded shadow p-3 mb-3 cursor-move"
  draggable="true"
  @dragstart="onDragStart"
  @dragend="onDragEnd"
  @dblclick="openEdit">
  <div class="font-medium">{{ card.title }}</div>
  <div class="text-xs text-gray-500 mt-1" v-if="card.desc">{{ card.desc }}</div>
  </div>
  </template>


  <script setup>
  import { ref } from 'vue'
  const props = defineProps({ card: Object, colId: String, index: Number })
  const emit = defineEmits(['edit'])


  function onDragStart(e){
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('application/json', JSON.stringify({ fromCol: props.colId, fromIndex: props.index }))
  e.currentTarget.classList.add('opacity-60')
  }
  function onDragEnd(e){ e.currentTarget.classList.remove('opacity-60') }
  function openEdit(){ emit('edit', props.card) }
  </script>