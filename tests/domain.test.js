import test from 'node:test';import assert from 'node:assert/strict';import {validateTask,upsert,move,metrics,readTasks,sample} from '../src/domain.js'
const t={title:' Revisar rede ',priority:'Alta',group:'Suporte',status:'A fazer',due:'2026-03-01'}
test('valida título e prazo',()=>{assert.equal(validateTask(t).title,'Revisar rede');assert.throws(()=>validateTask({...t,title:' '}));assert.throws(()=>validateTask({...t,due:'2026-02-30'}));assert.throws(()=>validateTask({...t,status:'x'}))})
test('cria e atualiza sem duplicar tarefa',()=>{let d=upsert([],t,'T1');d=upsert(d,{...d[0],title:'Atualizada'},'T2');assert.equal(d.length,1);assert.equal(d[0].title,'Atualizada')})
test('movimenta e mede atraso apenas em tarefas abertas',()=>{let d=upsert([],t,'T1');assert.equal(metrics(d,'2026-03-02').overdue,1);d=move(d,'T1','Concluído');assert.deepEqual(metrics(d,'2026-03-02'),{total:1,active:0,done:1,overdue:0});assert.throws(()=>move(d,'T2','A fazer'))})
test('recupera armazenamento inválido e aceita quadro vazio',()=>{assert.deepEqual(readTasks('bad'),sample);assert.deepEqual(readTasks('[]'),[]);assert.deepEqual(readTasks(JSON.stringify([t,t])),sample)})
