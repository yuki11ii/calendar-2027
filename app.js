const themes=[
 // Paper hues are actual representative pixels of significant CIELAB color clusters in the originals.
 // Text and accent colors retain at least 4.5:1 contrast against each paper hue.
 {paper:'#CC7460',ink:'#2B1713',accent:'#3F0F13',layout:'left',type:'bold',photoCol:'1.40fr',calendarCol:'1fr',motif:'gather'}, // warm wall / ceiling, 26%
 {paper:'#232019',ink:'#F3E4DF',accent:'#DAB791',layout:'left',type:'quiet',photoCol:'.94fr',calendarCol:'1.10fr',motif:'tea'}, // tea table and shadows, 32%
 {paper:'#3262AC',ink:'#F6F4ED',accent:'#FFE4A5',layout:'left',type:'bold',photoCol:'1.44fr',calendarCol:'1fr',motif:'mountain'}, // sky, 38%
 {paper:'#4D5D98',ink:'#F7F1F4',accent:'#FAD2DF',layout:'left',type:'fine',photoCol:'1fr',calendarCol:'1.07fr',motif:'dusk'}, // dusk sky, 40%
 {paper:'#212526',ink:'#F4F0E3',accent:'#C7D9B6',layout:'right',type:'quiet',photoCol:'1.30fr',calendarCol:'1fr',motif:'rabbit'}, // charcoal background, 26%
 {paper:'#BEAEA1',ink:'#2B2521',accent:'#203D4C',layout:'right',type:'bold',photoCol:'1fr',calendarCol:'1.05fr',motif:'roof'}, // earthen wall, 15%
 {paper:'#D18585',ink:'#2D2528',accent:'#492435',layout:'left',type:'fine',photoCol:'1.0fr',calendarCol:'1.05fr',motif:'blossom'}, // pink blossoms, 10%
 {paper:'#A9D3F9',ink:'#203A46',accent:'#234A37',layout:'left',type:'quiet',photoCol:'1.28fr',calendarCol:'1fr',motif:'orange'}, // sky, 24%
 {paper:'#5F452A',ink:'#F8F1E7',accent:'#FFDBA9',layout:'right',type:'fine',photoCol:'1fr',calendarCol:'1.05fr',motif:'field'}, // field / trees, 23%
 {paper:'#30302E',ink:'#F0EDE7',accent:'#B5D9F5',layout:'left',type:'quiet',photoCol:'1fr',calendarCol:'1.05fr',motif:'light'}, // room / roof, 24%
 {paper:'#D4A27F',ink:'#3A2D24',accent:'#682D15',layout:'left',type:'bold',photoCol:'1fr',calendarCol:'1.05fr',motif:'plane'}, // orange sky, 25%
 {paper:'#713626',ink:'#FFF1DE',accent:'#F8C68B',layout:'right',type:'fine',photoCol:'1fr',calendarCol:'1.05fr',motif:'boat'} // copper water, 15%
];
const motifs={
 gather:'<circle cx="60" cy="28" r="8"/><circle cx="35" cy="39" r="7"/><circle cx="85" cy="39" r="7"/><path d="M42 70V62a18 18 0 0 1 36 0v8M17 81V66a18 18 0 0 1 20-18M103 81V66a18 18 0 0 0-20-18M17 81H103"/>',
 tea:'<path d="M22 104C47 85 60 57 77 25M56 70C34 69 14 53 12 26C35 27 57 40 56 70Z M56 70C44 55 31 41 22 35M66 51C61 31 74 13 106 9C105 34 88 51 66 51Z M66 51C78 36 83 21 94 16M45 84C58 66 82 59 105 66C92 87 69 96 45 84Z M45 84C63 79 80 74 95 69"/>',
 mountain:'<path d="M11 77 39 42 57 62 76 25 109 77M68 39 76 25 86 41M9 85C25 79 37 91 56 85S89 78 111 85M23 97C41 91 55 103 76 95"/>',
 dusk:'<circle cx="66" cy="48" r="20"/><path d="M10 73C27 70 40 62 59 68S91 74 110 64M27 86H97M43 97H81"/>',
 rabbit:'<path d="M38 61C22 43 23 14 35 13C43 12 48 32 48 49M67 49C70 29 82 10 91 15C100 21 89 47 76 63M37 60C21 73 28 99 59 101C90 102 100 76 77 60C65 51 49 51 37 60Z"/><circle cx="47" cy="77" r="1.7" fill="currentColor" stroke="none"/><circle cx="70" cy="77" r="1.7" fill="currentColor" stroke="none"/><path d="M55 86 59 89 63 86"/>',
 roof:'<path d="M9 54C36 47 52 28 67 21C79 33 93 41 112 44M23 52V91H93V47M15 57 65 34 106 49M70 56H87V79H70ZM78 79V89M78 52V56"/>',
 blossom:'<path d="M28 105C44 94 52 77 60 57M43 89C30 89 19 82 16 70C32 71 42 79 43 89ZM43 89 24 77M51 81C59 75 73 72 87 79C77 92 62 93 51 81ZM51 81 77 81"/><g stroke-width="1.5"><path d="M60 42C51 39 45 30 47 22C49 12 60 10 66 16C73 23 71 34 64 42"/><path d="M60 42C51 39 45 30 47 22C49 12 60 10 66 16C73 23 71 34 64 42" transform="rotate(72 62 45)"/><path d="M60 42C51 39 45 30 47 22C49 12 60 10 66 16C73 23 71 34 64 42" transform="rotate(144 62 45)"/><path d="M60 42C51 39 45 30 47 22C49 12 60 10 66 16C73 23 71 34 64 42" transform="rotate(216 62 45)"/><path d="M60 42C51 39 45 30 47 22C49 12 60 10 66 16C73 23 71 34 64 42" transform="rotate(288 62 45)"/><circle cx="62" cy="45" r="4"/><circle cx="62" cy="45" r="1.3" fill="currentColor" stroke="none"/></g>',
 orange:'<path d="M29 19C45 42 61 53 80 68M47 36C25 42 10 33 6 16C24 10 39 17 47 36M48 36C52 17 65 9 83 14C81 31 67 38 48 36M72 57C82 40 98 37 111 46C105 60 88 66 72 57"/><circle cx="48" cy="68" r="16"/><circle cx="83" cy="89" r="18"/><path d="M48 52V46M83 71 80 66"/>',
 field:'<circle cx="84" cy="32" r="13"/><path d="M9 55C35 43 56 47 77 56S101 65 113 59M8 73C32 60 56 62 82 76S102 81 113 78M8 90C38 75 55 83 71 96M42 105C63 90 91 88 111 96"/>',
 light:'<path d="M23 22H60V63H23ZM41.5 22V63M23 42.5H60M61 23 108 68M61 63 108 107M61 43 108 87"/>',
 plane:'<path d="M11 70 52 59 65 24C67 20 73 21 73 26L70 56 106 49 112 53 70 68 64 88 80 96 78 100 60 95 48 106 44 104 48 80 51 72 11 75Z"/>',
 boat:'<path d="M25 67H96L87 77H35ZM58 67V37L33 62H58M63 40 83 62H63M12 88C23 83 32 93 45 88S69 83 82 88 102 90 111 86M28 99C41 94 49 104 61 99S83 96 96 99"/>'
};
const works=[
 {title:'集体合影',name:'',ratio:4081/2702,layout:'left',type:'bold',accent:'#982b24',photoCol:'1.45fr',calendarCol:'1fr'},
 {title:'一盏茶',name:'杨洁',ratio:1279/1920,layout:'right',type:'quiet',accent:'#976338',photoCol:'1.03fr',calendarCol:'1.1fr'},
 {title:'山湖',name:'周崇英',ratio:2275/1279,layout:'folio-right',type:'bold',accent:'#275e80',photoCol:'1.48fr',calendarCol:'1fr'},
 {title:'暮色',name:'陈燕',ratio:3024/4032,layout:'left',type:'fine',accent:'#77658f',photoCol:'1.05fr',calendarCol:'1fr'},
 {title:'茶与玩偶',name:'龙琴',ratio:1492/996,layout:'folio-left',type:'quiet',accent:'#4d6c55',photoCol:'1.36fr',calendarCol:'1fr'},
 {title:'老屋',name:'叶成林',ratio:1280/1706,layout:'right',type:'bold',accent:'#417a9a',photoCol:'1.07fr',calendarCol:'1fr'},
 {title:'花影',name:'王志强',ratio:1279/1616,layout:'left',type:'fine',accent:'#a35d73',photoCol:'1.08fr',calendarCol:'1fr'},
 {title:'柑橘',name:'谢洪兰',ratio:1706/1280,layout:'folio-right',type:'quiet',accent:'#386f86',photoCol:'1.25fr',calendarCol:'1fr'},
 {title:'田野夕照',name:'吴婷',ratio:2338/3508,layout:'right',type:'fine',accent:'#b76f39',photoCol:'1fr',calendarCol:'1.05fr'},
 {title:'窗边光影',name:'钟思翔',ratio:960/1280,layout:'left',type:'quiet',accent:'#346c8c',photoCol:'1.02fr',calendarCol:'1fr'},
 {title:'夕阳与飞机',name:'小白老师',ratio:1308/1744,layout:'left',type:'bold',accent:'#c3632a',photoCol:'1.05fr',calendarCol:'1fr'},
 {title:'金色水面',name:'朱密玲',ratio:1238/1856,layout:'right',type:'fine',accent:'#a9562e',photoCol:'1fr',calendarCol:'1.09fr'}
];
works.forEach((w,i)=>Object.assign(w,themes[i]));
const english=['January','February','March','April','May','June','July','August','September','October','November','December'];
const chinese=['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'];
const wk=['日','一','二','三','四','五','六'];
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,'0');
const cnNow=()=>{const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());return Object.fromEntries(p.filter(x=>x.type!=='literal').map(x=>[x.type,+x.value]));};
const embedded=JSON.parse($('embedded-photos').textContent||'[]');
const sources=works.map((w,i)=>embedded[i]||'photos/'+pad(i+1)+'.jpg');
// Lightweight, color-corrected copies for the calendar; originals remain available for the lightbox and exports.
const displaySources=works.map((w,i)=>embedded[i]||([5,6,7].includes(i)?sources[i]:'photos/'+pad(i+1)+'-preview.webp'));
const readyPhotos=new Map();
function warmPhoto(i){
 if(i<0||i>=works.length)return Promise.resolve(null);
 if(readyPhotos.has(i))return readyPhotos.get(i);
 const task=(async()=>{
  for(const src of [...new Set([displaySources[i],sources[i]])]){
   const img=new Image();img.src=src;
   try{await img.decode();return img}catch(e){}
  }
  readyPhotos.delete(i);return null;
 })();
 readyPhotos.set(i,task);return task;
}
function warmNeighbors(i){
 warmPhoto(i+1);warmPhoto(i-1);
}
function warmRemaining(i){
 const order=works.map((_,j)=>j).filter(j=>j!==i).sort((a,b)=>Math.abs(a-i)-Math.abs(b-i));
 let queue=Promise.resolve();
 for(const j of order)queue=queue.then(()=>warmPhoto(j));
}

let month=0,switching=false,touchX=0,touchY=0,lastSwipe=0;
const credit=i=>works[i].name?works[i].name+'摄':'';
const fromHash=()=>{const n=Number(location.hash.replace('#',''));return n>=1&&n<=12?n-1:null};
const current=cnNow();month=fromHash()??(current.year===2027?current.month-1:0);
function setLayout(w,ratio=w.ratio){const book=$('book');book.dataset.layout=w.layout;book.dataset.type=w.type;book.dataset.orientation=ratio>1?'landscape':'portrait';book.dataset.month=String(works.indexOf(w)+1);const vars={'--ratio':ratio,'--accent':w.accent,'--photo-col':w.photoCol,'--calendar-col':w.calendarCol};Object.entries(vars).forEach(([k,v])=>book.style.setProperty(k,String(v)));for(const k of ['paper','ink','accent'])document.documentElement.style.setProperty('--'+k,w[k]);document.querySelector('meta[name=theme-color]').setAttribute('content',w.paper);const mark=$('month-motif');if(mark)mark.innerHTML='<g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none">'+motifs[w.motif]+'</g>'}
function renderPhoto(){const i=month,photo=$('photo'),w=works[i];$('credit').textContent=credit(i);$('credit').hidden=!credit(i);photo.alt=w.title;$('photo-view').setAttribute('aria-label','查看'+(i+1)+'月完整照片');photo.onload=()=>{if(month===i&&photo.naturalWidth&&photo.naturalHeight)setLayout(w,photo.naturalWidth/photo.naturalHeight)};photo.onerror=()=>{if(month===i&&photo.getAttribute('src')!==sources[i])photo.src=sources[i];else if(month===i)photo.alt='图片未能载入，请重新打开日历文件'};photo.src=displaySources[i];warmNeighbors(i)}
function showDay(x){const year=(x.m===1||x.m===2&&x.d<6)?'丙午年':'丁未年';$('date-title').textContent=x.m+'月'+x.d+'日';$('date-detail').textContent='星期'+wk[x.weekday]+' · 农历'+year+x.lunarMonth+x.lunarDay+(x.festival?' · '+x.festival:'')+(x.term?' · '+x.term:'');$('date-dialog').showModal()}
function renderDays(){const ds=calendar[month],grid=$('days');grid.replaceChildren();grid.setAttribute('aria-label','2027年'+(month+1)+'月');const start=(ds[0].weekday+6)%7;document.querySelector(".calendar-spread").style.setProperty("--weeks",Math.ceil((start+ds.length)/7));for(let i=0;i<start;i++)grid.append(document.createElement('span'));for(const x of ds){
 const b=document.createElement('button');b.type='button';b.className='day'+(x.weekday===0||x.weekday===6?' weekend':'')+(current.year===2027&&current.month===x.m&&current.day===x.d?' current':'');b.setAttribute('role','gridcell');b.setAttribute('aria-label',x.m+'月'+x.d+'日 星期'+wk[x.weekday]+' 农历'+x.lunarMonth+x.lunarDay+' '+x.festival+' '+x.term);
 const num=document.createElement('span');num.className='solar';num.textContent=x.d;b.append(num);
 const labels=[x.festival,x.term].filter(Boolean).map(s=>s.replace('小年（北方）','小年'));const label=document.createElement('span');label.className='day-label'+(labels.length?' event':'');
 if(labels.length>1){label.classList.add('roll');const track=document.createElement('span');track.className='roll-track';track.setAttribute('aria-hidden','true');for(const text of [...labels,labels[0]]){const line=document.createElement('span');line.textContent=text;track.append(line)}label.append(track)}else{label.textContent=labels[0]||x.lunar}
 b.append(label);b.onclick=()=>showDay(x);grid.append(b)
}}
function renderIndex(){const nav=$('month-index');if(!nav.children.length){for(let i=0;i<12;i++){const b=document.createElement('button');b.type='button';b.title=chinese[i];b.setAttribute('aria-label','查看'+chinese[i]);b.append(document.createElement('span'));b.onclick=()=>go(i);nav.append(b)}}Array.from(nav.children).forEach((b,i)=>b.setAttribute('aria-current',i===month?'true':'false'))}

function updatePageTurn(){const prev=$('prev-month'),next=$('next-month');prev.disabled=month===0;next.disabled=month===11;prev.title=month===0?'已经是第一个月':'查看'+chinese[month-1];next.title=month===11?'已经是最后一个月':'查看'+chinese[month+1];}
$('prev-month').onclick=()=>go(month-1);$('next-month').onclick=()=>go(month+1);

function render(){const w=works[month];setLayout(w);$('english').textContent=english[month];$('month-number').textContent=pad(month+1);$('month-chinese').textContent=chinese[month];renderPhoto();renderDays();renderIndex();updatePageTurn();document.title=(month+1)+'月 · 2027摄影日历'}
async function go(i){if(i<0||i>11||i===month||switching)return;switching=true;await warmPhoto(i);const book=$('book');book.style.setProperty('--turn-x',i>month?'-13px':'13px');book.classList.add('turning');const change=()=>{month=i;history.replaceState(null,'','#'+(i+1));render();book.classList.remove('turning');switching=false};if(matchMedia('(prefers-reduced-motion: reduce)').matches)change();else setTimeout(change,160)}
function gallery(){const grid=$('gallery-grid');grid.replaceChildren();works.forEach((w,i)=>{const b=document.createElement('button');b.className='gallery-card';const img=document.createElement('img');img.src=displaySources[i];img.alt=w.title;img.onerror=()=>{if(img.getAttribute('src')!==sources[i])img.src=sources[i]};b.append(img);const label=document.createElement('span');label.textContent=pad(i+1)+'月';b.append(label);if(credit(i)){const c=document.createElement('small');c.textContent=credit(i);b.append(c)}b.onclick=()=>{$('gallery').close();go(i)};grid.append(b)});$('gallery').showModal()}
const dataUrl=blob=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(blob)});
async function exportHtml(){const button=$('export-html');button.disabled=true;const original=button.textContent;button.textContent='生成中…';try{const imgs=await Promise.all(sources.map(async src=>{if(src.startsWith('data:'))return src;const r=await fetch(src);if(!r.ok)throw Error('原图尚未载入');return dataUrl(await r.blob())}));const root=document.documentElement.cloneNode(true);root.querySelector('#embedded-photos').textContent=JSON.stringify(imgs);for(const id of ['days','weekdays','gallery-grid','month-index'])root.querySelector('#'+id).replaceChildren();root.querySelectorAll('dialog[open]').forEach(x=>x.removeAttribute('open'));root.querySelector('#photo').removeAttribute('src');root.querySelector('#large-photo').removeAttribute('src');root.querySelector('#export-html').disabled=false;root.querySelector('#export-html').textContent=original;const css=root.querySelector('link[rel=stylesheet]');if(css){const r=await fetch(css.getAttribute('href'));const style=document.createElement('style');style.textContent=await r.text();css.replaceWith(style)}for(const s of root.querySelectorAll('script[src]')){const r=await fetch(s.getAttribute('src'));s.textContent=await r.text();s.removeAttribute('src')}const blob=new Blob(['<!doctype html>\n',root.outerHTML],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='2027摄影日历.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}catch(e){alert(e.message)}finally{button.disabled=false;button.textContent=original}}
$('export-html').onclick=exportHtml;
$('photo-view').onclick=()=>{if(Date.now()-lastSwipe<400)return;$('large-photo').src=sources[month];$('lightbox-label').textContent=(month+1)+'月'+(credit(month)?' · '+credit(month):'');$('lightbox').showModal()};
$('overview').onclick=gallery;$('print').onclick=()=>{$('gallery').close();window.print()};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close());document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.ctrlKey||e.altKey||e.metaKey||['INPUT','TEXTAREA'].includes(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();go(month+1)}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();go(month-1)}});
$('book').addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY},{passive:true});$('book').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5){lastSwipe=Date.now();go(month+(dx<0?1:-1))}},{passive:true});window.addEventListener('hashchange',()=>{const n=fromHash();if(n!==null)go(n)});
['一','二','三','四','五','六','日'].forEach(w=>{const s=document.createElement('span');s.textContent=w;$('weekdays').append(s)});render();warmPhoto(month).then(()=>warmRemaining(month));
requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.add("calendar-ready")));
