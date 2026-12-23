'use strict';
const KEY = 'so-tay-v1';
const MOODS = [['😄','Rất vui'],['🙂','Vui'],['😐','Bình thường'],['😔','Buồn'],['😤','Bực']];
const CATS = { an:['🍜','Ăn uống'], dilai:['🛵','Đi lại'], nha:['🏠','Nhà cửa'], muasam:['🛍️','Mua sắm'], hoc:['📚','Học tập'], suckhoe:['💊','Sức khoẻ'], vui:['🎬','Giải trí'], khac:['📦','Khác'] };
const EMO = ['💧','🏃','📖','😴','🧘','🥗','💊','✍️','🧹','🌱'];
const WD = ['T2','T3','T4','T5','T6','T7','CN'];
const TABS = [
  ['today','Hôm nay','<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>'],
  ['habits','Thói quen','<rect x="3" y="3" width="18" height="18" rx="5"/><path d="m8 12 3 3 5-6"/>'],
  ['money','Chi tiêu','<path d="M20 7H5a2 2 0 0 1 0-4h13v4M3 5v14a2 2 0 0 0 2 2h15V7M16 14h.01"/>'],
  ['journal','Nhật ký','<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'],
  ['cal','Lịch','<rect x="3" y="4" width="18" height="17" rx="4"/><path d="M8 2v4M16 2v4M3 10h18"/>']
];
const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I = { gear:svg('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>'), left:svg('<path d="m15 5-7 7 7 7"/>'), right:svg('<path d="m9 5 7 7-7 7"/>'), tick:svg('<path d="m5 12 5 5 9-10"/>'), eye:svg('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'), off:svg('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM4 4l16 16"/>'), close:svg('<path d="M6 6l12 12M18 6 6 18"/>') };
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
function clean(raw){ // kiểm tra mọi dữ liệu đọc vào, kể cả file sao lưu
  const r = obj(raw), s = { v:1, name:String(r.name||''), budget:Math.max(0,+r.budget||0), theme:['light','dark'].includes(r.theme)?r.theme:'auto', habits:[], log:{}, tx:[], days:{}, events:[], todos:[] };
  s.habits = arr(r.habits).filter(h=>h&&h.name).map(h=>({id:String(h.id||uid()),name:String(h.name),emoji:String(h.emoji||'🌱'),start:isDate(h.start)?h.start:today()}));
  s.tx = arr(r.tx).filter(t=>t&&+t.amount>0&&isDate(t.date)).map(t=>({id:String(t.id||uid()),type:t.type==='in'?'in':'out',amount:+t.amount,cat:Object.hasOwn(CATS,t.cat)?t.cat:'khac',note:String(t.note||''),date:t.date}));
  s.events = arr(r.events).filter(e=>e&&e.title&&isDate(e.date)).map(e=>({id:String(e.id||uid()),title:String(e.title),date:e.date,time:/^\d{2}:\d{2}$/.test(e.time)?e.time:'',repeat:['month','year'].includes(e.repeat)?e.repeat:''}));
  s.todos = arr(r.todos).filter(t=>t&&t.text&&isDate(t.date)).map(t=>({id:String(t.id||uid()),text:String(t.text),date:t.date,done:!!t.done}));
  for (const [k,v] of Object.entries(obj(r.log))) if (isDate(k)) s.log[k] = arr(v).map(String);
  for (const [k,v] of Object.entries(obj(r.days))) if (isDate(k)) { const d=obj(v); s.days[k] = {mood:MOODS[d.mood]?+d.mood:null,text:String(d.text||'')}; }
  return s;
}
let S;
try { S = clean(JSON.parse(localStorage.getItem(KEY)) || {habits:[{id:'nuoc',name:'Uống đủ nước',emoji:'💧'},{id:'sach',name:'Đọc sách 15 phút',emoji:'📖'},{id:'ngu',name:'Ngủ trước 23 giờ',emoji:'😴'}]}); }
catch { S = clean({}); }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { toast('Không lưu được. Bộ nhớ trình duyệt đầy hoặc đang ở chế độ ẩn danh.'); return false; } }

let tab = 'today', day = today(), jday = today(), month = today().slice(0,7), week = 0, seen = today();
const done = (id,k) => (S.log[k]||[]).includes(id);
function streak(id){ let k = today(), n = 0; if (!done(id,k)) k = add(k,-1); while (done(id,k)) { n++; k = add(k,-1); } return n; }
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
const moodPick = k => `<div class="moods" role="group" aria-label="Cảm xúc">${MOODS.map(([e,n],i)=>`<button data-a="mood" data-k="${k}" data-i="${i}" aria-pressed="${S.days[k]?.mood===i}"><b aria-hidden="true">${e}</b>${n}</button>`).join('')}</div>`;
const eventRow = (e,k) => `<button class="row" data-a="event" data-id="${esc(e.id)}"><span class="grow">${esc(e.title)}<small>${k?short(k):''}${k&&e.time?', ':''}${e.time}${e.repeat?`${k||e.time?' · ':''}${REP[e.repeat]}`:''}</small></span></button>`;
const txRow = t => `<button class="row" data-a="tx" data-id="${esc(t.id)}"><span class="emo" aria-hidden="true">${t.type==='in'?'💰':CATS[t.cat][0]}</span><span class="grow">${esc(t.note||(t.type==='in'?'Thu nhập':CATS[t.cat][1]))}<small>${short(t.date)}</small></span><span class="num ${t.type}">${t.type==='in'?'+':'−'}${cash(t.amount)}</span></button>`;
const todosOn = k => S.todos.filter(t=>t.date===k || (k===today() && !t.done && t.date<k));
const todoBox = k => todosOn(k).map(t=>`<div class="row"><button class="todo" data-a="todo" data-id="${esc(t.id)}" aria-pressed="${t.done}" aria-label="Xong: ${esc(t.text)}"><span class="tick">${I.tick}</span></button><button class="grow name" data-a="todoform" data-id="${esc(t.id)}">${esc(t.text)}${t.date<k?`<small>Từ ${short(t.date).toLowerCase()}</small>`:''}</button>${!t.done&&t.date<=today()&&k===today()?`<button class="link" data-a="later" data-id="${esc(t.id)}">Để mai</button>`:''}</div>`).join('') +
  `<form class="quick" data-k="${k}"><input name="text" maxlength="160" autocomplete="off" enterkeyhint="done" aria-label="Việc mới" placeholder="Thêm việc cần làm"><button class="btn alt">Thêm</button></form>`;
const monthNav = () => `<div class="monthnav"><button class="icon" data-a="month" data-n="-1" aria-label="Tháng trước">${I.left}</button><h2>${monthName(month)}</h2><button class="icon" data-a="month" data-n="1" aria-label="Tháng sau">${I.right}</button></div>`;
const gear = `<button class="icon" data-a="settings" aria-label="Cài đặt">${I.gear}</button>`;
const header = (t,sub='') => `<header class="top"><div><h1>${t}</h1>${sub?`<p class="muted">${sub}</p>`:''}</div>${gear}</header>`;

const V = {
  today(){
    const k = today(), h = new Date().getHours(), hi = h<11?'Chào buổi sáng':h<14?'Chào buổi trưa':h<18?'Chào buổi chiều':'Chào buổi tối';
    const n = S.habits.filter(x=>done(x.id,k)).length, spent = sum(S.tx.filter(t=>t.date===k),'out');
    const up = []; for (let i=0;i<4;i++) { const d = add(k,i); eventsOn(d).forEach(e=>up.push(eventRow(e,d))); }
    return header(hi+(S.name?`, ${esc(S.name)}`:''), long(k)) +
    `<section class="card"><div class="head"><h2>Hôm nay bạn thấy sao?</h2></div>${moodPick(k)}</section>
    <section class="card"><div class="head"><h2>Việc cần làm</h2></div>${todoBox(k)}</section>
    <section class="card"><div class="head"><h2>Thói quen</h2>${S.habits.length?`<span class="muted">${n}/${S.habits.length} xong</span>`:''}</div>
    ${S.habits.map(x=>`<button class="row" data-a="habit" data-id="${esc(x.id)}" data-k="${k}" aria-pressed="${done(x.id,k)}"><span class="emo" aria-hidden="true">${esc(x.emoji)}</span><span class="grow">${esc(x.name)}</span><span class="tick">${I.tick}</span></button>`).join('')||`<p class="empty">Chưa có thói quen nào.</p><button class="btn alt" data-a="habitform">Thêm thói quen</button>`}${S.habits.length?`<div class="bar"><i style="width:${monthRate()}%"></i></div><p class="muted">Tháng này đã hoàn thành ${monthRate()}%</p>`:''}</section>
    <section class="card"><div class="head"><h2>Đã chi hôm nay</h2>${eye()}</div><p class="big">${cash(spent)}</p><button class="btn" style="margin-top:12px" data-a="tx">Ghi khoản chi</button></section>
    <section class="card"><div class="head"><h2>Hôm nay và 3 ngày tới</h2><button class="link" data-a="event">Thêm</button></div>${up.join('')||'<p class="empty">Không có lịch nào sắp tới.</p>'}</section>
    <section class="card"><div class="head"><h2>Nhật ký</h2></div><button class="btn alt" data-a="write">${S.days[k]?.text?'Viết tiếp hôm nay':'Viết vài dòng'}</button></section>`;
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
  journal(){
    const old = Object.keys(S.days).filter(k=>k!==jday&&(S.days[k].text||S.days[k].mood!=null)).sort().reverse();
    return header('Nhật ký') + `<section class="card"><div class="monthnav"><button class="icon" data-a="jday" data-n="-1" aria-label="Ngày trước">${I.left}</button><h2 style="text-align:center">${long(jday)}</h2><button class="icon" data-a="jday" data-n="1" aria-label="Ngày sau" ${jday>=today()?'style="visibility:hidden"':''}>${I.right}</button></div>${moodPick(jday)}
    <textarea id="jtext" data-k="${jday}" aria-label="Nội dung nhật ký" placeholder="Hôm nay có gì đáng nhớ?">${esc(S.days[jday]?.text)}</textarea><p class="muted" style="margin-top:8px">Tự lưu khi bạn viết.</p></section>
    ${old.length?`<section class="card"><div class="head"><h2>Những ngày trước</h2></div>${old.map(k=>{const d=S.days[k],x=d.text;return `<button class="row" data-a="open" data-k="${k}"><span class="emo" aria-hidden="true">${d.mood!=null?MOODS[d.mood][0]:'📝'}</span><span class="grow">${esc(x.slice(0,110)||MOODS[d.mood][1])}${x.length>110?'…':''}<small>${short(k)}</small></span></button>`}).join('')}</section>`:''}`;
  },
  cal(){
    const first = month+'-01', off = (parse(first).getDay()+6)%7, n = new Date(+month.slice(0,4),+month.slice(5),0).getDate();
    const cells = Array.from({length:n},(_,i)=>{ const k = add(first,i), m = S.days[k]?.mood, ev = eventsOn(k).length + S.todos.filter(t=>t.date===k&&!t.done).length; return `<button data-a="day" data-k="${k}" class="${k===today()?'now':''}" aria-pressed="${k===day}" aria-label="${long(k)}${ev?`, ${ev} mục`:''}">${i+1}<em>${m!=null?MOODS[m][0]:''}${ev?'<i class="dot"></i>':''}</em></button>`; }).join('');
    const d = S.days[day], sp = sum(S.tx.filter(t=>t.date===day),'out'), hb = S.habits.filter(x=>done(x.id,day)).length;
    return header('Lịch') + monthNav() + `<section class="card" style="padding:10px"><div class="cal">${WD.map(w=>`<span>${w}</span>`).join('')}${'<i></i>'.repeat(off)}${cells}</div></section>
    <section class="card"><div class="head"><h2>${long(day)}</h2></div>${eventsOn(day).map(e=>eventRow(e)).join('')||'<p class="empty">Chưa có lịch cho ngày này.</p>'}
    <h2 style="margin:14px 0 4px">Việc cần làm</h2>${todoBox(day)}
    <p class="muted" style="margin:14px 0 12px">Đã chi ${cash(sp)}. Xong ${hb} thói quen.${d?.mood!=null?` Cảm xúc: ${MOODS[d.mood][1].toLowerCase()}.`:''}</p>
    <div class="stack"><button class="btn" data-a="event">Thêm lịch</button>${d?.text?`<button class="btn alt" data-a="open" data-k="${day}">Đọc nhật ký ngày này</button>`:''}</div></section>`;
  }
};

const HUES = [265,350,150,195,130,235,25,60,90,45,310,220]; // màu của từng tháng, từ tháng 1 đến tháng 12
function render(up){
  document.documentElement.dataset.theme = S.theme==='auto' ? (matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light') : S.theme;
  document.documentElement.style.setProperty('--h', HUES[new Date().getMonth()]);
  $('meta[name=theme-color]').content = getComputedStyle(document.body).backgroundColor;
  const a = document.activeElement?.dataset, sel = a?.a && !up ? '[data-a="'+a.a+'"]'+['id','k','i','n'].filter(x=>a[x]!=null).map(x=>`[data-${x}="${CSS.escape(a[x])}"]`).join('') : '';
  $('#view').innerHTML = V[tab]();
  $('#nav').innerHTML = TABS.map(([id,n,p])=>`<button data-a="tab" data-id="${id}" ${id===tab?'aria-current="page"':''}>${svg(p)}${n}</button>`).join('');
  if (sel) $(sel)?.focus({preventScroll:true});
  if (up) scrollTo(0,0);
}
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
  event(id){
    const e = S.events.find(x=>x.id===id) || {title:'',date:tab==='cal'?day:today(),time:'',repeat:''};
    sheet(id?'Sửa lịch':'Thêm lịch', `<label>Nội dung<input name="title" required maxlength="120" value="${esc(e.title)}" placeholder="Ví dụ: sinh nhật mẹ" autofocus></label><label>Ngày<input type="date" name="date" required value="${e.date}"></label><label>Giờ (không bắt buộc)<input type="time" name="time" value="${e.time}"></label><fieldset><legend>Lặp lại</legend>${chips('repeat',[['','Không'],['month','Hằng tháng'],['year','Hằng năm']],e.repeat)}</fieldset>${foot('events',id)}`,
    f => { if (!f.title.trim()) return false; put('events',id,{title:f.title.trim(),date:f.date,time:f.time,repeat:f.repeat}); });
  },
  habitform(id){
    const h = S.habits.find(x=>x.id===id) || {name:'',emoji:'🌱'};
    sheet(id?'Sửa thói quen':'Thêm thói quen', `<label>Tên thói quen<input name="name" required maxlength="60" value="${esc(h.name)}" placeholder="Ví dụ: đi bộ 20 phút" autofocus></label><fieldset><legend>Biểu tượng</legend>${chips('emoji',[...new Set([...EMO,h.emoji])].map(e=>[e,esc(e)]),h.emoji)}</fieldset>${foot('habits',id)}`,
    f => { if (!f.name.trim()) return false; put('habits',id,{name:f.name.trim(),emoji:f.emoji,...(id?{}:{start:today()})}); });
  },
  todoform(id){
    const t = S.todos.find(x=>x.id===id); if (!t) return;
    sheet('Sửa việc', `<label>Việc cần làm<input name="text" required maxlength="160" value="${esc(t.text)}"></label><label>Ngày<input type="date" name="date" required value="${t.date}"></label>${foot('todos',id)}`,
    f => { if (!f.text.trim()) return false; put('todos',id,{text:f.text.trim(),date:f.date}); });
  },
  settings(){
    sheet('Cài đặt', `<label>Tên của bạn<input name="name" maxlength="40" value="${esc(S.name)}"></label><label>Ngân sách mỗi tháng (đồng)<input name="budget" data-money inputmode="numeric" autocomplete="off" placeholder="Để trống nếu không dùng" value="${S.budget?S.budget.toLocaleString('vi-VN'):''}"></label>
    <fieldset><legend>Giao diện</legend>${chips('theme',[['auto','Theo máy'],['light','Sáng'],['dark','Tối']],S.theme)}</fieldset><button class="btn">Lưu</button>
    <h2 style="margin:24px 0 6px">Sao lưu</h2><p class="muted" style="margin-bottom:12px">Dữ liệu chỉ nằm trong trình duyệt của máy này. Hãy tải file sao lưu thỉnh thoảng, và dùng file đó khi đổi máy.</p>
    <div class="stack"><button type="button" class="btn alt" data-a="export">Tải file sao lưu</button><button type="button" class="btn alt" data-a="import">Khôi phục từ file</button><button type="button" class="btn danger" data-a="wipe">Xoá toàn bộ dữ liệu</button></div>`,
    f => { S.name=f.name.trim(); S.budget=digits(f.budget); S.theme=f.theme; });
  }
};

const A = {
  tab(d){ tab=d.id; month=today().slice(0,7); day=jday=today(); week=0; render(true); },
  mood(d){ const x = S.days[d.k] ||= {mood:null,text:''}; x.mood = x.mood===+d.i ? null : +d.i; save(); render(); },
  habit(d){ const l = S.log[d.k]||[]; S.log[d.k] = l.includes(d.id) ? l.filter(x=>x!==d.id) : [...l,d.id]; save(); render(); },
  todo(d){ const t = S.todos.find(x=>x.id===d.id); t.done = !t.done; if (t.done && t.date<today()) t.date = today(); save(); render(); },
  later(d){ S.todos.find(x=>x.id===d.id).date = add(today(),1); save(); render(); toast('Đã chuyển sang ngày mai.'); },
  todoform(d){ F.todoform(d.id); },
  eye(){ showMoney = !showMoney; render(); },
  month(d){ month=shiftMonth(month,+d.n); if (tab==='cal') day = month===today().slice(0,7) ? today() : month+'-01'; render(); },
  week(d){ week=Math.min(0,week+ +d.n); render(); },
  jday(d){ const k=add(jday,+d.n); if (k<=today()) jday=k; render(); },
  day(d){ day=d.k; render(); },
  open(d){ tab='journal'; jday=d.k; render(true); },
  write(){ tab='journal'; jday=today(); render(true); $('#jtext').focus(); },
  tx(d){ F.tx(d.id); }, event(d){ F.event(d.id); }, habitform(d){ F.habitform(d.id); }, settings(){ F.settings(); },
  close(){ $('#sheet').close(); },
  del(d){ if (!confirm('Xoá mục này?')) return; S[d.list]=S[d.list].filter(x=>x.id!==d.id); if (d.list==='habits') for (const k in S.log) S.log[k]=S.log[k].filter(x=>x!==d.id); save(); $('#sheet').close(); render(); toast('Đã xoá.'); },
  export(){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'})); a.download=`so-tay-${today()}.json`; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000); },
  import(){ const i=document.createElement('input'); i.type='file'; i.accept='.json,application/json'; i.onchange=async()=>{ try { const r=JSON.parse(await i.files[0].text()); if (!r||!Array.isArray(r.habits)||!Array.isArray(r.tx)) throw 0; if (!confirm('Dữ liệu trong file sẽ thay thế toàn bộ dữ liệu hiện tại. Tiếp tục?')) return; S=clean(r); if (save()) toast('Đã khôi phục.'); $('#sheet').close(); render(true); } catch { toast('File này không phải file sao lưu của sổ tay.'); } }; i.click(); },
  wipe(){ if (!confirm('Xoá toàn bộ thói quen, việc cần làm, chi tiêu, nhật ký và lịch? Không thể hoàn tác.')) return; S=clean({}); save(); $('#sheet').close(); render(true); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b.dataset); else if (e.target.id==='sheet') e.target.close(); });
document.addEventListener('submit', e => { if (!e.target.matches('.quick')) return; e.preventDefault(); const text = e.target.elements.text.value.trim(); if (!text) return; S.todos.push({id:uid(),text,date:e.target.dataset.k,done:false}); save(); render(); $('.quick input').focus(); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id==='jtext') { const x = S.days[t.dataset.k] ||= {mood:null,text:''}; x.text=t.value; save(); }
  if (t.dataset.money!=null) { const n=digits(t.value.slice(0,16)); t.value=n?n.toLocaleString('vi-VN'):''; }
  if (t.name==='type') $('#cats').hidden = t.value==='in';
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && seen!==today()) { seen=day=jday=today(); month=seen.slice(0,7); week=0; render(); } });
addEventListener('storage', e => { if (e.key===KEY && e.newValue) { try { S=clean(JSON.parse(e.newValue)); render(); } catch {} } });
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => render());
render();
navigator.storage?.persist?.();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});
