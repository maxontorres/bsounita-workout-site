import {days,exercises} from './routine.js';
import {t} from './i18n.js';
const $ = id => document.getElementById(id);
const esc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const todayIndex = () => (new Date().getDay()+6)%7;
const dateKey = () => {const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const weekKey = () => {const d=new Date();d.setDate(d.getDate()-todayIndex());return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const storage = {
  get(k,fallback){try {return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}},
  set(k,value){try{localStorage.setItem(k,JSON.stringify(value))}catch{}}
};
let current = 0, phase = storage.get('hourglass:phase','beginner');
if(!['beginner','full'].includes(phase))phase='beginner';
let completed = storage.get('hourglass:completed:'+weekKey(),{});
if(!completed || typeof completed!=='object')completed={};
const getDone = day => Array.isArray(completed[day.key])?completed[day.key]:[];
const saveDone = () => storage.set('hourglass:completed:'+weekKey(),completed);
const activeSets = item => item.sets===null ? null : phase==='beginner'?Math.min(2,item.sets):item.sets;
const restText = s => s===null ? t('notApplicable') : s>=60 ? ((s%60===0)?(s/60)+' min':Math.floor(s/60)+'m '+s%60+'s') : s+' sec';
const thumb = id => 'assets/thumbs/'+id+'.png';
const gif = id => 'assets/gifs/'+id+'.gif';
const typeName = i => [0,1,3,4].includes(i)?'Lift':i===6?'Rest':'<span class="mobile-label">Easy</span><span class="desktop-label">Recovery</span>';
$('profile-name').textContent = 'Workout plan';
function renderDays(){
  $('week-nav').innerHTML=days.map((d,i)=>`<button type="button" class="day-btn ${i===todayIndex()?'is-today':''}" aria-pressed="${current===i}" aria-label="${d.name}: ${esc(d.title)}" data-day="${i}"><span class="day-label"><span class="mobile-label">${d.short}</span><span class="desktop-label">${d.name}</span></span><span class="day-kind">${typeName(i)}</span></button>`).join('');
}
function renderPhase(){
  $('phase-toggle').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.phase===phase)));
  $('phase-note').textContent=t(phase==='beginner'?'beginnerNote':'fullNote');
}
function renderProgress(){
  const day=days[current],count=day.items.length;
  const n=getDone(day).filter(id=>day.items.some(i=>i.id===id)).length, perc=count?Math.round(n/count*100):0;
  $('progress-text').textContent=count?`${n} / ${count} completed`:'No exercises scheduled';
  $('progress-bar').style.width=perc+'%';$('progress-bar').parentElement.setAttribute('aria-valuenow',String(perc));
  $('reset-day').hidden=!count;
}
const metric=(label,value,klass='')=>`<div class="metric ${klass}"><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`;
function metrics(item,withTimer=true){
 const sets=activeSets(item);
 let markup='';
 if(sets!=null)markup+=metric(t('sets'),sets);
 markup+=metric(t('reps'),item.reps);
 if(item.type==='lift'){
   markup+=metric(t('weight'),item.weight);
   for (const [label,seconds] of [['rest',item.setRest],['transition',item.nextRest]]) {
     markup+=withTimer && seconds>0
       ? `<button type="button" class="metric rest-metric" data-rest="${seconds}" aria-label="${t(label)} · ${restText(seconds)}"><span>${t(label)} · ▶</span><strong>${restText(seconds)}</strong></button>`
       : metric(t(label),restText(seconds));
   }
 }
 return markup;
}
function renderExercise(item,i){
 const e=exercises[item.id], done=getDone(days[current]).includes(item.id);
 return `<article class="exercise-card ${done?'is-complete':''}">
    <div class="card-main"><button type="button" class="thumb" data-detail="${i}" aria-label="${t('demo')}: ${esc(e.name)}"><img src="${thumb(item.id)}" loading="lazy" alt=""><span class="play-icon" aria-hidden="true">▶</span></button>
      <div><div class="exercise-heading"><h3>${esc(e.name)}</h3><button type="button" class="complete" data-complete="${item.id}" aria-pressed="${done}" aria-label="${done?t('undo'):t('markComplete')}: ${esc(e.name)}">${done?'✓':'○'}</button></div><p class="muscle">${esc(e.muscle)}</p></div></div>
    <div class="metrics">${metrics(item)}</div>${item.extra?`<p class="extra">${esc(item.extra)}</p>`:''}
 </article>`;
}
function renderDay(){
 const d=days[current]; $('selected-day').textContent=d.name.toUpperCase();$('session-title').textContent=d.title;$('session-focus').textContent=d.focus;$('session-duration').textContent=d.duration;$('session-count').textContent=d.items.length+' exercises';
 renderDays();renderProgress();renderPhase();
 const warmup=d.warmup.length?`<div class="section-title"><h2>${t('warmup')}</h2><p>5–6 min</p></div><div class="warmup-list">${d.warmup.map((item,i)=>`<button class="warmup-card" type="button" data-warm="${i}" aria-label="${t('demo')}: ${esc(exercises[item.id].name)}"><img src="${thumb(item.id)}" alt="" loading="lazy"><strong>${esc(exercises[item.id].name)}</strong><span>${esc(item.reps)}</span></button>`).join('')}</div>`:'';
 const work=d.items.length?`<div class="section-title"><h2>${t('workout')}</h2><p>${t('tapGif')}</p></div><div class="cards">${d.items.map(renderExercise).join('')}</div>`:`<div class="panel rest-message"><h3>${t('noExercise')}</h3><p>${t('restMessage')}</p></div>`;
 const cool=d.items.length&&d.cooldown?`<div class="panel cooldown"><h3>${t('cooldown')}</h3><p>${esc(d.cooldown)}</p></div>`:'';
 $('day-content').innerHTML=warmup+work+cool;
}
const animationNotes = {
  'barbell-hip-thrust': 'The inset shows the padded bar from the front.',
  'cable-pallof-press': 'The overhead view shows the cable pulling from the side.',
  'dead-bug': 'The darker limbs are on the far side of the body.'
};
let lastTrigger=null;
function openDetail(item,button){
 const e=exercises[item.id];lastTrigger=button;
 $('detail-title').textContent=e.name;
 $('detail-image').innerHTML=`<img src="${gif(item.id)}" alt="Draft animation of ${esc(e.name)}">`;
 $('detail-body').innerHTML=`<div class="metrics">${metrics(item,false)}</div><div><h3>${t('equipment')}</h3><p>${esc(e.equipment)}</p></div><div><h3>${t('technique')}</h3><p>${esc(e.cue)}</p></div>${item.extra?`<p>${esc(item.extra)}</p>`:''}<p class="draft-note">${t('draft')} ${esc(animationNotes[item.id])}</p>`;
 $('exercise-dialog').showModal();$('detail-close').focus();
}
function closeDetail(){$('exercise-dialog').close();}
$('detail-close').addEventListener('click',closeDetail);
$('exercise-dialog').addEventListener('click',e=>{if(e.target===$('exercise-dialog'))closeDetail()});
$('exercise-dialog').addEventListener('close',()=>{$('detail-image').innerHTML='';lastTrigger?.focus();});
$('week-nav').addEventListener('click',e=>{const btn=e.target.closest('[data-day]');if(!btn)return;current=Number(btn.dataset.day);renderDay();$('week-nav').querySelector(`[data-day="${current}"]`)?.focus();});
$('week-nav').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();current=e.key==='Home'?0:e.key==='End'?6:(current+(e.key==='ArrowRight'?1:6))%7;renderDay();$('week-nav').querySelector(`[data-day="${current}"]`)?.focus()});
$('today-button').addEventListener('click',()=>{current=todayIndex();renderDay()});
$('phase-toggle').addEventListener('click',e=>{const b=e.target.closest('[data-phase]');if(!b)return;phase=b.dataset.phase;storage.set('hourglass:phase',phase);renderDay()});
$('reset-day').addEventListener('click',()=>{delete completed[days[current].key];saveDone();renderDay()});
$('day-content').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.detail!=null){openDetail(days[current].items[Number(b.dataset.detail)],b);return;}
 if(b.dataset.warm!=null){openDetail(days[current].warmup[Number(b.dataset.warm)],b);return;}
 if(b.dataset.complete!=null){
  const day=days[current],id=b.dataset.complete;
  const ids=getDone(day);completed[day.key]=ids.includes(id)?ids.filter(x=>x!==id):[...ids,id];saveDone();renderDay();$('day-content').querySelector(`[data-complete="${id}"]`)?.focus();return;
 }
 if(b.dataset.rest!=null)startTimer(Number(b.dataset.rest));
});
let ticker=null;
function startTimer(seconds){
 clearInterval(ticker);const end=Date.now()+seconds*1000;$('timer').hidden=false;
 function update(){const left=Math.max(0,Math.ceil((end-Date.now())/1000));$('timer-display').textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');if(!left){clearInterval(ticker);$('timer-display').textContent='Ready';}}
 update();ticker=setInterval(update,250);
}
$('timer-stop').addEventListener('click',()=>{clearInterval(ticker);$('timer').hidden=true;});
renderDay();
