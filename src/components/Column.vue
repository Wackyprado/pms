<template>
  <div class="w-80 p-3 bg-gray-50 rounded mr-4 flex-shrink-0">
  <div class="flex items-center justify-between mb-3">
  <h3 class="font-semibold text-lg">{{ column.title }}</h3>
  <div class="flex gap-1">
  <PButton icon="pi pi-pencil" class="p-button-sm p-button-text" @click="editing = true"/>
  <PButton icon="pi pi-trash" class="p-button-sm p-button-text text-red-600" @click="removeColumn"/>
  </div>
  </div>


  <div class="min-h-[80px]"
  @dragover.prevent="onDragOver($event)"
  @drop="onDrop($event)">
  <CardItem v-for="(card, idx) in column.cards" :key="card.id" :card="card" :colId="column.id" :index="idx" @edit="openEdit"/>
  </div>


  <div class="mt-2">
  <PButton label="+ Add Card" class="p-button-sm" @click="openAdd = true"/>
  </div>


  <ModalAddItem v-model="openAdd" title="Add Card" :showDesc="true" @save="handleAdd"/>


  <PDialog v-model:visible="editing" header="Rename Column">
  <div class="p-4">
  <PInputText v-model="titleDraft" class="w-full"/>
  <div class="mt-3 flex justify-end">
  <PButton label="Cancel" class="p-button-text" @click="editing = false"/>
  <PButton label="Save" @click="saveName"/>
  </div>
  </div>
  </PDialog>


  <PDialog v-model:visible="editingCard" header="Edit Card">
  <div class="p-4">
  <PInputText v-model="cardDraft.title" class="w-full"/>
  <PTextarea v-model="cardDraft.desc" class="w-full mt-2" rows="4"/>
  <div class="mt-3 flex justify-between">
  <PButton label="Delete" class="p-button-danger" @click="deleteCard"/>
  <div>
  <PButton label="Cancel" class="p-button-text" @click="editingCard = false"/>
  <PButton label="Save" @click="saveCard"/>
  </div>
  </div>
  </div>
  </PDialog>


  </div>
  </template>


  <script setup>
  import { ref, toRef } from 'vue'
  import CardItem from './CardItem.vue'
  import ModalAddItem from './ModalAddItem.vue'
  import store from '../store'


  const props = defineProps({ column: Object })


  const openAdd = ref(false)
  const editing = ref(false)
  const titleDraft = ref(props.column.title)
  const editingCard = ref(false)
  const cardDraft = ref(null)
  const cardParentId = ref(null)


  function handleAdd(payload){ store.addCard(props.column.id, payload) }
  function removeColumn(){ store.removeColumn(props.column.id) }
  function saveName(){ store.renameColumn(props.column.id, titleDraft.value); editing.value = false }
  function onDragOver(e){ e.dataTransfer.dropEffect = 'move' }
  function onDrop(e){ try{ const data = JSON.parse(e.dataTransfer.getData('application/json')); const fromCol = data.fromCol; const fromIndex = data.fromIndex; const toIndex = props.column.cards.length; store.moveCard(fromCol, props.column.id, fromIndex, toIndex) }catch(err){} }
  function openEdit(card){ cardDraft.value = { ...card }; cardParentId.value = props.column.id; editingCard.value = true }
  function saveCard(){ store.updateCard(cardParentId.value, cardDraft.value.id, { title: cardDraft.value.title, desc: cardDraft.value.desc }); editingCard.value = false }
  function deleteCard(){ store.removeCard(cardParentId.value, cardDraft.value.id); editingCard.value = false }
  </script>