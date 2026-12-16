const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ctx = vm.createContext({});
vm.runInContext('window = globalThis',ctx);
for (const file of fs.readdirSync('src/data').filter(n => /^questions-.*\.js$/.test(n))) {
  vm.runInContext(fs.readFileSync('src/data/'+file,'utf8'),ctx,{filename:file});
}
const raw=Object.values(ctx.QUESTION_BANKS).flat();
assert.equal(raw.length,380);
const ids=new Set(), prompts=new Set();
const norm = s=>s.toLowerCase().replace(/\s+/g,' ').trim();
for(const q of raw) {
  assert(Number.isInteger(q.id) && q.id>=1 && q.id<=380 && !ids.has(q.id), 'ID '+q.id);
  ids.add(q.id);
  for(const key of ['question','explanation','reference','category','track']) assert(q[key]?.trim(),q.id+' '+key);
  assert(!prompts.has(norm(q.question)), 'Duplicate prompt '+q.id);
  prompts.add(norm(q.question));
  assert.equal(q.options.length,4);
  assert(q.options.every(s=>s.trim()) && new Set(q.options.map(norm)).size===4,'Choices '+q.id);
  assert(Number.isInteger(q.correct) && q.correct>=0 && q.correct<4,'Key '+q.id);
  if(q.diagram) assert(q.diagram.template && q.diagram.solutionLabels?.length,'Diagram '+q.id);
}
const data=require('../src/questions.js');
assert.equal(data.length,raw.length);
assert.equal(data.filter(q=>q.diagram).length,75);
assert.equal(data.filter(q=>q.track==='ocilb-trade').length,280);
assert.equal(data.filter(q=>q.track==='business-law').length,100);
for(const q of data) assert.equal(q.options[q.correct],raw.find(r=>r.id===q.id).options[q.correct]);
const answer=id=>data.find(q=>q.id===id);
assert.match(answer(91).options[answer(91).correct],/WSFU.*length.*pressure/i);
assert.match(answer(380).options[answer(380).correct],/excluding the notification day/);
console.log('380 unique questions, 1,520 choices, 75 diagrams. Browser and Node keys match.');
