export const stages=['A fazer','Em andamento','Concluído']
export const priorities=['Baixa','Normal','Alta']
export const groups=['Suporte','Operações','Melhoria']
export const sample=[
 {id:'T-101',title:'Revisar checklist de onboarding',priority:'Normal',group:'Operações',status:'A fazer',due:''},
 {id:'T-102',title:'Validar conectividade do ponto de acesso',priority:'Alta',group:'Suporte',status:'Em andamento',due:''},
 {id:'T-103',title:'Atualizar FAQ de impressão',priority:'Baixa',group:'Melhoria',status:'Concluído',due:''}
]
export function validateTask(form){
 const title=String(form.title??'').trim()
 if(!title||title.length>120)throw Error('Informe um título de até 120 caracteres.')
 if(!priorities.includes(form.priority)||!groups.includes(form.group)||!stages.includes(form.status))throw Error('Categoria, prioridade ou estado inválido.')
 const due=form.due||''
 if(due&&(!/^\d{4}-\d{2}-\d{2}$/.test(due)||!Number.isFinite(Date.parse(due))||new Date(due).toISOString().slice(0,10)!==due))throw Error('Data de prazo inválida.')
 return {...form,title,due}
}
export function upsert(tasks,form,id){
 const t=validateTask({...form,id:form.id||id})
 if(!t.id)throw Error('Identificador inválido.')
 return tasks.some(x=>x.id===t.id)?tasks.map(x=>x.id===t.id?t:x):[...tasks,t]
}
export function move(tasks,id,status){
 if(!stages.includes(status)||!tasks.some(t=>t.id===id))throw Error('Movimentação inválida.')
 return tasks.map(t=>t.id===id?{...t,status}:t)
}
export function metrics(tasks,today){
 return {total:tasks.length,active:tasks.filter(t=>t.status==='Em andamento').length,done:tasks.filter(t=>t.status==='Concluído').length,overdue:tasks.filter(t=>t.status!=='Concluído'&&t.due&&t.due<today).length}
}
export function readTasks(raw){try{const d=JSON.parse(raw);if(!Array.isArray(d)||d.some(x=>typeof x.id!=='string')||new Set(d.map(x=>x.id)).size!==d.length)return sample;return d.map(validateTask)}catch{return sample}}
