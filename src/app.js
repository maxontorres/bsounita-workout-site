import {steps} from './steps.js';
import {days,exercises} from './routine.js';
import {names,weekdays,laoUnits,formatAmount} from './i18n.js';

const $ = selector => document.querySelector(selector);
const dialog = $('dialog');
const main = $('main');
const read = key => {try{return localStorage.getItem(key)}catch{return null}};
const save = (key,value) => {try{localStorage.setItem(key,value)}catch{}};
let lao = read('language') !== 'en';
const t = (lo,en) => lao ? lo : en;
const units = value => lao ? laoUnits(value) : value;
const title = i => t(weekdays[i],days[i].name);
const name = item => t(names[item.id],exercises[item.id].name);
let day, items, timer, selected;
function week(){
  const d=new Date();
  d.setDate(d.getDate()-(d.getDay()+6)%7);
  return 'hourglass:completed:'+ [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
}
function progress(){
  try{return JSON.parse(read(week())) || {}}catch{return {}}
}
function done(item){return progress()[day.key]?.includes(item.id)}
function amount(item){
  const sets=read('hourglass:phase')==='full'?item.sets:Math.min(2,item.sets);
  return formatAmount(sets,item.reps,lao);
}
function render(){
  dialog.close();
  document.documentElement.lang=t('lo','en');
  $('#lang').textContent=t('English','ລາວ');
  $('#lang').lang=t('en','lo');
  $('#back').setAttribute('aria-label',t('ກັບຄືນ','Back'));
  const index=days.findIndex(d=>d.key===location.hash.slice(1));
  day=days[index];
  $('#back').hidden=!day;
  $('h1').textContent=day?title(index):'';
  document.title = day ? title(index) + ' · Sounita Workout Plan' : 'Sounita Workout Plan';
  if(!day){
    main.innerHTML=days.map((d,i)=>`<a href="#${d.key}">${title(i)}</a>`).join('');
    return;
  }
  items=[...day.warmup,...day.items];
  main.innerHTML=items.map((item,i)=>`
    <button class="row" data-index="${i}">
      <img alt="" src="assets/thumbs/${item.id}.png">
      <span>${name(item)}<small>${amount(item)}</small></span>
      <b>${done(item)?'✓':'›'}</b>
    </button>`).join('') || `<p>${t('ມື້ພັກ','Rest day')}</p>`;
}
function detail(item){
  const image = item.id === 'treadmill-walking'
    ? 'assets/thumbs/treadmill-walking.png'
    : `assets/gifs/${item.id}.gif`;
  selected=item;
  $('#name').textContent=name(item);
  $('#close').setAttribute('aria-label',t('ປິດ','Close'));
  const rest=(label,seconds)=>`<button data-time="${seconds}">${label} · ${units(seconds+' sec')}</button>`;
  $('section').innerHTML=`
    <img src="${image}" alt="${name(item)}">
    <ol>${steps[item.id][lao ? "lo" : "en"].map(step=>`<li>${step}</li>`).join("")}</ol>
    <strong>${amount(item)}</strong>
    ${item.sets?`<p>${t('ນ້ຳໜັກເລີ່ມຕົ້ນ','Starting weight')} · ${units(item.weight)}</p>
    ${rest(t('ພັກລະຫວ່າງເຊັດ','Between sets'),item.setRest)}
    ${rest(t('ພັກກ່ອນທ່າຕໍ່ໄປ','Before next exercise'),item.nextRest)}
    <button id="stop" hidden></button>`:''}
    <button id="done">${done(item)?t('ຍົກເລີກການໝາຍ','Undo completion'):t('ສຳເລັດ','Done')}</button>
    <small>${t('ພາບປະກອບເທົ່ານັ້ນ','Illustration only')}</small>`;
  dialog.showModal();
  dialog.scrollTop=0;
}
main.onclick=e=>{
  const row=e.target.closest('.row');
  if(row) detail(items[row.dataset.index]);
};
$('#lang').onclick=()=>{
  lao=!lao;
  save('language',t('lo','en'));
  render();
};
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{clearInterval(timer);$('section').replaceChildren()};
$('section').onclick=e=>{
  const btn=e.target;
  if(btn.id==='done'){
    const data=progress();
    const ids=new Set(data[day.key]);
    if(!ids.delete(selected.id))ids.add(selected.id);
    data[day.key]=[...ids];
    save(week(),JSON.stringify(data));
    render();
  }else if(btn.id==='stop'){
    clearInterval(timer);
    btn.hidden=true;
  }else if(btn.dataset.time){
    clearInterval(timer);
    const end=Date.now()+1000*Number(btn.dataset.time);
    const stop=$('#stop');
    stop.hidden=false;
    function tick(){
      const s=Math.ceil((end-Date.now())/1000);
      stop.textContent=s>0?units(s+' sec')+' · '+t('ຢຸດ','Stop'):t('ພ້ອມ','Ready');
      if(s<=0)clearInterval(timer);
    }
    tick();
    timer=setInterval(tick,250);
  }
};
window.onhashchange=()=>{render(); window.scrollTo(0,0)};
render();
