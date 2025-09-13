<template>
  <PDialog v-model:visible="visible" :modal="true" :closable="true" :header="title">
  <div class="p-4 space-y-3">
  <div>
  <label class="block text-sm font-medium mb-1">Title</label>
  <PInputText v-model="form.title" class="w-full"/>
  </div>
  <div v-if="showDesc">
  <label class="block text-sm font-medium mb-1">Description</label>
  <PTextarea v-model="form.desc" rows="4" class="w-full" />
  </div>
  <div class="flex justify-end gap-2">
  <PButton label="Cancel" class="p-button-text" @click="cancel"/>
  <PButton label="Save" @click="save" />
  </div>
  </div>
  </PDialog>
  </template>


  <script setup>
  import { ref, watch } from 'vue'
  const props = defineProps({ modelValue: { type: Boolean, default: false }, title: { type: String, default: 'Add' }, initial: { type: Object, default: ()=>({ title:'', desc:'' }) }, showDesc: { type: Boolean, default: true } })
  const emit = defineEmits(['update:modelValue','save'])
  const visible = ref(props.modelValue)
  const form = ref({ ...props.initial })


  watch(()=>props.modelValue, v => { visible.value = v })
  watch(visible, v => emit('update:modelValue', v))


  function cancel(){ visible.value = false }
  function save(){ emit('save', { ...form.value }); visible.value = false }
  </script>