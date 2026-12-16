import test from 'node:test';import assert from 'node:assert/strict';import {pointCost,rollStats,modifier,diceCheck,parseAIResponse,applyTurn,newGame} from './core.js';
test('point buy scoring follows configured costs',()=>{assert.equal(pointCost({A:8,B:10,C:15}),11)});
test('4d6 drops lowest die and returns six scores',()=>{let n=0;const vals=Array(24).fill(.99);const s=rollStats(()=>vals[n++]);assert.equal(s.length,6);assert.ok(s.every(x=>x===18))});
test('modifiers round down for negative odd score',()=>{assert.equal(modifier(9),-1);assert.equal(modifier(14),2)});
test('d20 check compares total against DC deterministically',()=>{const c=diceCheck({stat:'Force',dc:12},{Force:14},()=>.5);assert.deepEqual([c.roll,c.mod,c.total,c.success],[11,2,13,true])});
test('parser extracts fenced JSON and sanitizes choice count',()=>{const r=parseAIResponse('```json\n{"narration":"Ok","choices":["a","b","c","d","e"],"hp_change":1000}\n```');assert.equal(r.choices.length,4);assert.equal(r.hp_change,99)});
test('malformed response falls back to legible narration',()=>{assert.match(parseAIResponse('not json').narration,/not json/)});
test('turn reducer clamps HP and updates inventory/quests',()=>{const s=newGame({name:'Ada',maxHp:12,hp:12,stats:{Force:10}});const t={narration:'x',choices:[],hp_change:-50,inventory:{add:['Clé'],remove:[]},quests:[{text:'Porte',status:'active'}]};const n=applyTurn(s,t);assert.equal(n.character.hp,0);assert.ok(n.inventory.includes('Clé'));assert.equal(n.quests[0].text,'Porte');assert.equal(n.status,'game_over')});
