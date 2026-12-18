import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {days, exercises} from '../src/routine.js';
assert.equal(days.length,7);
assert.equal(Object.keys(exercises).length,27);
assert.equal(days.filter(d=>d.items.some(i=>i.type==='lift')).length,4);
const referenced=new Set();
for(const day of days){
 for(const item of [...day.warmup,...day.items]){
  assert.ok(exercises[item.id],item.id);referenced.add(item.id);
  if(item.type==='lift'){assert.ok(item.sets>0&&item.setRest>0&&item.nextRest>0);assert.ok(item.weight.length);}
 }
}
assert.equal(referenced.size,27,'Every exercise must be accessible through the weekly program');
for(const id of referenced){
 if(id==='treadmill-walking'){
  assert.ok(existsSync(new URL('../assets/thumbs/treadmill-walking.png',import.meta.url)));
  assert.ok(!existsSync(new URL('../assets/gifs/treadmill-walking.gif',import.meta.url)));
  continue;
 }
 for(const path of ['assets/gifs/'+id+'.gif','assets/thumbs/'+id+'.png']){
  assert.ok(existsSync(new URL('../'+path,import.meta.url)),path);
 }
 assert.equal(readFileSync(new URL('../assets/gifs/'+id+'.gif',import.meta.url)).subarray(0,3).toString(),'GIF');
}
console.log('OK: 7 days, 4 training days, 27 referenced exercises, 26 GIFs, static walking illustration and thumbnails present.');

const {names,weekdays,laoUnits}=await import('../src/i18n.js');
assert.equal(weekdays.length,7);
for(const id of referenced) assert.match(names[id],/[ກ-ໝ]/);
for(const d of days) for(const item of [...d.warmup,...d.items]){
  assert.doesNotMatch(laoUnits(item.reps),/[a-z]/i);
  assert.doesNotMatch(laoUnits(item.weight),/[a-z]/i);
}
console.log('Lao exercise names, units and weekdays passed.');

const {formatAmount}=await import('../src/i18n.js');
assert.equal(formatAmount(2,'10',false),'2 sets of 10 repetitions');
assert.equal(formatAmount(2,'8–10 / leg',false),'2 sets of 8–10 repetitions per leg');
assert.equal(formatAmount(3,'20–30 sec',false),'3 sets of 20–30 seconds');
assert.equal(formatAmount(null,'1 min',false),'1 minute');
assert.equal(formatAmount(2,'10–12 / side',true),'2 ເຊັດ ເຊັດລະ 10–12 ຄັ້ງ ຕໍ່ຂ້າງ');
for(const day of days) for(const item of [...day.warmup,...day.items]){
  for(const lao of [true,false]) assert.doesNotMatch(formatAmount(item.sets,item.reps,lao),/undefined|×|\//);
}

const {steps} = await import('../src/steps.js');
for (const id of referenced) {
  for (const lang of ['lo','en']) {
    assert.equal(steps[id][lang].length,3,id);
    for (const line of steps[id][lang]) assert.match(line,lang==='lo'?/[ກ-ໝ]/:/[a-z]/,id);
  }
}
console.log('All 27 exercises have three steps in Lao and English.');
