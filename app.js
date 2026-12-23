'use strict';
const KEY = 'so-tay-v1';
const MOODS = [['😄','Rất vui'],['🙂','Vui'],['😐','Bình thường'],['😔','Buồn'],['😤','Bực']];
const CATS = { an:['🍜','Ăn uống'], dilai:['🛵','Đi lại'], nha:['🏠','Nhà cửa'], muasam:['🛍️','Mua sắm'], hoc:['📚','Học tập'], suckhoe:['💊','Sức khoẻ'], vui:['🎬','Giải trí'], khac:['📦','Khác'] };
const EMO = ['💧','🏃','📖','😴','🧘','🥗','💊','✍️','🧹','🌱'];
const WD = ['T2','T3','T4','T5','T6','T7','CN'];
const TABS = [
  ['shelf','Kệ sổ','<path d="M4 4h4v14H4zM8 4h4v14H8zM13.5 5l3.8-1 3.4 13.5-3.8 1zM3 21h18"/>'],
  ['today','Hôm nay','<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>'],
  ['habits','Thói quen','<rect x="3" y="3" width="18" height="18" rx="5"/><path d="m8 12 3 3 5-6"/>'],
  ['money','Chi tiêu','<path d="M20 7H5a2 2 0 0 1 0-4h13v4M3 5v14a2 2 0 0 0 2 2h15V7M16 14h.01"/>'],
  ['cal','Lịch','<rect x="3" y="4" width="18" height="17" rx="4"/><path d="M8 2v4M16 2v4M3 10h18"/>']
];
const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I = { gear:svg('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>'), left:svg('<path d="m15 5-7 7 7 7"/>'), right:svg('<path d="m9 5 7 7-7 7"/>'), tick:svg('<path d="m5 12 5 5 9-10"/>'), eye:svg('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'), off:svg('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM4 4l16 16"/>'), close:svg('<path d="M6 6l12 12M18 6 6 18"/>') };
Object.assign(I, { find:svg('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'), more:svg('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.5"/>'), mark:svg('<path d="M6 3h12v18l-6-5-6 5Z"/>'), plus:svg('<path d="M12 5v14M5 12h14"/>'), box:svg('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>'), smile:svg('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.2 2 3.5 2 3.5-2 3.5-2M9 9.5h.01M15 9.5h.01"/>'), note:svg('<path d="M4 4h16v10l-6 6H4ZM20 14h-6v6"/>') });
const COLORS = { do:['Đỏ','#8c2f39'], cam:['Cam','#b5622e'], vang:['Vàng','#c29a2b'], reu:['Rêu','#5f7038'], ngoc:['Ngọc','#1f6b68'], lam:['Lam','#2c4a78'], tim:['Tím','#5b3a70'], nau:['Nâu','#6b4a35'], hong:['Hồng','#c0727f'] };
const PAPERS = [['line','Kẻ dòng'],['grid','Kẻ ô'],['dot','Chấm bi'],['plain','Trơn']];
// Ma trận 4 ô: [tên, màu]
const QUAD = [['Quan trọng và gấp','#c2492f'],['Quan trọng','#33709c'],['Gấp','#c08a1e'],['Để sau','#8b7b6b']];
const WALLS = { giay:['Giấy kem','#efe3cc','#fffaf0','#2d231c','#6b5b4d'], dem:['Đêm','#1d1a22','#2f2b36','#f5ecdd','#b9afbf'], rung:['Xanh rêu','#48604f','#33473a','#fbf3e2','#c6d3c6'], hoang:['Hoàng hôn','#b9654a','#7d3b33','#fff3e2','#f0c9b4'] };
const NOTES = ['#ffe58a','#cfe8c6','#ffd0c9','#cfe3f5'];
const TPL = [
  ['Trang trống',''],
  ['Việc cần làm','Việc cần làm\n☐ \n☐ \n☐ \n☐ '],
  ['Kế hoạch ngày','Kế hoạch hôm nay\nQuan trọng nhất: \n\nSáng\n☐ \nChiều\n☐ \nTối\n☐ '],
  ['Kế hoạch tuần','Kế hoạch tuần\nThứ Hai: \nThứ Ba: \nThứ Tư: \nThứ Năm: \nThứ Sáu: \nThứ Bảy: \nChủ Nhật: '],
  ['Đi chợ','Đi chợ\n☐ Rau\n☐ Thịt, cá\n☐ Trứng\n☐ Trái cây\n☐ '],
  ['Đồ mang theo','Đồ mang theo\n☐ Giấy tờ\n☐ Sạc điện thoại\n☐ Quần áo\n☐ Thuốc\n☐ '],
  ['Công thức nấu ăn','Món: \n\nNguyên liệu\n☐ \n☐ \n\nCách làm\n1. \n2. \n3. '],
  ['Ghi chú cuộc họp','Cuộc họp: \nNgười tham gia: \n\nNội dung\n- \n\nViệc cần làm tiếp\n☐ '],
  ['Nhật ký chuyến đi','Chuyến đi: \nThời tiết: \n\nĐiều đáng nhớ\n- \n\nĐã ăn\n- ']
];
/* Hình tự vẽ: mèo mướp và nhãn dán */
const K = '#3b2a20';
const cat = (face, extra='') => `<svg viewBox="0 0 80 84" class="art" aria-hidden="true"><g stroke="${K}" stroke-width="2.4"><path d="M58 70c14 2 16-12 9-16" fill="none"/><path d="M24 50c-6 10-7 28-2 28h36c5 0 4-18-2-28Z" fill="#fff8ea"/><path d="M17 30 16 9l15 9a30 30 0 0 1 18 0l15-9-1 21c4 14-6 25-23 25S13 44 17 30Z" fill="#fff8ea"/></g><path d="M17.500 28 16.800 11l13 8c-2 6-6 9-12.300 9ZM36 17h8l-4 9Z" fill="#e79a4e" stroke="none"/><g stroke="${K}" stroke-width="2.2">${face}<path d="m38 40 2 2 2-2M40 42c-1 4-5 4-6 1M40 42c1 4 5 4 6 1M10 38l9 2M70 38l-9 2" /></g><g fill="#f3a9a0" stroke="none"><circle cx="25" cy="42" r="3.500"/><circle cx="55" cy="42" r="3.500"/></g>${extra}</svg>`;
const open2 = '<path d="M30 34v3M50 34v3" stroke-width="4"/>', shut = '<path d="M27 36c2 2 5 2 7 0M46 36c2 2 5 2 7 0"/>', glad = '<path d="M27 37c1-4 6-4 7 0M46 37c1-4 6-4 7 0"/>';
const art = (b,vb='0 0 80 80') => `<svg viewBox="${vb}" class="art" aria-hidden="true">${b}</svg>`;
const ST = {
  meo:['Mèo chào',cat(open2)],
  meovui:['Mèo vui',cat(glad,`<path d="M40 70c-10-6-9-13-4-13 2 0 4 2 4 3 0-1 2-3 4-3 5 0 6 7-4 13Z" fill="#d9583f" stroke="${K}" stroke-width="2"/>`)],
  meongu:['Mèo ngủ',cat(shut,`<path d="M66 6h8l-8 9h8M57 1h5l-5 6h5" stroke="${K}" stroke-width="2"/>`)],
  meodoc:['Mèo đọc sách',cat(shut,`<path d="M22 60q9-3 18 2 9-5 18-2v15q-9-3-18 2-9-5-18-2ZM40 62v15" fill="#5f8fb8" stroke="${K}" stroke-width="2.200"/>`)],
  nang:['Mặt trời',art('<g stroke="#d9683a" stroke-width="5"><circle cx="40" cy="40" r="14" fill="#f5b83d"/><path d="M40 8v9M40 63v9M8 40h9M63 40h9M17 17l7 7M56 56l7 7M17 63l7-7M56 24l7-7"/></g>')],
  hoa:['Bông hoa',art(`<g stroke="${K}" stroke-width="2.400"><path d="M40 44v30M40 66c8 0 12-4 13-10-8 0-12 3-13 10Z" fill="#7fa65a"/><g fill="#e98a8a"><circle cx="40" cy="16" r="9"/><circle cx="54" cy="26" r="9"/><circle cx="49" cy="42" r="9"/><circle cx="31" cy="42" r="9"/><circle cx="26" cy="26" r="9"/></g><circle cx="40" cy="30" r="8" fill="#f5b83d"/></g>`)],
  sao:['Ngôi sao',art(`<path d="m40 8 9.500 20 22 3-16 15 4 22-19.500-11L20.500 68l4-22-16-15 22-3Z" fill="#f5b83d" stroke="${K}" stroke-width="2.600"/>`)],
  traitim:['Trái tim',art(`<path d="M40 70C10 50 8 32 14 22c7-10 21-8 26 4 5-12 19-14 26-4 6 10 4 28-26 48Z" fill="#d9583f" stroke="${K}" stroke-width="2.600"/>`)],
  tra:['Tách trà',art(`<g stroke="${K}" stroke-width="2.600"><path d="M58 40h6c10 0 8 18-8 17" fill="none"/><path d="M14 36h45c0 20-6 30-22 30S14 56 14 36Z" fill="#8fc7b5"/><path d="M28 28c-5-6 5-8 0-15M43 28c-5-6 5-8 0-15" fill="none"/></g>`)],
  bang:['Băng dính',art('<path d="m2 6 4-4h108l4 5-4 5 4 5-4 5H6l-4-5 4-5Z" fill="#e8b44a"/><path d="m8 18 10-12 10 12 10-12 10 12L58 6l10 12L78 6l10 12L98 6l10 12" stroke="#fff3cf" stroke-width="2.500"/>','0 0 120 24')],
  xong:['Dấu đã xong',art('<g stroke="#c2492f" stroke-width="3"><circle cx="40" cy="40" r="33"/><circle cx="40" cy="40" r="26" stroke-width="1.800"/><path d="m27 41 9 9 18-19" stroke-width="6"/></g>')],
  may:['Đám mây',art(`<path d="M22 60c-20 0-18-26 0-25 3-20 32-20 35 0 20-3 22 25 3 25Z" fill="#cfe3f5" stroke="${K}" stroke-width="2.600"/>`)]
};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);
const vnd = n => Math.round(n).toLocaleString('vi-VN') + 'đ';
let showMoney = false; // số tiền ẩn sẵn mỗi lần mở
const cash = n => showMoney ? vnd(n) : '••••••';
const eye = () => `<button class="icon" data-a="eye" aria-label="${showMoney?'Ẩn':'Hiện'} số tiền">${showMoney?I.eye:I.off}</button>`;

/* Ngày luôn tính theo giờ máy, dạng YYYY-MM-DD */
const pad = n => String(n).padStart(2,'0');
const key = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse = k => { const [y,m,d] = k.split('-').map(Number); return new Date(y,m-1,d); };
const add = (k,n) => { const d = parse(k); d.setDate(d.getDate()+n); return key(d); };
const today = () => key(new Date());
const long = k => { const s = parse(k).toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'long'}); return s[0].toUpperCase()+s.slice(1); };
const short = k => k===today() ? 'Hôm nay' : k===add(today(),-1) ? 'Hôm qua' : k===add(today(),1) ? 'Ngày mai' : parse(k).toLocaleDateString('vi-VN',{weekday:'short',day:'numeric',month:'numeric'});
const shiftMonth = (m,n) => { const [y,mo] = m.split('-').map(Number); return key(new Date(y,mo-1+n,1)).slice(0,7); };
const monthName = m => `Tháng ${+m.slice(5)}, ${m.slice(0,4)}`;

/* Dữ liệu */
const isDate = k => /^\d{4}-\d{2}-\d{2}$/.test(k) && key(parse(k)) === k;
const arr = x => Array.isArray(x) ? x : [];
const obj = x => x && typeof x==='object' && !Array.isArray(x) ? x : {};
const newBook = (name,color,paper) => ({id:uid(),name,color,paper,last:'',gone:false,pages:[]});
const lim = (n,a,b,d) => Number.isFinite(+n) ? Math.min(b,Math.max(a,+n)) : d;
const decos = x => arr(x).filter(d=>d&&(d.t==='n'||Object.hasOwn(ST,d.v))).map(d=>({id:String(d.id||uid()),t:d.t==='n'?'n':'s',v:String(d.v||''),x:lim(d.x,0,100,50),y:lim(d.y,0,20000,80),s:lim(d.s,.5,2.5,1),c:NOTES[d.c]?+d.c:0}));
const blankDay = () => ({mood:null,text:'',mark:false,deco:[]});
function clean(raw){ // kiểm tra mọi dữ liệu đọc vào, kể cả file sao lưu
  const r = obj(raw), s = { v:1, name:String(r.name||''), budget:Math.max(0,+r.budget||0), theme:['light','dark'].includes(r.theme)?r.theme:'auto', habits:[], log:{}, tx:[], days:{}, events:[], todos:[], books:[], matrix:!!r.matrix, wall:{style:Object.hasOwn(WALLS,obj(r.wall).style)?r.wall.style:'giay',tasks:['quad','list','none'].includes(obj(r.wall).tasks)?r.wall.tasks:'list',year:obj(r.wall).year!==false,month:obj(r.wall).month!==false,count:obj(r.wall).count!==false}, font:r.font==='print'?'print':'hand' };
  s.habits = arr(r.habits).filter(h=>h&&h.name).map(h=>({id:String(h.id||uid()),name:String(h.name),emoji:String(h.emoji||'🌱'),start:isDate(h.start)?h.start:today()}));
  s.tx = arr(r.tx).filter(t=>t&&+t.amount>0&&isDate(t.date)).map(t=>({id:String(t.id||uid()),type:t.type==='in'?'in':'out',amount:+t.amount,cat:Object.hasOwn(CATS,t.cat)?t.cat:'khac',note:String(t.note||''),date:t.date}));
  s.events = arr(r.events).filter(e=>e&&e.title&&isDate(e.date)).map(e=>({id:String(e.id||uid()),title:String(e.title),date:e.date,time:/^\d{2}:\d{2}$/.test(e.time)?e.time:'',repeat:['month','year'].includes(e.repeat)?e.repeat:'',count:!!e.count}));
  s.todos = arr(r.todos).filter(t=>t&&t.text&&isDate(t.date)).map(t=>({id:String(t.id||uid()),text:String(t.text),date:t.date,done:!!t.done,q:Number.isInteger(t.q)&&QUAD[t.q]?t.q:null,time:/^\d{2}:\d{2}$/.test(t.time)?t.time:''}));
  for (const [k,v] of Object.entries(obj(r.log))) if (isDate(k)) s.log[k] = arr(v).map(String);
  for (const [k,v] of Object.entries(obj(r.days))) if (isDate(k)) { const d=obj(v); s.days[k] = {mood:MOODS[d.mood]?+d.mood:null,text:String(d.text||''),mark:!!d.mark,deco:decos(d.deco)}; }
  s.books = arr(r.books).filter(b=>b&&b.id&&b.name).map(b=>({id:String(b.id),name:String(b.name),color:Object.hasOwn(COLORS,b.color)?b.color:'do',paper:PAPERS.some(p=>p[0]===b.paper)?b.paper:'line',last:String(b.last||''),gone:!!b.gone&&b.id!=='nk',pages:arr(b.pages).filter(p=>p&&isDate(p.date)).map(p=>({id:String(p.id||uid()),text:String(p.text||''),date:p.date,time:/^\d{2}:\d{2}$/.test(p.time)?p.time:'',mark:!!p.mark,deco:decos(p.deco)}))}));
  if (!Array.isArray(r.books)) s.books.push(newBook('Ghi chú','ngoc','line'),newBook('Kế hoạch','vang','grid'));
  if (!s.books.some(b=>b.id==='nk')) s.books.unshift({...newBook('Nhật ký','do','line'),id:'nk'});
  return s;
}
let S;
try { S = clean(JSON.parse(localStorage.getItem(KEY)) || {habits:[{id:'nuoc',name:'Uống đủ nước',emoji:'💧'},{id:'sach',name:'Đọc sách 15 phút',emoji:'📖'},{id:'ngu',name:'Ngủ trước 23 giờ',emoji:'😴'}]}); }
catch { S = clean({}); }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { toast('Không lưu được. Bộ nhớ trình duyệt đầy hoặc đang ở chế độ ẩn danh.'); return false; } }

let tab = 'shelf', from = 'shelf', pg = {b:'nk',k:today()}, day = today(), month = today().slice(0,7), week = 0, seen = today();
const done = (id,k) => (S.log[k]||[]).includes(id);
function streak(id){ let k = today(), n = 0; if (!done(id,k)) k = add(k,-1); while (done(id,k)) { n++; k = add(k,-1); } return n; }
/* Sổ và trang. Sổ "nk" là nhật ký: mỗi ngày một trang, nằm trong S.days */
const book = id => S.books.find(b=>b.id===id);
const has = p => !!p && !!(p.text.trim() || p.deco.length);
const dayPages = () => Object.keys(S.days).filter(k=>has(S.days[k])).sort();
const page = make => pg.b==='nk' ? S.days[pg.k] || (make ? S.days[pg.k] = blankDay() : blankDay()) : book(pg.b).pages.find(p=>p.id===pg.k);
const wroteOn = k => [...(has(S.days[k])?[['nk',k,S.days[k]]]:[]), ...S.books.filter(b=>!b.gone).flatMap(b=>b.pages.filter(p=>p.date===k&&has(p)).map(p=>[b.id,p.id,p]))];
const wrote = k => wroteOn(k).length>0;
function writeStreak(){ let k = today(), n = 0; if (!wrote(k)) k = add(k,-1); while (wrote(k)) { n++; k = add(k,-1); } return n; }
const allPages = () => [...dayPages().map(k=>['nk',k,S.days[k]]), ...S.books.filter(b=>!b.gone).flatMap(b=>b.pages.filter(has).map(p=>[b.id,p.id,p]))];
function addPage(b,text=''){ const d = new Date(), p = {id:uid(),text,date:today(),time:`${pad(d.getHours())}:${pad(d.getMinutes())}`,mark:false,deco:[]}; b.pages.push(p); return p.id; }
function openPage(b,k){
  const x = book(b);
  if (b==='nk') k ||= today();
  else { if (!x.pages.length) k = addPage(x); if (!x.pages.some(p=>p.id===k)) k = x.pages.some(p=>p.id===x.last) ? x.last : x.pages.at(-1).id; x.last = k; save(); }
  if ($('#sheet').open) $('#sheet').close();
  if (tab!=='page') { from = tab; history.pushState({page:1},''); }
  tab = 'page'; pg = {b,k}; render(true);
}
function stamps(){
  const pages = allPages(), best = S.habits.some(h=>streak(h.id)>=7), ws = writeStreak();
  return [['Trang đầu tiên','Viết một trang bất kỳ','meodoc',pages.length>0],['Ba ngày liền','Viết 3 ngày liên tiếp','nang',ws>=3],['Bảy ngày liền','Viết 7 ngày liên tiếp','sao',ws>=7],['Mười trang','Viết đủ 10 trang','tra',pages.length>=10],['Trang trí','Dán hình hoặc giấy nhớ','hoa',pages.some(p=>p[2].deco.length)],['Dấu trang','Đánh dấu một trang','traitim',pages.some(p=>p[2].mark)],['Giữ thói quen','Một thói quen đủ 7 ngày liền','xong',best],['Biết chi tiêu','Ghi 10 khoản chi tiêu','may',S.tx.length>=10],['Sổ của mình','Viết vào sổ khác nhật ký','meovui',pages.some(p=>p[0]!=='nk')]];
}
const lastDay = k => new Date(+k.slice(0,4),+k.slice(5,7),0).getDate();
// Ngày 29–31 tự lùi về ngày cuối của tháng ngắn hơn
const occurs = (e,k) => { if (!e.repeat || k<=e.date) return e.date===k; return (e.repeat==='month' || k.slice(5,7)===e.date.slice(5,7)) && +k.slice(8)===Math.min(+e.date.slice(8),lastDay(k)); };
const REP = {month:'Lặp lại hằng tháng',year:'Lặp lại hằng năm'};
const eventsOn = k => S.events.filter(e=>occurs(e,k)).sort((a,b)=>a.time.localeCompare(b.time));
function monthRate(){ // số lần đã làm / số lần cần làm, từ ngày bắt đầu đến hôm nay
  const t = today(), first = t.slice(0,8)+'01'; let need = 0, did = 0;
  for (const h of S.habits) for (let k = first; k<=t; k = add(k,1)) { const d = done(h.id,k); if (d) did++; if (d || k>=h.start) need++; }
  return need ? Math.round(did/need*100) : 0;
}
const sum = (l,type) => l.filter(t=>t.type===type).reduce((a,t)=>a+t.amount,0);

/* Thành phần giao diện */
const moodPick = (k,mini) => `<div class="moods ${mini?'mini':''}" role="group" aria-label="Cảm xúc">${MOODS.map(([e,n],i)=>`<button data-a="mood" data-k="${k}" data-i="${i}" aria-label="${n}" aria-pressed="${S.days[k]?.mood===i}"><b aria-hidden="true">${e}</b>${mini?'':n}</button>`).join('')}</div>`;
const eventRow = (e,k) => `<button class="row" data-a="event" data-id="${esc(e.id)}"><span class="grow">${esc(e.title)}<small>${k?short(k):''}${k&&e.time?', ':''}${e.time}${e.repeat?`${k||e.time?' · ':''}${REP[e.repeat]}`:''}</small></span></button>`;
const txRow = t => `<button class="row" data-a="tx" data-id="${esc(t.id)}"><span class="emo" aria-hidden="true">${t.type==='in'?'💰':CATS[t.cat][0]}</span><span class="grow">${esc(t.note||(t.type==='in'?'Thu nhập':CATS[t.cat][1]))}<small>${short(t.date)}</small></span><span class="num ${t.type}">${t.type==='in'?'+':'−'}${cash(t.amount)}</span></button>`;
const rank = (a,b) => (a.q??9)-(b.q??9) || a.date.localeCompare(b.date) || (a.time||'99').localeCompare(b.time||'99');
const todosOn = k => S.todos.filter(t=>t.date===k || (k===today() && !t.done && t.date<k)).sort(rank);
const openTodos = () => S.todos.filter(t=>!t.done).sort(rank);
// Lần tới của một ngày cần đếm; null nếu đã qua
const next = e => { if (e.date>=today()) return e.date; if (!e.repeat) return null; let k = today(); for (let i=0;i<367;i++,k=add(k,1)) if (occurs(e,k)) return k; return null; };
const daysTo = k => Math.round((parse(k)-parse(today()))/864e5);
const counts = () => S.events.filter(e=>e.count).map(e=>[e,next(e)]).filter(x=>x[1]).sort((a,b)=>a[1].localeCompare(b[1]));
const yearPart = () => { const y = +today().slice(0,4), all = Math.round((new Date(y+1,0,1)-new Date(y,0,1))/864e5), left = daysTo(`${y}-12-31`); return {y,left,pct:Math.floor((all-left)/all*100)}; };
const timeline = k => [...eventsOn(k).map(e=>[e.time,'event',e.id,e.title,e.repeat?REP[e.repeat]:'Lịch',false,'']), ...S.todos.filter(t=>t.date===k&&t.time).map(t=>[t.time,'todoform',t.id,t.text,'Việc cần làm',t.done,t.q==null?'':QUAD[t.q][1]])].sort((a,b)=>a[0].localeCompare(b[0]))
  .map(([tm,a,id,n,sub,d,c])=>`<button class="row tl ${d?'did':''}" data-a="${a}" data-id="${esc(id)}"><b>${tm||'Cả ngày'}</b><i style="${c?`background:${c}`:''}"></i><span class="grow"><span>${esc(n)}</span><small>${sub}</small></span></button>`).join('');
const quadItem = t => `<div class="qi"><button class="todo" data-a="todo" data-id="${esc(t.id)}" aria-pressed="${t.done}" aria-label="Xong: ${esc(t.text)}"><span class="tick">${I.tick}</span></button><button class="name" data-a="todoform" data-id="${esc(t.id)}">${esc(t.text)}${t.date!==today()||t.time?`<small>${t.date!==today()?short(t.date):''} ${t.time}</small>`:''}</button></div>`;
function matrix(){
  const l = S.todos.filter(t=>!t.done||t.date===today()).sort(rank), free = l.filter(t=>t.q==null);
  return `${free.length?`<div class="free"><b>Chưa xếp ô</b><p class="muted">Chạm vào tên việc để chọn ô.</p>${free.map(quadItem).join('')}</div>`:''}<div class="quad">${QUAD.map(([n,c],i)=>`<section style="--q:${c}"><header><h3>${n}</h3><button data-a="addquad" data-n="${i}" aria-label="Thêm việc vào ô ${n}">${I.plus}</button></header>${l.filter(t=>t.q===i).map(quadItem).join('')||'<p class="muted">Trống</p>'}</section>`).join('')}</div>`;
}
const todoBox = k => todosOn(k).map(t=>`<div class="row"><button class="todo" data-a="todo" data-id="${esc(t.id)}" aria-pressed="${t.done}" aria-label="Xong: ${esc(t.text)}"><span class="tick">${I.tick}</span></button><button class="grow name" data-a="todoform" data-id="${esc(t.id)}">${esc(t.text)}${t.date<k||t.time||t.q!=null?`<small>${[t.q!=null?`<i class="qd" style="background:${QUAD[t.q][1]}"></i>${QUAD[t.q][0]}`:'',t.time,t.date<k?`từ ${short(t.date).toLowerCase()}`:''].filter(Boolean).join(', ')}</small>`:''}</button>${!t.done&&t.date<=today()&&k===today()?`<button class="link" data-a="later" data-id="${esc(t.id)}">Để mai</button>`:''}</div>`).join('') +
  `<form class="quick" data-k="${k}"><input name="text" maxlength="160" autocomplete="off" enterkeyhint="done" aria-label="Việc mới" placeholder="Thêm việc cần làm"><button class="btn alt">Thêm</button></form>`;
const monthNav = () => `<div class="monthnav"><button class="icon" data-a="month" data-n="-1" aria-label="Tháng trước">${I.left}</button><h2>${monthName(month)}</h2><button class="icon" data-a="month" data-n="1" aria-label="Tháng sau">${I.right}</button></div>`;
const gear = `<button class="icon" data-a="settings" aria-label="Cài đặt">${I.gear}</button>`;
const header = (t,sub='') => `<header class="top"><div><h1>${t}</h1>${sub?`<p class="muted">${sub}</p>`:''}</div>${gear}</header>`;

const preview = p => { const t = p.text.trim().replace(/\s+/g,' ') || (p.deco.length?'Trang trang trí':'Trang trống'); return esc(t.slice(0,90))+(t.length>90?'…':''); };
const pageRow = ([b,k,p]) => `<button class="row" data-a="goto" data-b="${esc(b)}" data-k="${esc(k)}"><i class="cover" style="background:${COLORS[book(b).color][1]}"></i><span class="grow">${preview(p)}<small>${esc(book(b).name)}, ${short(b==='nk'?k:p.date).toLowerCase()}${p.mark?' · Đã đánh dấu':''}</small></span></button>`;
const hash = s => [...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const spine = b => { const h = hash(b.id); return {w:50+h%17, h:150+(h>>4)%34, html(){ return `<button class="spine" data-a="goto" data-b="${esc(b.id)}" aria-label="Mở sổ ${esc(b.name)}" style="width:${this.w}px;height:${this.h}px;--c:${COLORS[b.color][1]}"><span>${esc(b.name)}</span></button>`; }}; };
const decoItem = d => `<button class="deco ${d.t==='n'?'sticky':''}" data-a="deco" data-id="${esc(d.id)}" style="left:${d.x}%;top:${d.y}px;--s:${d.s};--n:${NOTES[d.c]}" aria-label="${d.t==='n'?'Giấy nhớ: '+esc(d.v):ST[d.v][0]}">${d.t==='n'?esc(d.v):ST[d.v][1]}</button>`;

const V = {
  shelf(){
    const k = today(), room = Math.min(640,innerWidth)-32-20, rows = [[]]; let w = 0;
    for (const b of S.books.filter(b=>!b.gone)) { const x = spine(b); if (w+x.w+3>room) { rows.push([]); w = 0; } rows.at(-1).push(x.html()); w += x.w+3; }
    if (w+58>room) { rows.push([]); w = 0; } rows.at(-1).push(`<button class="spine ghost" data-a="bookform" aria-label="Thêm sổ mới">${I.plus}<span>Sổ mới</span></button>`); w += 58;
    const pet = `<button class="pet" data-a="pet" aria-label="Mèo">${ST[new Date().getHours()>=22||new Date().getHours()<6?'meongu':wrote(k)?'meovui':'meo'][1]}</button>`;
    if (w+84>room) rows.push([]); rows.at(-1).push(pet);
    const mon = add(k,-((parse(k).getDay()+6)%7)), n = writeStreak(), st = stamps(), [wd,...rest] = long(k).split(', ');
    const recent = allPages().map(p=>[p[0]==='nk'?p[1]+' 99':p[2].date+' '+p[2].time,p]).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,3).map(x=>x[1]);
    return `<header class="top"><div><p class="wd">${wd}</p><h1>${rest.join(', ')}</h1></div><div class="acts"><button class="icon" data-a="search" aria-label="Tìm trong sổ">${I.find}</button>${gear}</div></header>
    <div class="shelves">${rows.map(x=>`<div class="shelf">${x.join('')}</div>`).join('')}</div>
    <button class="btn" data-a="write">${has(S.days[k])?'Viết tiếp nhật ký hôm nay':'Viết nhật ký hôm nay'}</button>
    <section class="card" style="margin-top:16px"><div class="head"><h2>Tuần này</h2><button class="link" data-a="album">Sổ tem ${st.filter(x=>x[3]).length}/${st.length}</button></div>
    <div class="inks">${WD.map((d,i)=>{ const x = add(mon,i), y = wrote(x); return `<span class="${x===k?'now':''}">${d}<i class="${y?'on':''}" role="img" aria-label="${y?'Đã viết':'Chưa viết'}">${y?I.tick:''}</i></span>`; }).join('')}</div><p class="muted">${n>1?`Bạn đã viết ${n} ngày liên tiếp.`:wrote(k)?'Hôm nay bạn đã viết rồi.':'Hôm nay bạn chưa viết gì.'}</p></section>
    ${recent.length?`<section class="card"><div class="head"><h2>Viết gần đây</h2></div>${recent.map(pageRow).join('')}</section>`:''}`;
  },
  page(){
    const b = book(pg.b), nk = pg.b==='nk', p = page(), i = nk?0:b.pages.indexOf(p), last = nk ? pg.k>=today() : i===b.pages.length-1;
    return `<header class="bar2"><button class="icon" data-a="back" aria-label="Đóng sổ">${I.close}</button><div><h1>${esc(b.name)}</h1><p class="muted">${nk?short(pg.k):`Trang ${i+1} / ${b.pages.length}`}</p></div><button class="icon ${p.mark?'on':''}" data-a="mark" aria-pressed="${p.mark}" aria-label="Đánh dấu trang">${I.mark}</button><button class="icon" data-a="bookmenu" aria-label="Tuỳ chọn sổ">${I.more}</button></header>
    <article class="paper ${b.paper} ${S.font}" style="--c:${COLORS[b.color][1]}"><p class="stamp">${nk?long(pg.k):`${p.date.split('-').reverse().join('/')}${p.time?' · '+p.time:''}`}</p>${nk?moodPick(pg.k,true):''}
    <textarea id="ptext" aria-label="Nội dung trang" placeholder="${nk?'Hôm nay có gì đáng nhớ?':'Viết ở đây…'}">${esc(p.text)}</textarea>${p.deco.map(decoItem).join('')}</article>
    <div class="tools"><button data-a="turn" data-n="-1" ${!nk&&i===0?'disabled':''}>${I.left}Trước</button><button data-a="tickline">${I.box}Ô tích</button><button data-a="stickers">${I.smile}Nhãn dán</button><button data-a="addnote">${I.note}Giấy nhớ</button>${last&&!nk?`<button data-a="newpage">${I.plus}Trang mới</button>`:`<button data-a="turn" data-n="1" ${last?'disabled':''}>${I.right}Sau</button>`}</div>`;
  },
  today(){
    const k = today(), h = new Date().getHours(), hi = h<11?'Chào buổi sáng':h<14?'Chào buổi trưa':h<18?'Chào buổi chiều':'Chào buổi tối';
    const n = S.habits.filter(x=>done(x.id,k)).length, spent = sum(S.tx.filter(t=>t.date===k),'out');
    const cd = counts(), yr = yearPart(), up = []; for (let i=1;i<4;i++) { const d = add(k,i); eventsOn(d).forEach(e=>up.push(eventRow(e,d))); }
    return header(hi+(S.name?`, ${esc(S.name)}`:''), long(k)) +
    `<section class="card"><div class="head"><h2>Hôm nay bạn thấy sao?</h2></div>${moodPick(k)}</section>
    <section class="card"><div class="head"><h2>Việc cần làm</h2><button class="link" data-a="matrix">${S.matrix?'Xem danh sách':'Xem 4 ô'}</button></div>${S.matrix?matrix():todoBox(k)}</section>
    <section class="card"><div class="head"><h2>Thói quen</h2>${S.habits.length?`<span class="muted">${n}/${S.habits.length} xong</span>`:''}</div>
    ${S.habits.map(x=>`<button class="row" data-a="habit" data-id="${esc(x.id)}" data-k="${k}" aria-pressed="${done(x.id,k)}"><span class="emo" aria-hidden="true">${esc(x.emoji)}</span><span class="grow">${esc(x.name)}</span><span class="tick">${I.tick}</span></button>`).join('')||`<p class="empty">Chưa có thói quen nào.</p><button class="btn alt" data-a="habitform">Thêm thói quen</button>`}${S.habits.length?`<div class="bar"><i style="width:${monthRate()}%"></i></div><p class="muted">Tháng này đã hoàn thành ${monthRate()}%</p>`:''}</section>
    <section class="card"><div class="head"><h2>Đã chi hôm nay</h2>${eye()}</div><p class="big">${cash(spent)}</p><button class="btn" style="margin-top:12px" data-a="tx">Ghi khoản chi</button></section>
    <section class="card"><div class="head"><h2>Lịch hôm nay</h2><button class="link" data-a="event">Thêm</button></div>${timeline(k)||'<p class="empty">Hôm nay chưa có lịch.</p>'}${up.length?`<h3 class="sub">3 ngày tới</h3>${up.join('')}`:''}</section>
    <section class="card"><div class="head"><h2>Đếm ngược</h2><button class="link" data-a="countnew">Thêm</button></div>${cd.map(([e,d])=>{ const n = daysTo(d); return `<button class="row" data-a="event" data-id="${esc(e.id)}"><span class="grow">${esc(e.title)}<small>${parse(d).toLocaleDateString('vi-VN')}</small></span><span class="left">${n?`<b>${n}</b> ngày nữa`:'<b>Hôm nay</b>'}</span></button>`; }).join('')||'<p class="empty">Thêm một ngày bạn đang mong chờ.</p>'}
    <div class="bar"><i style="width:${yr.pct}%"></i></div><p class="muted">Năm ${yr.y} đã qua ${yr.pct}%, còn ${yr.left} ngày.</p></section>
    <section class="card"><div class="head"><h2>Nhật ký</h2></div>${has(S.days[k])?`<p class="quote">${preview(S.days[k])}</p>`:''}<button class="btn alt" data-a="write">${S.days[k]?.text?'Viết tiếp hôm nay':'Viết vài dòng'}</button></section>
    <section class="card"><div class="head"><h2>Hình nền màn hình khoá</h2></div><p class="muted" style="margin-bottom:12px">Đưa lịch và việc cần làm ra màn hình khoá.</p><button class="btn alt" data-a="wall">Tạo hình nền</button></section>`;
  },
  habits(){
    const t = today(), mon = add(t, -((parse(t).getDay()+6)%7) + week*7), days = WD.map((_,i)=>add(mon,i));
    const f = k => `${+k.slice(8)}/${+k.slice(5,7)}`;
    return header('Thói quen') + `<div class="monthnav"><button class="icon" data-a="week" data-n="-1" aria-label="Tuần trước">${I.left}</button><h2>${week===0?'Tuần này':`${f(days[0])} – ${f(days[6])}`}</h2><button class="icon" data-a="week" data-n="1" aria-label="Tuần sau" ${week>=0?'style="visibility:hidden"':''}>${I.right}</button></div>` +
    (S.habits.map(x=>{ const s = streak(x.id); return `<section class="card"><div class="head"><h2>${esc(x.emoji)} ${esc(x.name)}</h2><button class="link" data-a="habitform" data-id="${esc(x.id)}" aria-label="Sửa ${esc(x.name)}">Sửa</button></div>
      <div class="week">${days.map((k,i)=>`<button data-a="habit" data-id="${esc(x.id)}" data-k="${k}" class="${k===t?'now':''}" aria-pressed="${done(x.id,k)}" aria-label="${long(k)}" ${k>t?'disabled':''}>${WD[i]}<span class="tick">${I.tick}</span></button>`).join('')}</div>${s>1?`<p style="margin-top:8px"><span class="streak">${s} ngày liên tiếp</span></p>`:''}</section>`; }).join('') || '<p class="empty">Chưa có thói quen nào. Bắt đầu với một việc nhỏ thôi nhé.</p>') +
    `<button class="btn" data-a="habitform">Thêm thói quen</button>`;
  },
  money(){
    const l = S.tx.filter(t=>t.date.startsWith(month)).sort((a,b)=>b.date.localeCompare(a.date)), out = sum(l,'out'), inc = sum(l,'in');
    const by = Object.keys(CATS).map(c=>[c,sum(l.filter(t=>t.cat===c),'out')]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
    const left = S.budget-out;
    const six = Array.from({length:6},(_,i)=>shiftMonth(month,i-5)).map(m=>[m,sum(S.tx.filter(t=>t.date.startsWith(m)),'out')]), max = Math.max(...six.map(x=>x[1]));
    return header('Chi tiêu') + monthNav() + `<section class="card"><div class="head"><span class="muted">Đã chi</span>${eye()}</div><p class="big">${cash(out)}</p>
    ${S.budget?`<div class="bar ${left<0?'over':''}"><i style="width:${Math.min(100,out/S.budget*100)}%"></i></div><p class="muted">${left<0?`Vượt ngân sách ${cash(-left)}`:`Còn ${cash(left)} trong ngân sách ${cash(S.budget)}`}</p>`:`<button class="link" style="margin:0" data-a="settings">Đặt ngân sách tháng</button>`}
    ${inc?`<p class="muted">Thu vào <span class="num in">${cash(inc)}</span></p>`:''}</section>
    <button class="btn" style="margin-bottom:14px" data-a="tx">Ghi khoản mới</button>
    ${by.length?`<section class="card"><div class="head"><h2>Theo nhóm</h2></div>${by.map(([c,n])=>`<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;gap:10px"><span>${CATS[c][0]} ${CATS[c][1]}</span><span class="num">${cash(n)}</span></div><div class="bar"><i style="width:${n/by[0][1]*100}%"></i></div></div>`).join('')}</section>`:''}
    ${six.filter(x=>x[1]).length>1?`<section class="card"><div class="head"><h2>Chi 6 tháng gần đây</h2></div>${six.map(([m,n])=>`<div class="cmp"><span>Th. ${+m.slice(5)}</span><div class="bar"><i style="width:${n/max*100}%"></i></div><span class="num">${cash(n)}</span></div>`).join('')}</section>`:''}
    <section class="card"><div class="head"><h2>Các khoản đã ghi</h2></div>${l.map(txRow).join('')||'<p class="empty">Tháng này chưa ghi khoản nào.</p>'}</section>`;
  },
  cal(){
    const first = month+'-01', off = (parse(first).getDay()+6)%7, n = new Date(+month.slice(0,4),+month.slice(5),0).getDate();
    const cells = Array.from({length:n},(_,i)=>{ const k = add(first,i), m = S.days[k]?.mood, ev = eventsOn(k).length + S.todos.filter(t=>t.date===k&&!t.done).length; return `<button data-a="day" data-k="${k}" class="${k===today()?'now':''} ${wrote(k)?'ink':''}" aria-pressed="${k===day}" aria-label="${long(k)}${wrote(k)?', đã viết':''}${ev?`, ${ev} mục`:''}"><u>${i+1}</u><em>${m!=null?MOODS[m][0]:''}${ev?'<i class="dot"></i>':''}</em></button>`; }).join('');
    const d = S.days[day], sp = sum(S.tx.filter(t=>t.date===day),'out'), hb = S.habits.filter(x=>done(x.id,day)).length;
    return header('Lịch') + monthNav() + `<section class="card" style="padding:10px"><div class="cal">${WD.map(w=>`<span>${w}</span>`).join('')}${'<i></i>'.repeat(off)}${cells}</div></section>
    <section class="card"><div class="head"><h2>${long(day)}</h2></div>${timeline(day)||'<p class="empty">Chưa có lịch cho ngày này.</p>'}
    <h2 style="margin:14px 0 4px">Việc cần làm</h2>${todoBox(day)}
    <p class="muted" style="margin:14px 0 12px">Đã chi ${cash(sp)}. Xong ${hb} thói quen.${d?.mood!=null?` Cảm xúc: ${MOODS[d.mood][1].toLowerCase()}.`:''}</p>
    <button class="btn" data-a="event">Thêm lịch</button></section>
    ${wrote(day)||day<=today()?`<section class="card"><div class="head"><h2>Trang đã viết</h2>${has(d)||day>today()?'':`<button class="link" data-a="open" data-k="${day}">Viết nhật ký</button>`}</div>${wroteOn(day).map(pageRow).join('')||'<p class="empty">Ngày này chưa viết gì.</p>'}</section>`:''}`;
  }
};

function render(up){
  document.documentElement.dataset.theme = S.theme==='auto' ? (matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light') : S.theme;
  document.body.classList.toggle('reading', tab==='page');
  $('meta[name=theme-color]').content = getComputedStyle(document.body).backgroundColor;
  const a = document.activeElement?.dataset, sel = a?.a && !up ? '[data-a="'+a.a+'"]'+['id','b','k','i','n'].filter(x=>a[x]!=null).map(x=>`[data-${x}="${CSS.escape(a[x])}"]`).join('') : '';
  $('#view').innerHTML = V[tab]();
  $('#nav').innerHTML = TABS.map(([id,n,p])=>`<button data-a="tab" data-id="${id}" ${id===tab?'aria-current="page"':''}>${svg(p)}${n}</button>`).join('');
  grow();
  if (sel) $(sel)?.focus({preventScroll:true});
  if (up) scrollTo(0,0);
}
function grow(){ const t = $('#ptext'); if (!t) return; const y = scrollY; t.style.height = 'auto'; t.style.height = Math.ceil(t.scrollHeight/32)*32+'px'; if (scrollY!==y) scrollTo(0,y); }
let tt; function toast(m){ const t=$('#toast'); t.textContent=m; t.classList.add('show'); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove('show'),2600); }

/* Bảng nhập liệu trượt từ dưới lên */
function sheet(title, body, onSubmit){
  const d = $('#sheet');
  d.innerHTML = `<form><div class="head"><h2 id="sheet-title">${title}</h2><button type="button" class="icon" data-a="close" aria-label="Đóng" style="background:var(--soft)">${I.close}</button></div>${body}</form>`;
  d.firstChild.onsubmit = e => { e.preventDefault(); if (onSubmit(Object.fromEntries(new FormData(e.target))) !== false) { save(); d.close(); render(); } };
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
const chips = (name,opts,cur) => `<div class="chips">${opts.map(([v,l])=>`<label><input type="radio" name="${name}" value="${esc(v)}" ${v===cur?'checked':''}><span>${l}</span></label>`).join('')}</div>`;
const foot = (list,id) => `<div class="stack"><button class="btn">Lưu</button>${id?`<button type="button" class="btn danger" data-a="del" data-list="${list}" data-id="${esc(id)}">Xoá</button>`:''}</div>`;
const digits = s => +String(s).replace(/\D/g,'') || 0;
const put = (list,id,o) => { const i = S[list].findIndex(x=>x.id===id); i<0 ? S[list].push({id:uid(),...o}) : S[list][i] = {...S[list][i],...o}; };
const F = {
  tx(id){
    const t = S.tx.find(x=>x.id===id) || {type:'out',cat:'an',date:today(),note:'',amount:0};
    sheet(id?'Sửa khoản này':'Ghi khoản mới', `<label>Số tiền (đồng)<input class="money" name="amount" data-money inputmode="numeric" autocomplete="off" required placeholder="0" value="${t.amount?t.amount.toLocaleString('vi-VN'):''}" autofocus></label>
    <fieldset><legend>Loại</legend>${chips('type',[['out','Chi ra'],['in','Thu vào']],t.type)}</fieldset>
    <fieldset id="cats" ${t.type==='in'?'hidden':''}><legend>Nhóm</legend>${chips('cat',Object.entries(CATS).map(([k,[e,n]])=>[k,`${e}&nbsp;${n}`]),t.cat)}</fieldset>
    <label>Ghi chú<input name="note" maxlength="120" value="${esc(t.note)}" placeholder="Ví dụ: cà phê với bạn"></label><label>Ngày<input type="date" name="date" required value="${t.date}"></label>${foot('tx',id)}`,
    f => { const amount = digits(f.amount); if (!amount) { toast('Nhập số tiền lớn hơn 0.'); return false; } put('tx',id,{amount,type:f.type,cat:f.cat||'khac',note:f.note.trim(),date:f.date}); });
  },
  event(id,count){
    const e = S.events.find(x=>x.id===id) || {title:'',date:tab==='cal'?day:today(),time:'',repeat:'',count:!!count};
    sheet(id?'Sửa lịch':'Thêm lịch', `<label>Nội dung<input name="title" required maxlength="120" value="${esc(e.title)}" placeholder="Ví dụ: sinh nhật mẹ" autofocus></label><label>Ngày<input type="date" name="date" required value="${e.date}"></label><label>Giờ (không bắt buộc)<input type="time" name="time" value="${e.time}"></label><fieldset><legend>Lặp lại</legend>${chips('repeat',[['','Không'],['month','Hằng tháng'],['year','Hằng năm']],e.repeat)}</fieldset><label class="check"><input type="checkbox" name="count" ${e.count?'checked':''}>Đếm ngược tới ngày này</label>${foot('events',id)}`,
    f => { if (!f.title.trim()) return false; put('events',id,{title:f.title.trim(),date:f.date,time:f.time,repeat:f.repeat,count:!!f.count}); });
  },
  habitform(id){
    const h = S.habits.find(x=>x.id===id) || {name:'',emoji:'🌱'};
    sheet(id?'Sửa thói quen':'Thêm thói quen', `<label>Tên thói quen<input name="name" required maxlength="60" value="${esc(h.name)}" placeholder="Ví dụ: đi bộ 20 phút" autofocus></label><fieldset><legend>Biểu tượng</legend>${chips('emoji',[...new Set([...EMO,h.emoji])].map(e=>[e,esc(e)]),h.emoji)}</fieldset>${foot('habits',id)}`,
    f => { if (!f.name.trim()) return false; put('habits',id,{name:f.name.trim(),emoji:f.emoji,...(id?{}:{start:today()})}); });
  },
  todoform(id,q){
    const t = S.todos.find(x=>x.id===id) || {text:'',date:today(),time:'',q:q??null};
    sheet(id?'Sửa việc':'Thêm việc', `<label>Việc cần làm<input name="text" required maxlength="160" value="${esc(t.text)}" ${id?'':'autofocus'}></label><fieldset><legend>Xếp vào ô</legend>${chips('q',[...QUAD.map(([n,c],i)=>[String(i),`<i class="qd" style="background:${c}"></i>${n}`]),['','Chưa xếp']],t.q==null?'':String(t.q))}</fieldset>
    <div class="two"><label>Ngày<input type="date" name="date" required value="${t.date}"></label><label>Giờ<input type="time" name="time" value="${t.time}"></label></div>${foot('todos',id)}`,
    f => { if (!f.text.trim()) return false; put('todos',id,{text:f.text.trim(),date:f.date,time:f.time,q:f.q===''?null:+f.q,...(id?{}:{done:false})}); });
  },
  bookform(id){
    const b = book(id) || {name:'',color:'lam',paper:'line'};
    sheet(id?'Tuỳ chọn sổ':'Sổ mới', `${id?`<div class="two"><button type="button" class="btn alt" data-a="toc">Mục lục</button>${id==='nk'?'':'<button type="button" class="btn alt" data-a="newpage">Trang mới</button>'}</div>`:''}
    <label>Tên sổ<input name="name" required maxlength="30" value="${esc(b.name)}" placeholder="Ví dụ: Công thức nấu ăn"></label>
    <fieldset><legend>Màu bìa</legend><div class="chips swatch">${Object.entries(COLORS).map(([k,[n,c]])=>`<label><input type="radio" name="color" value="${k}" aria-label="${n}" ${k===b.color?'checked':''}><span style="background:${c}"></span></label>`).join('')}</div></fieldset>
    <fieldset><legend>Loại giấy</legend>${chips('paper',PAPERS,b.paper)}</fieldset><div class="stack"><button class="btn">Lưu</button>${id?`<button type="button" class="btn danger" data-a="delpage">Xoá trang này</button>${id==='nk'?'':'<button type="button" class="btn danger" data-a="delbook">Bỏ sổ vào giỏ giấy vụn</button>'}`:''}</div>`,
    f => { if (!f.name.trim()) return false; const o = {name:f.name.trim(),color:f.color,paper:f.paper}; if (id) Object.assign(b,o); else S.books.push(newBook(o.name,o.color,o.paper)); });
  },
  note(id){
    const p = page(true), d = p.deco.find(x=>x.id===id);
    sheet(id?'Giấy nhớ':'Dán giấy nhớ', `<label>Nội dung<textarea name="v" maxlength="160" required style="min-height:96px;margin-top:6px">${esc(d?.v)}</textarea></label><fieldset><legend>Màu giấy</legend><div class="chips swatch">${NOTES.map((c,i)=>`<label><input type="radio" name="c" value="${i}" aria-label="Màu ${i+1}" ${i===(d?.c||0)?'checked':''}><span style="background:${c}"></span></label>`).join('')}</div></fieldset><div class="stack"><button class="btn">${id?'Lưu':'Dán lên trang'}</button>${id?`<button type="button" class="btn danger" data-a="deldeco" data-id="${esc(id)}">Gỡ giấy nhớ</button>`:''}</div>`,
    f => { if (!f.v.trim()) return false; if (d) { d.v = f.v.trim(); d.c = +f.c; } else place({t:'n',v:f.v.trim(),c:+f.c}); });
  },
  settings(){
    sheet('Cài đặt', `<label>Tên của bạn<input name="name" maxlength="40" value="${esc(S.name)}"></label><label>Ngân sách mỗi tháng (đồng)<input name="budget" data-money inputmode="numeric" autocomplete="off" placeholder="Để trống nếu không dùng" value="${S.budget?S.budget.toLocaleString('vi-VN'):''}"></label>
    <fieldset><legend>Giao diện</legend>${chips('theme',[['auto','Theo máy'],['light','Sáng'],['dark','Tối']],S.theme)}</fieldset><fieldset><legend>Chữ trong sổ</legend>${chips('font',[['hand','Viết tay'],['print','Chữ in']],S.font)}</fieldset><button class="btn">Lưu</button>
    <h2 style="margin:24px 0 6px">Sao lưu</h2><p class="muted" style="margin-bottom:12px">Dữ liệu chỉ nằm trong trình duyệt của máy này. Hãy tải file sao lưu thỉnh thoảng, và dùng file đó khi đổi máy.</p>
    <div class="stack"><button type="button" class="btn alt" data-a="export">Tải file sao lưu</button><button type="button" class="btn alt" data-a="import">Khôi phục từ file</button><button type="button" class="btn alt" data-a="trash">Giỏ giấy vụn</button><button type="button" class="btn danger" data-a="wipe">Xoá toàn bộ dữ liệu</button></div>`,
    f => { S.name=f.name.trim(); S.budget=digits(f.budget); S.theme=f.theme; S.font=f.font; });
  }
};

const list = (title,html) => sheet(title,html,()=>false);
function place(o){ const top = $('.paper').getBoundingClientRect().top; page(true).deco.push({id:uid(),x:o.t==='n'?48:62,y:Math.max(90,Math.round(innerHeight*.42-top)),s:1,c:0,...o}); }
const A = {
  goto(d){ openPage(d.b,d.k); },
  back(){ history.back(); },
  pet(){ toast(['Meo! Hôm nay viết gì nhỉ?','Meo… uống nước chưa đó?','Mình trông sổ cho nè.','Một dòng thôi cũng được mà.'][Math.random()*4|0]); },
  bookform(){ F.bookform(); }, bookmenu(){ F.bookform(pg.b); },
  mark(){ const p = page(true); p.mark = !p.mark; save(); render(); toast(p.mark?'Đã đánh dấu trang.':'Đã bỏ đánh dấu.'); },
  turn(d){ if (pg.b==='nk') { const k = add(pg.k,+d.n); if (k<=today()) openPage('nk',k); } else { const l = book(pg.b).pages, p = l[l.findIndex(x=>x.id===pg.k)+ +d.n]; if (p) openPage(pg.b,p.id); } },
  newpage(){ list('Chọn mẫu trang', `<div class="stack">${TPL.map(([n],i)=>`<button type="button" class="btn alt" data-a="tpl" data-i="${i}">${n}</button>`).join('')}</div>`); },
  tpl(d){ openPage(pg.b, addPage(book(pg.b),TPL[d.i][1])); },
  toc(){ const b = book(pg.b), l = pg.b==='nk' ? dayPages().reverse().map(k=>['nk',k,S.days[k]]) : b.pages.map(p=>[b.id,p.id,p]); list('Mục lục', l.map(pageRow).join('')||'<p class="empty">Sổ này chưa có trang nào.</p>'); },
  tickline(){ const t = $('#ptext'), i = t.value.lastIndexOf('\n',t.selectionStart-1)+1, h = /^[☐☑] ?/.exec(t.value.slice(i)), c = t.selectionStart; t.value = t.value.slice(0,i)+(h?t.value.slice(i+h[0].length):'☐ '+t.value.slice(i)); const e = Math.max(i,c+(h?-h[0].length:2)); t.focus(); t.setSelectionRange(e,e); written(t); },
  stickers(){ list('Nhãn dán', `<p class="muted" style="margin-bottom:12px">Dán xong, kéo để đổi chỗ, chạm để phóng to hoặc gỡ.</p><div class="sheetgrid">${Object.entries(ST).map(([k,[n,a]])=>`<button type="button" data-a="stick" data-v="${k}" aria-label="${n}">${a}</button>`).join('')}</div>`); },
  stick(d){ place({t:'s',v:d.v}); save(); $('#sheet').close(); render(); },
  addnote(){ F.note(); },
  deco(d){ const x = page(true).deco.find(x=>x.id===d.id); if (x.t==='n') return F.note(x.id); list(ST[x.v][0], `<div class="two"><button type="button" class="btn alt" data-a="size" data-id="${esc(x.id)}" data-n="-1">Nhỏ hơn</button><button type="button" class="btn alt" data-a="size" data-id="${esc(x.id)}" data-n="1">To hơn</button></div><button type="button" class="btn danger" data-a="deldeco" data-id="${esc(x.id)}">Gỡ nhãn dán</button>`); },
  size(d){ const x = page(true).deco.find(x=>x.id===d.id); x.s = lim(x.s + .25*d.n,.5,2.5,1); save(); render(); },
  deldeco(d){ const p = page(true); p.deco = p.deco.filter(x=>x.id!==d.id); save(); $('#sheet').close(); render(); },
  delpage(){
    if (!confirm('Xoá trang này? Không thể lấy lại.')) return; $('#sheet').close();
    if (pg.b==='nk') { const x = S.days[pg.k]; if (x) Object.assign(x,{text:'',deco:[],mark:false}); save(); render(true); }
    else { const b = book(pg.b), i = b.pages.findIndex(p=>p.id===pg.k); b.pages.splice(i,1); save(); if (b.pages.length) openPage(b.id,b.pages[Math.max(0,i-1)].id); else history.back(); }
    toast('Đã xoá trang.');
  },
  delbook(){ book(pg.b).gone = true; save(); $('#sheet').close(); history.back(); toast('Sổ đang nằm trong giỏ giấy vụn.'); },
  trash(){ const l = S.books.filter(b=>b.gone); list('Giỏ giấy vụn', l.map(b=>`<div class="row"><i class="cover" style="background:${COLORS[b.color][1]}"></i><span class="grow">${esc(b.name)}<small>${b.pages.length} trang</small></span><button type="button" class="link" data-a="unbin" data-id="${esc(b.id)}">Lấy lại</button><button type="button" class="link bad" data-a="burn" data-id="${esc(b.id)}">Xoá hẳn</button></div>`).join('')||'<p class="empty">Giỏ đang trống.</p>'); },
  unbin(d){ book(d.id).gone = false; save(); render(); A.trash(); },
  burn(d){ if (!confirm('Xoá hẳn cuốn sổ này và mọi trang bên trong?')) return; S.books = S.books.filter(b=>b.id!==d.id); save(); render(); A.trash(); },
  album(){ list('Sổ tem', `<div class="album">${stamps().map(([n,h,a,ok])=>`<div class="${ok?'got':''}"><i>${ST[a][1]}</i><b>${n}</b><small>${ok?'Đã có':h}</small></div>`).join('')}</div>`); },
  search(){ list('Tìm trong sổ', `<label>Từ cần tìm<input id="q" type="search" autocomplete="off" enterkeyhint="search" autofocus></label><div id="hits" aria-live="polite"></div>`); },
  tab(d){ tab=d.id; month=today().slice(0,7); day=today(); week=0; render(true); },
  mood(d){ const x = S.days[d.k] ||= blankDay(); x.mood = x.mood===+d.i ? null : +d.i; save(); render(); },
  habit(d){ const l = S.log[d.k]||[]; S.log[d.k] = l.includes(d.id) ? l.filter(x=>x!==d.id) : [...l,d.id]; save(); render(); },
  todo(d){ const t = S.todos.find(x=>x.id===d.id); t.done = !t.done; if (t.done && t.date<today()) t.date = today(); save(); render(); },
  later(d){ S.todos.find(x=>x.id===d.id).date = add(today(),1); save(); render(); toast('Đã chuyển sang ngày mai.'); },
  todoform(d){ F.todoform(d.id); }, addquad(d){ F.todoform(undefined,+d.n); }, countnew(){ F.event(undefined,true); },
  matrix(){ S.matrix = !S.matrix; save(); render(); },
  wall(){ openWall(); }, wallphoto(){ pickPhoto(); }, wallplain(){ wallPhoto = null; drawWall(); }, wallsave(){ saveWall(); },
  eye(){ showMoney = !showMoney; render(); },
  month(d){ month=shiftMonth(month,+d.n); if (tab==='cal') day = month===today().slice(0,7) ? today() : month+'-01'; render(); },
  week(d){ week=Math.min(0,week+ +d.n); render(); },
  day(d){ day=d.k; render(); },
  open(d){ openPage('nk',d.k); },
  write(){ openPage('nk',today()); $('#ptext').focus(); },
  tx(d){ F.tx(d.id); }, event(d){ F.event(d.id); }, habitform(d){ F.habitform(d.id); }, settings(){ F.settings(); },
  close(){ $('#sheet').close(); },
  del(d){ if (!confirm('Xoá mục này?')) return; S[d.list]=S[d.list].filter(x=>x.id!==d.id); if (d.list==='habits') for (const k in S.log) S.log[k]=S.log[k].filter(x=>x!==d.id); save(); $('#sheet').close(); render(); toast('Đã xoá.'); },
  export(){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'})); a.download=`so-tay-${today()}.json`; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000); },
  import(){ const i=document.createElement('input'); i.type='file'; i.accept='.json,application/json'; i.onchange=async()=>{ try { const r=JSON.parse(await i.files[0].text()); if (!r||!Array.isArray(r.habits)||!Array.isArray(r.tx)) throw 0; if (!confirm('Dữ liệu trong file sẽ thay thế toàn bộ dữ liệu hiện tại. Tiếp tục?')) return; S=clean(r); if (save()) toast('Đã khôi phục.'); $('#sheet').close(); render(true); } catch { toast('File này không phải file sao lưu của sổ tay.'); } }; i.click(); },
  wipe(){ if (!confirm('Xoá toàn bộ thói quen, việc cần làm, chi tiêu, sổ, nhật ký và lịch? Không thể hoàn tác.')) return; S=clean({}); save(); $('#sheet').close(); render(true); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b.dataset); else if (e.target.id==='sheet') e.target.close(); });
document.addEventListener('submit', e => { if (!e.target.matches('.quick')) return; e.preventDefault(); const text = e.target.elements.text.value.trim(); if (!text) return; S.todos.push({id:uid(),text,date:e.target.dataset.k,done:false,q:null,time:''}); save(); render(); $('.quick input').focus(); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id==='ptext') written(t);
  if (t.id==='q') { const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d'), q = plain(t.value.trim()), l = q ? allPages().filter(p=>plain(p[2].text+' '+p[2].deco.filter(d=>d.t==='n').map(d=>d.v).join(' ')).includes(q)).reverse() : []; $('#hits').innerHTML = l.map(pageRow).join('') || (q?'<p class="empty">Không tìm thấy trang nào.</p>':''); }
  if (t.dataset.money!=null) { const n=digits(t.value.slice(0,16)); t.value=n?n.toLocaleString('vi-VN'):''; }
  if (t.name==='type') $('#cats').hidden = t.value==='in';
});
function written(t){ page(true).text = t.value; save(); grow(); }
document.addEventListener('mousedown', e => { if (e.target.closest('[data-a=tickline]')) e.preventDefault(); }); // giữ bàn phím mở
document.addEventListener('keydown', e => { // Enter ở dòng có ô tích thì thêm ô tích mới
  const t = e.target; if (t.id!=='ptext' || e.key!=='Enter' || e.isComposing) return;
  const c = t.selectionStart, i = t.value.lastIndexOf('\n',c-1)+1, line = t.value.slice(i,c);
  if (!/^[☐☑] /.test(line)) return; e.preventDefault();
  if (line.length===2) t.setRangeText('',i,c,'end'); else t.setRangeText('\n☐ ',c,t.selectionEnd,'end');
  written(t);
});
document.addEventListener('click', e => { // chạm vào ô ☐ để tích
  const t = e.target; if (t.id!=='ptext' || t.selectionStart!==t.selectionEnd || e.offsetX>parseFloat(getComputedStyle(t).paddingLeft)+26) return;
  const c = t.selectionStart, i = t.value.lastIndexOf('\n',c-1)+1, m = {'☐':'☑','☑':'☐'}[t.value[i]]; if (!m || c>i+2) return;
  t.setRangeText(m,i,i+1,'preserve'); written(t);
});
/* Hình nền màn hình khoá: vẽ bằng canvas ngay trên máy, không gửi đi đâu */
let wallPhoto = null, wallFile = null, wallRun = 0;
function openWall(){
  const w = S.wall, ck = (n,l) => `<label class="check"><input type="checkbox" name="${n}" ${w[n]?'checked':''}>${l}</label>`;
  list('Hình nền màn hình khoá', `<div id="wall"><canvas id="wc" role="img" aria-label="Xem trước hình nền"></canvas><p class="muted" id="wnote" aria-live="polite"></p>
  <button type="button" class="btn" data-a="wallsave">Lưu ảnh</button><p class="muted" style="margin:10px 0 16px">Lưu vào Ảnh, rồi đặt làm hình nền màn hình khoá. Khi việc thay đổi, bạn tạo lại ảnh mới. Ai cầm máy cũng đọc được những gì có trên ảnh.</p>
  <fieldset><legend>Nền</legend>${chips('style',Object.entries(WALLS).map(([k,[n,c]])=>[k,`<i class="qd" style="background:${c}"></i>${n}`]),w.style)}<div class="two" style="margin:10px 0 0"><button type="button" class="btn alt" data-a="wallphoto">Dùng ảnh của mình</button><button type="button" class="btn alt" id="wplain" data-a="wallplain" hidden>Bỏ ảnh</button></div></fieldset>
  <fieldset><legend>Việc cần làm</legend>${chips('tasks',[['list','Danh sách'],['quad','4 ô'],['none','Không hiện']],w.tasks)}</fieldset><fieldset><legend>Hiện thêm</legend>${ck('month','Lịch tháng')}${ck('count','Đếm ngược')}${ck('year','Tiến độ năm')}</fieldset></div>`);
  drawWall();
}
function pickPhoto(){ const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = () => { const f = i.files[0]; if (!f) return; const m = new Image(), u = URL.createObjectURL(f); m.onload = () => { wallPhoto = m; drawWall(); URL.revokeObjectURL(u); }; m.onerror = () => { URL.revokeObjectURL(u); toast('Không mở được ảnh này.'); }; m.src = u; }; i.click(); }
async function drawWall(){
  const cv = $('#wc'); if (!cv) return; const run = ++wallRun; wallFile = null;
  await Promise.all(['600 20px Lora','400 12px "Be Vietnam Pro"','600 12px "Be Vietnam Pro"'].map(f=>document.fonts.load(f,'Aạữ'))).catch(()=>{});
  if (run!==wallRun || !cv.isConnected) return;
  const phone = Math.min(screen.width,screen.height)<=480, r = Math.max(2,devicePixelRatio||1), sw = phone?Math.min(screen.width,screen.height):393, sh = phone?Math.max(screen.width,screen.height):852, scale = phone?r:3;
  cv.width = Math.round(sw*scale); cv.height = Math.round(sh*scale);
  const c = cv.getContext('2d'), w = 390, u = cv.width/w, h = cv.height/u, o = S.wall; c.scale(u,u);
  let [,bg,panel,ink,mut] = WALLS[o.style];
  if (wallPhoto) { const k = Math.max(w/wallPhoto.naturalWidth,h/wallPhoto.naturalHeight), a = wallPhoto.naturalWidth*k, b = wallPhoto.naturalHeight*k; c.drawImage(wallPhoto,(w-a)/2,(h-b)/2,a,b); c.fillStyle = '#0003'; c.fillRect(0,0,w,h); panel = '#17130fcc'; ink = '#fff'; mut = '#d9d0c6'; }
  else { c.fillStyle = bg; c.fillRect(0,0,w,h); }
  const UI = '"Be Vietnam Pro",sans-serif', X = 20, IW = w-40, end = h*.87; let y = h*.34;
  const text = (t,x,yy,size,{b=400,col=ink,al='left',max=0,f=UI}={}) => { c.font = `${b} ${size}px ${f}`; c.fillStyle = col; c.textAlign = al; if (max && c.measureText(t).width>max) { const a = [...t]; while (a.length && c.measureText(a.join('')+'…').width>max) a.pop(); t = a.join('').trimEnd()+'…'; } c.fillText(t,x,yy); };
  const box = (x,yy,bw,bh) => { c.fillStyle = panel; c.beginPath(); c.roundRect(x,yy,bw,bh,14); c.fill(); };
  const ring = (x,yy,col) => { c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath(); c.arc(x,yy,4.6,0,7); c.stroke(); };
  const t = today();
  if (o.year) { const q = yearPart(); box(X,y,IW,46); text(`Năm ${q.y}`,X+14,y+19,12.5,{b:600}); text(`còn ${q.left} ngày`,X+IW-14,y+19,11.5,{al:'right',col:mut}); c.fillStyle = mut+'55'; c.beginPath(); c.roundRect(X+14,y+29,IW-28,6,3); c.fill(); c.fillStyle = '#e9ad3c'; c.beginPath(); c.roundRect(X+14,y+29,Math.max(6,(IW-28)*q.pct/100),6,3); c.fill(); y += 54; }
  const cd = o.count ? counts().slice(0,2) : [];
  if (cd.length) { box(X,y,IW,14+cd.length*21); cd.forEach(([e,d],i)=>{ const n = daysTo(d); text(e.title,X+14,y+22+i*21,12.5,{max:IW-120}); text(n?`${n} ngày nữa`:'Hôm nay',X+IW-14,y+22+i*21,12.5,{b:600,al:'right'}); }); y += 22+cd.length*21; }
  if (o.month) {
    const f = t.slice(0,8)+'01', off = (parse(f).getDay()+6)%7, n = lastDay(t), rows = Math.ceil((off+n)/7), bh = 50+rows*23, cw = (IW-20)/7; box(X,y,IW,bh);
    text(monthName(t.slice(0,7)),X+14,y+21,15,{b:600,f:'Lora,serif'}); WD.forEach((d,i)=>text(d,X+10+cw*(i+.5),y+38,10,{al:'center',col:mut}));
    for (let i=0;i<n;i++) { const k = add(f,i), p = off+i, cx = X+10+cw*(p%7+.5), cy = y+56+Math.floor(p/7)*23, now = k===t; if (now) { c.fillStyle = '#e9ad3c'; c.beginPath(); c.arc(cx,cy-4,10.5,0,7); c.fill(); } text(String(i+1),cx,cy,12,{al:'center',b:now?600:400,col:now?'#33230a':k<t?mut:ink}); if (!now && (eventsOn(k).length || S.todos.some(x=>x.date===k&&!x.done))) { c.fillStyle = '#e07a4a'; c.beginPath(); c.arc(cx,cy+5,1.8,0,7); c.fill(); } }
    y += bh+8;
  }
  const all = openTodos(), room = end-y, note = [], when = q => q.date<t ? 'trễ' : q.date===t ? q.time : `${+q.date.slice(8)}/${+q.date.slice(5,7)}`;
  const item = (q,x,yy,bw,size) => { ring(x+5,yy-4,q.q==null?mut:QUAD[q.q][1]); const d = when(q); if (d) text(d,x+bw,yy,size-1.5,{al:'right',col:mut}); text(q.text,x+15,yy,size,{max:bw-19-(d?c.measureText(d).width+8:0)}); };
  if (o.tasks!=='none' && room<56) note.push('Không đủ chỗ cho việc cần làm. Hãy tắt bớt phần khác.');
  else if (o.tasks==='list') { const l = all.filter(q=>q.date<=add(t,7)), m = Math.min(l.length,Math.floor((room-34)/21)), more = l.length-m, bh = 34+Math.max(1,m)*21; box(X,y,IW,bh); text('Việc cần làm',X+14,y+21,13,{b:600}); if (more) text(`và ${more} việc nữa`,X+IW-14,y+21,11,{al:'right',col:mut}); if (!m) text('Không còn việc nào.',X+14,y+43,12.5,{col:mut}); l.slice(0,m).forEach((q,i)=>item(q,X+14,y+43+i*21,IW-28,12.5)); }
  else if (o.tasks==='quad') {
    const bh = Math.min(130,(room-8)/2), bw = (IW-8)/2, m = Math.floor((bh-28)/18);
    if (m<1) note.push('Không đủ chỗ cho 4 ô. Hãy tắt bớt phần khác.');
    else QUAD.forEach(([n,col],i)=>{ const x = X+(i%2)*(bw+8), yy = y+Math.floor(i/2)*(bh+8), l = all.filter(q=>q.q===i); box(x,yy,bw,bh); c.fillStyle = col; c.beginPath(); c.arc(x+15,yy+14,4,0,7); c.fill(); text(n,x+24,yy+18,11.5,{b:600,max:bw-50}); text(String(l.length),x+bw-12,yy+18,11.5,{al:'right',col:mut}); l.slice(0,m).forEach((q,j)=>item(q,x+10,yy+36+j*18,bw-22,11.5)); });
    const free = all.filter(q=>q.q==null).length; if (free) note.push(`${free} việc chưa xếp ô nên không có trên ảnh.`);
  }
  $('#wnote').textContent = note.join(' '); $('#wplain').hidden = !wallPhoto;
  cv.toBlob(b => { if (b && run===wallRun) wallFile = new File([b],`hinh-nen-${t}.png`,{type:'image/png'}); },'image/png');
}
async function saveWall(){
  if (!wallFile) return toast('Ảnh đang được tạo, bạn thử lại nhé.');
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({files:[wallFile]})) { try { await navigator.share({files:[wallFile]}); return; } catch (e) { if (e.name==='AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(wallFile); a.download = wallFile.name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
document.addEventListener('change', e => { if (!e.target.closest('#wall')) return; const f = new FormData(e.target.form); S.wall = {style:f.get('style'),tasks:f.get('tasks'),year:f.has('year'),month:f.has('month'),count:f.has('count')}; if (e.target.name==='style') wallPhoto = null; save(); drawWall(); });
/* Kéo nhãn dán và vuốt để lật trang */
let drag = null, swipe = null, moved = false;
document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.deco'), pa = e.target.closest('.paper'); moved = false; drag = swipe = null; if (!pa || !e.isPrimary) return;
  if (el) { const r = pa.getBoundingClientRect(), d = page(true).deco.find(x=>x.id===el.dataset.id); drag = {el,d,r,x:e.clientX,y:e.clientY,dx:d.x,dy:d.y}; el.setPointerCapture(e.pointerId); }
  else if (e.pointerType==='touch') swipe = {x:e.clientX,y:e.clientY,t:Date.now()};
});
document.addEventListener('pointermove', e => {
  if (!drag) return; const x = e.clientX-drag.x, y = e.clientY-drag.y; if (!moved && Math.hypot(x,y)<6) return; moved = true;
  drag.d.x = lim(drag.dx+x/drag.r.width*100,8,92,50); drag.d.y = lim(drag.dy+y,20,drag.r.height-20,80); drag.el.style.left = drag.d.x+'%'; drag.el.style.top = drag.d.y+'px';
});
const lift = () => { if (drag && moved) save(); drag = null; };
document.addEventListener('pointerup', lift); document.addEventListener('pointercancel', lift);
document.addEventListener('touchend', e => { if (!swipe) return; const p = e.changedTouches[0], x = p.clientX-swipe.x, y = p.clientY-swipe.y, ok = Date.now()-swipe.t<450; swipe = null; if (ok && Math.abs(x)>80 && Math.abs(y)<45) A.turn({n:x<0?1:-1}); }, {passive:true});
document.addEventListener('click', e => { if (moved && e.target.closest('.deco')) { e.stopPropagation(); e.preventDefault(); } moved = false; }, true);
addEventListener('popstate', () => { if (tab!=='page') return; $('#sheet').close(); tab = from; render(true); });
let wide = innerWidth; addEventListener('resize', () => { if (innerWidth===wide) return; wide = innerWidth; if (tab==='shelf') render(); else grow(); });
document.fonts?.ready.then(grow);
document.addEventListener('visibilitychange', () => { if (!document.hidden && seen!==today()) { seen=day=today(); month=seen.slice(0,7); week=0; render(); } });
addEventListener('storage', e => { if (e.key===KEY && e.newValue) { try { S=clean(JSON.parse(e.newValue)); render(); } catch {} } });
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => render());
render();
navigator.storage?.persist?.();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});
