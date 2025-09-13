import { reactive, readonly, watch } from 'vue'


const STORAGE_KEY = 'trello_clone_state_v1'


function load() {
try {
const raw = localStorage.getItem(STORAGE_KEY)
if (raw) return JSON.parse(raw)
} catch (e) { /* ignore */ }
return {
columns: [
{ id: 'col-1', title: 'To Do', cards: [ { id:'c-1', title:'Welcome!', desc:'This is a demo card.' } ] },
{ id: 'col-2', title: 'In Progress', cards: [] },
{ id: 'col-3', title: 'Done', cards: [] }
]
}
}


const state = reactive(load())
function persist(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) }
function uid(prefix='id'){ return prefix + '-' + Math.random().toString(36).slice(2,9) }


const store = {
state: readonly(state),
addColumn(title){ state.columns.push({ id: uid('col'), title: title||'New Column', cards: [] }); persist() },
removeColumn(colId){ const i = state.columns.findIndex(c=>c.id===colId); if(i>-1) state.columns.splice(i,1); persist() },
renameColumn(colId, title){ const c = state.columns.find(c=>c.id===colId); if(c) c.title = title; persist() },
addCard(colId, card){ const c = state.columns.find(c=>c.id===colId); if(c) c.cards.unshift({ id: uid('card'), title: card.title, desc: card.desc||'' }); persist() },
updateCard(colId, cardId, data){ const col = state.columns.find(c=>c.id===colId); if(!col) return; const card = col.cards.find(x=>x.id===cardId); if(!card) return; Object.assign(card, data); persist() },
removeCard(colId, cardId){ const col = state.columns.find(c=>c.id===colId); if(!col) return; const i = col.cards.findIndex(x=>x.id===cardId); if(i>-1) col.cards.splice(i,1); persist() },
moveCard(fromColId, toColId, fromIndex, toIndex){ if(fromColId===toColId && fromIndex===toIndex) return; const src = state.columns.find(c=>c.id===fromColId); const dst = state.columns.find(c=>c.id===toColId); if(!src || !dst) return; const [card] = src.cards.splice(fromIndex,1); if(!card) return; dst.cards.splice(toIndex,0,card); persist() }
}


watch(state, persist, { deep: true })
export default store