// Логика сайта RailConnect.
// Здесь хранятся данные операторов, поиск, сравнение и обработка кнопок.

const WARN='Указанные параметры являются информационными и требуют подтверждения у оператора. Итоговая стоимость и условия перевозки определяются индивидуально.';
const TBD='Уточняется у оператора';
const OPS=[
{
    id:'pgk',name:'ПГК',full:'Первая грузовая компания',spec:'Универсальный подвижной состав',desc:'Один из крупнейших операторов грузовых вагонов в России.',serv:['Предоставление вагонов','Транспортно-логистические услуги'],wag:['Полувагон','Цистерна','Платформа'],site:'https://www.pgk.ru/'
}
,
{
    id:'fgk',name:'ФГК',full:'Федеральная грузовая компания',spec:'Оператор вагонного парка',desc:'Оператор грузовых вагонов, входящий в группу РЖД.',serv:['Предоставление вагонов'],wag:[],site:'https://www.fgk.ru/'
}
,
{
    id:'ntk',name:'НТК',full:'Национальная транспортная компания',spec:'Транспортные услуги',desc:'Национальная транспортная компания, оказывающая услуги в сфере железнодорожных перевозок.',serv:['Транспортные услуги'],wag:[],site:'https://www.ntk-corp.ru/'
}
,
{
    id:'atlant',name:'Атлант',full:'Атлант',spec:'Уточняется',desc:'Оператор подвижного состава. Подробности уточняются у компании.',serv:[],wag:[],site:''
}
,
{
    id:'transoil',name:'Трансойл',full:'Трансойл',spec:'Перевозка нефтеналивных грузов',desc:'Оператор подвижного состава, специализирующийся на цистернах для нефтеналивных грузов.',serv:['Предоставление цистерн'],wag:['Цистерна'],site:''
}
];
const WT=['Полувагон','Цистерна','Платформа','Крытый вагон'],CK=['Уголь','Металл','Нефтепродукты','Руда'];
// comps: аренда, гружёный, порожний, подготовка, охрана, допплатежи (условные ₽ за вагон)
const OFF=[
{
    id:1,op:'pgk',from:'Новокузнецк',to:'Новороссийск',cargo:'Уголь',kind:'Уголь',wag:'Полувагон',n:120,days:5,c:[9500,62000,31000,0,0,1500],free:3,over:2800,inc:['Предоставление вагона','Оформление перевозки'],svc:['Трекинг вагонов']
}
,
{
    id:2,op:'fgk',from:'Новокузнецк',to:'Новороссийск',cargo:'Уголь',kind:'Уголь',wag:'Полувагон',n:80,days:7,c:[8800,62000,29500,0,0,2500],free:2,over:3100,inc:['Предоставление вагона'],svc:[]
}
,
{
    id:3,op:'ntk',from:'Новокузнецк',to:'Новороссийск',cargo:'Уголь',kind:'Уголь',wag:'Полувагон',n:200,days:10,c:[10200,62000,32000,0,0,0],free:4,over:2500,inc:['Предоставление вагона','Сопровождение заявки'],svc:['Электронный документооборот']
}
,
{
    id:4,op:'transoil',from:'Омск',to:'Усть-Луга',cargo:'Нефтепродукты',kind:'Нефтепродукты',wag:'Цистерна',n:60,days:6,c:[12000,88000,41000,6500,4000,2000],free:3,over:3500,inc:['Предоставление цистерны','Подготовка (промывка, пропарка)'],svc:['Охрана груза']
}
,
{
    id:5,op:'pgk',from:'Омск',to:'Усть-Луга',cargo:'Нефтепродукты',kind:'Нефтепродукты',wag:'Цистерна',n:90,days:8,c:[11500,88000,40000,7000,0,1500],free:2,over:3300,inc:['Предоставление цистерны'],svc:['Трекинг вагонов']
}
,
{
    id:6,op:'pgk',from:'Магнитогорск',to:'Санкт-Петербург',cargo:'Металлопрокат',kind:'Металл',wag:'Платформа',n:40,days:4,c:[7800,54000,26000,0,3000,1000],free:3,over:2200,inc:['Предоставление платформы'],svc:['Охрана груза']
}
,
{
    id:7,op:'ntk',from:'Магнитогорск',to:'Санкт-Петербург',cargo:'Металлопрокат',kind:'Металл',wag:'Платформа',n:70,days:9,c:[8300,54000,27000,0,0,2000],free:3,over:2400,inc:['Предоставление платформы','Сопровождение заявки'],svc:[]
}
];
const SV=[
{
    n:'ЭТП «Грузовые перевозки» РЖД',ab:'ЭТП',d:'Электронная торговая площадка РЖД для заказа перевозок и услуг.',f:['Поиск вагонов и предложений поставщиков','Заказ перевозки','Спотовые сделки','Заказ терминальных услуг','Отслеживание вагонов и контейнеров','Электронный документооборот'],u:'https://www.digitalrzd.ru/etpgp'
}
,
{
    n:'РЖД Маркет',ab:'РМ',d:'Цифровая торговая платформа с железнодорожной доставкой.',f:['Информация о платформе','Электронная торговля с железнодорожной доставкой'],u:'https://www.digitalrzd.ru/'
}
,
{
    n:'ПГК Онлайн',ab:'ПГК',d:'Цифровые инструменты Первой грузовой компании.',f:['Взаимодействие с клиентами','Цифровые сервисы оператора'],u:'https://www.pgk.ru/'
}
,
{
    n:'Личный кабинет ФГК',ab:'ФГК',d:'Сервисы Федеральной грузовой компании.',f:['Информация о сервисах оператора'],u:'https://www.fgk.ru/'
}
,
{
    n:'НТК',ab:'НТК',d:'Услуги и направления деятельности Национальной транспортной компании.',f:['Информация об услугах и направлениях'],u:'https://www.ntk-corp.ru/'
}
];
const S= {
    cmp:[],fav:[],hist:[],q: {
    }
    ,flt: {
    }
    ,cat: {
        q:'',spec:'',wag:'',sort:'name'
    }
    ,toast:''
}
;
const $=s=>document.querySelector(s),opn=id=>OPS.find(o=>o.id===id),fm=n=>n.toLocaleString('ru-RU')+' ₽';
const tot=o=>o.c.reduce((a,b)=>a+b,0),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const opts=(a,all)=>(all?`<option value="">${all}</option>`:'')+a.map(x=>`<option>${x}</option>`).join('');
const stations=[...new Set(OFF.flatMap(o=>[o.from,o.to]))];
const dl='<datalist id="st">'+stations.map(s=>`<option value="${s}">`).join('')+'</datalist>';
function toast(t){S.toast=t;let e=$('#toast');if(e)e.remove();e=document.createElement('div');e.id='toast';e.className='toast';e.setAttribute('role','status');e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),2600)}
function qform(full){const q=S.q;return `<form data-form="search" class="grid ${full?'g3':'g4'}">
<label class="f">Станция отправления<input name="from" list="st" value="${esc(q.from)}" placeholder="Например, Омск"></label>
<label class="f">Станция назначения<input name="to" list="st" value="${esc(q.to)}"></label>
<label class="f">${full?'Наименование груза':'Тип груза'}<input name="cargo" value="${esc(q.cargo)}"></label>
${full?'<label class="f">Код груза (при наличии)<input name="code" inputmode="numeric"></label>':''}
<label class="f">Тип подвижного состава<select name="wag">${opts(WT,'Любой')}</select></label>
<label class="f">Количество вагонов<input name="n" type="number" min="1" value="${esc(q.n)}"></label>
<label class="f">Желаемая дата отправки<input name="date" type="date" value="${esc(q.date)}"></label>
${full?'<label class="f" style="grid-column:1/-1">Дополнительные требования<textarea name="req" rows="2"></textarea></label>':''}
<div style="display:flex;align-items:end"><button class="btn" style="width:100%">Найти предложения</button></div></form>`}
function offerCard(o,det){const p=opn(o.op),w=S.cmp.includes(o.id),f=S.fav.includes(o.id);
return `<article class="card"><div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">${p.name}</h3><span class="demo">Условные данные</span></div>
<p class="mut" style="margin:.3em 0 .8em">${o.from} → ${o.to} · ${o.cargo} · ${o.wag}</p>
<dl class="kv"><dt>Доступно вагонов</dt><dd>${o.n}</dd><dt>Срок подачи</dt><dd>~${o.days} сут.</dd><dt>Расчётная стоимость за вагон</dt><dd>≈ ${fm(tot(o))}</dd></dl>
${det?detail(o):''}
<p class="warn" style="margin:12px 0">${WARN}</p>
<div class="row"><button class="btn sm ${w?'ghost':''}" data-act="cmp" data-id="${o.id}">${w?'Убрать из сравнения':'Добавить к сравнению'}</button>
<button class="btn sm ghost" data-act="fav" data-id="${o.id}">${f?'★ В избранном':'☆ В избранное'}</button>
<a class="btn sm ghost" href="#request" data-act="req" data-id="${o.id}">Отправить запрос оператору</a>
${det?'':`<a class="btn sm ghost" href="#offer-${o.id}">Подробнее</a>`}
<a class="btn sm ghost" href="#operator-${o.op}">Подробнее об операторе</a></div></article>`}
function detail(o){const L=['Плата за предоставление вагона','Тариф за гружёный рейс','Порожний пробег','Подготовка вагона (промывка, пропарка)','Охрана груза','Дополнительные платежи'];
return `<h4 style="margin:16px 0 6px">Структура стоимости <span class="demo">условно, за вагон</span></h4><dl class="kv">${L.map((l,i)=>`<dt>${l}</dt><dd>${o.c[i]?fm(o.c[i]):'не требуется / 0 ₽'}</dd>`).join('')}<dt class="tot">Итого (расчётно)</dt><dd class="tot">${fm(tot(o))}</dd></dl>
<h4 style="margin:16px 0 6px">Условия перевозки</h4><dl class="kv"><dt>Бесплатный простой</dt><dd>${o.free} сут.</dd><dt>Сверхнормативный простой</dt><dd>${fm(o.over)}/сут.</dd><dt>Подача и возврат вагонов</dt><dd>по согласованию</dd><dt>Доп. требования</dt><dd>${TBD.toLowerCase()}</dd></dl>
<h4 style="margin:16px 0 6px">Что входит в стоимость</h4><p>${o.inc.map(x=>`<span class="tag">${x}</span>`).join('')}</p>`}
function opCard(o){return `<article class="card"><div class="ico">${o.name.slice(0,2)}</div><h3>${o.name}</h3><p class="mut" style="margin:0 0 8px">${o.full}</p><p>${o.desc}</p>
<p><b>Специализация:</b> ${o.spec}</p><p><b>Услуги:</b> ${o.serv.length?o.serv.map(x=>`<span class="tag">${x}</span>`).join(''):TBD}</p>
<p><b>Вагоны:</b> ${o.wag.length?o.wag.map(x=>`<span class="tag">${x}</span>`).join(''):TBD}</p>
<p><b>Сайт:</b> ${o.site?`<a href="${o.site}" target="_blank" rel="noopener">${o.site.replace('https://','')}</a>`:'ссылка уточняется'}</p>
<a class="btn sm" href="#operator-${o.id}">Подробнее</a></article>`}
function results(){const f=S.flt,q=S.q;let r=OFF.filter(o=>(!q.from||o.from.toLowerCase().includes(q.from.toLowerCase()))&&(!q.to||o.to.toLowerCase().includes(q.to.toLowerCase()))&&(!q.wag||o.wag===q.wag)&&(!q.cargo||o.cargo.toLowerCase().includes(q.cargo.toLowerCase())||o.kind.toLowerCase().includes(q.cargo.toLowerCase()))&&(!q.n||o.n>=+q.n)
&&(!f.wag||o.wag===f.wag)&&(!f.kind||o.kind===f.kind)&&(!f.price||tot(o)<=+f.price)&&(!f.days||o.days<=+f.days)&&(!f.n||o.n>=+f.n)&&(!f.svc||o.svc.includes(f.svc)));
return r}
const V={
home(){return `<div class="hero"><svg viewBox="0 0 900 260" fill="none" aria-hidden="true"><g fill="#16345c" stroke="#2a4f86"><rect x="20" y="120" width="130" height="70" rx="6"/><rect x="160" y="120" width="130" height="70" rx="6"/><rect x="300" y="120" width="130" height="70" rx="6"/><rect x="440" y="120" width="130" height="70" rx="6"/><rect x="580" y="100" width="160" height="90" rx="8" fill="#1F5EFF"/><rect x="740" y="130" width="120" height="60" rx="6"/></g><g fill="#0B1F3A" stroke="#2a4f86"><circle cx="60" cy="205" r="12"/><circle cx="120" cy="205" r="12"/><circle cx="200" cy="205" r="12"/><circle cx="260" cy="205" r="12"/><circle cx="340" cy="205" r="12"/><circle cx="400" cy="205" r="12"/><circle cx="480" cy="205" r="12"/><circle cx="540" cy="205" r="12"/><circle cx="630" cy="205" r="12"/><circle cx="700" cy="205" r="12"/></g><path d="M0 220H900M0 232H900" stroke="#2a4f86" stroke-width="3"/></svg>
<div class="wrap"><h1>Железнодорожная логистика в едином цифровом пространстве</h1><p>Находите операторов, сравнивайте условия перевозки и выбирайте оптимальные логистические решения в одном месте.</p>
<div class="row"><a class="btn" href="#search">Найти перевозку</a><a class="btn light" href="#catalog">Каталог операторов</a></div></div></div>
<div class="wrap quick"><div class="panel">${qform(false)}</div></div>
<section><div class="wrap"><h2>Возможности платформы</h2><div class="grid g4">
${[['Единый каталог операторов','Информация о компаниях и их услугах.','К'],['Сравнение предложений','Сопоставление стоимости и условий перевозки.','С'],['Удобный поиск','Фильтры по маршрутам, грузам и типам вагонов.','П'],['Цифровые сервисы','Быстрый переход к платформам РЖД и операторов.','Ц']].map(x=>`<div class="card"><div class="ico">${x[2]}</div><h3>${x[0]}</h3><p class="mut">${x[1]}</p></div>`).join('')}</div></div></section>
<section style="padding-top:0"><div class="wrap"><h2>Популярные операторы</h2><div class="grid g3">${OPS.map(opCard).join('')}</div></div></section>
<section style="padding-top:0"><div class="wrap"><h2>Как работает платформа</h2><div class="grid g4 steps">
${['Вы указываете параметры перевозки.','Платформа подбирает предложения из каталога.','Вы сравниваете стоимость и условия.','Вы переходите к оператору или отправляете запрос.'].map(t=>`<div class="card"><p style="margin:0">${t}</p></div>`).join('')}</div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="cta"><h2>Найдите оптимальное решение для вашей перевозки</h2><a class="btn light" href="#search">Начать поиск</a></div></div></section>`},
catalog(){const c=S.cat;let r=OPS.filter(o=>(!c.q||(o.name+o.full).toLowerCase().includes(c.q.toLowerCase()))&&(!c.spec||o.spec===c.spec)&&(!c.wag||o.wag.includes(c.wag)));
r.sort((a,b)=>c.sort==='wag'?b.wag.length-a.wag.length:a.name.localeCompare(b.name,'ru'));
return `<section><div class="wrap"><h2>Каталог операторов</h2><p class="mut">Данные носят общий характер. Всё, что не подтверждено, отмечено как «уточняется у оператора».</p>
<div class="bar"><label class="f">Поиск по названию<input data-cat="q" value="${esc(c.q)}"></label>
<label class="f">Специализация<select data-cat="spec">${opts([...new Set(OPS.map(o=>o.spec))],'Все').replace(`>${esc(c.spec)}<`,` selected>${esc(c.spec)}<`)}</select></label>
<label class="f">Вид вагонов<select data-cat="wag">${opts(WT,'Все').replace(`>${c.wag}<`,` selected>${c.wag}<`)}</select></label>
<label class="f">Сортировка<select data-cat="sort"><option value="name">По названию</option><option value="wag" ${c.sort==='wag'?'selected':''}>По числу типов вагонов</option></select></label>
<button class="btn ghost" data-act="catreset">Сбросить</button></div>
<div class="grid g3">${r.map(opCard).join('')||'<p>Ничего не найдено. Сбросьте фильтры.</p>'}</div></div></section>`},
operator(id){const o=opn(id);if(!o)return V.notfound();const of=OFF.filter(x=>x.op===id);
return `<section><div class="wrap"><a href="#catalog">← Каталог</a><h2 style="margin-top:12px">${o.name} — ${o.full}</h2><p style="max-width:44em">${o.desc}</p>
<div class="grid g2"><div class="card"><h3>Сведения</h3><p><b>Специализация:</b> ${o.spec}</p><p><b>Услуги:</b> ${o.serv.join(', ')||TBD}</p><p><b>Вагоны:</b> ${o.wag.join(', ')||TBD}</p><p><b>Парк, тарифы, контакты:</b> ${TBD}</p>
${o.site?`<a class="btn" href="${o.site}" target="_blank" rel="noopener">Официальный сайт</a>`:'<p class="mut">Ссылка на официальный сайт уточняется.</p>'}</div>
<div class="card"><h3>Демонстрационные предложения</h3>${of.length?of.map(x=>`<p><a href="#offer-${x.id}">${x.from} → ${x.to}</a>, ${x.wag} <span class="demo">условно</span></p>`).join(''):'<p class="mut">Демонстрационных предложений нет.</p>'}</div></div></div></section>`},
search(){const f=S.flt,r=results();
return `<section><div class="wrap"><h2>Поиск железнодорожной перевозки</h2><div class="panel">${qform(true)}</div>
${S.hist.length?`<p class="mut">Недавние запросы: ${S.hist.map((h,i)=>`<a href="#search" data-act="hist" data-id="${i}">${esc(h.l)}</a>`).join(' · ')}</p>`:''}
<h3 style="margin-top:28px">Фильтры</h3><div class="bar">
<label class="f">Тип вагона<select data-flt="wag">${opts(WT,'Любой')}</select></label><label class="f">Вид груза<select data-flt="kind">${opts(CK,'Любой')}</select></label>
<label class="f">Стоимость до, ₽/вагон<input data-flt="price" type="number" min="0" step="1000" value="${esc(f.price)}"></label><label class="f">Подача до, сут.<input data-flt="days" type="number" min="1" value="${esc(f.days)}"></label>
<label class="f">Вагонов не менее<input data-flt="n" type="number" min="1" value="${esc(f.n)}"></label><label class="f">Доп. услуги<select data-flt="svc">${opts(['Охрана груза','Трекинг вагонов','Электронный документооборот'],'Любые')}</select></label>
<button class="btn ghost" data-act="fltreset">Сбросить</button></div>
<p class="mut">Найдено предложений: ${r.length}. Все предложения — демонстрационные.</p>
<div class="grid g3">${r.map(o=>offerCard(o)).join('')||'<div class="card">По заданным параметрам демо-предложений нет. Измените маршрут или сбросьте фильтры.</div>'}</div></div></section>`},
offer(id){const o=OFF.find(x=>x.id==id);if(!o)return V.notfound();return `<section><div class="wrap" style="max-width:760px"><a href="#search">← К результатам</a><div style="margin-top:12px">${offerCard(o,1)}</div></div></section>`},
compare(){const L=S.cmp.map(i=>OFF.find(o=>o.id===i));if(!L.length)return `<section><div class="wrap"><h2>Сравнение предложений</h2><div class="card">Список пуст. Добавьте предложения из <a href="#search">поиска</a>.</div></div></section>`;
const rows=[['Оператор',o=>opn(o.op).name],['Маршрут',o=>o.from+' → '+o.to],['Тип вагона',o=>o.wag],['Предоставление вагона',o=>fm(o.c[0])],['Гружёный рейс',o=>fm(o.c[1])],['Порожний пробег',o=>fm(o.c[2])],['Подготовка и охрана',o=>fm(o.c[3]+o.c[4])],['Дополнительные платежи',o=>fm(o.c[5])],['Итого (расчётно, за вагон)',o=>fm(tot(o))],['Доступно вагонов',o=>o.n],['Срок подачи',o=>o.days+' сут.'],['Бесплатный простой',o=>o.free+' сут.'],['Сверхнорматив. простой',o=>fm(o.over)+'/сут.'],['Доп. услуги',o=>o.svc.join(', ')||'—']];
return `<section><div class="wrap"><h2>Сравнение предложений</h2><p class="mut">Подсвечены строки, где условия различаются. Платформа не выбирает «лучшее» предложение — оценивайте все условия.</p>
<div class="scroll"><table><tr><th></th>${L.map(o=>`<th>${opn(o.op).name}<br><button class="btn sm ghost" data-act="cmp" data-id="${o.id}">Удалить</button></th>`).join('')}</tr>
${rows.map(r=>{const v=L.map(r[1]);const d=new Set(v).size>1&&L.length>1;return `<tr><th style="position:static">${r[0]}</th>${v.map(x=>`<td class="${d?'d':''}">${x}</td>`).join('')}</tr>`}).join('')}
<tr><th style="position:static"></th>${L.map(o=>`<td><a href="#offer-${o.id}">Карточка</a><br><a href="#operator-${o.op}">Оператор</a><br><a href="#request" data-act="req" data-id="${o.id}">Отправить запрос</a></td>`).join('')}</tr></table></div>
<p class="warn" style="margin-top:14px">Условные данные. ${WARN}</p><button class="btn ghost" data-act="cmpclear">Очистить сравнение</button></div></section>`},
services(){return `<section><div class="wrap"><h2>Цифровые сервисы</h2><p class="mut" style="max-width:44em">Платформа не копирует эти сервисы, а помогает понять, для чего они нужны, и перейти на официальный сайт.</p><div class="grid g3">
${SV.map(s=>`<article class="card"><div class="ico">${s.ab}</div><h3>${s.n}</h3><p>${s.d}</p><ul>${s.f.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" target="_blank" rel="noopener" href="${s.u}">Перейти на официальный сайт</a></article>`).join('')}</div></div></section>`},
request(){const o=OFF.find(x=>x.id===S.reqOffer)||{},q=S.q;return `<section><div class="wrap" style="max-width:820px"><h2>Заявка оператору</h2><p class="warn">Демонстрационная форма: данные никуда не отправляются, запрос оператору не доставляется.</p>
<form data-form="request" class="panel grid g2"><label class="f">Название организации<input name="org" required></label><label class="f">Контактное лицо<input name="who" required></label>
<label class="f">Электронная почта<input name="mail" type="email" required></label><label class="f">Телефон<input name="tel" type="tel"></label>
<label class="f">Станция отправления<input name="from" list="st" value="${esc(o.from||q.from)}"></label><label class="f">Станция назначения<input name="to" list="st" value="${esc(o.to||q.to)}"></label>
<label class="f">Тип груза<input name="cargo" value="${esc(o.cargo||q.cargo)}"></label><label class="f">Тип вагона<select name="wag">${opts(WT,'Не выбран').replace(`>${o.wag}<`,` selected>${o.wag}<`)}</select></label>
<label class="f">Количество вагонов<input name="n" type="number" min="1"></label><label class="f">Предполагаемая дата<input name="date" type="date"></label>
<label class="f" style="grid-column:1/-1">Комментарий<textarea name="c" rows="3">${o.op?'Интересует предложение оператора '+opn(o.op).name+' (демо)':''}</textarea></label>
<div><button class="btn">Отправить заявку</button></div></form></div></section>`},
favorites(){const L=S.fav.map(i=>OFF.find(o=>o.id===i));return `<section><div class="wrap"><h2>Избранное</h2><div class="grid g3">${L.map(o=>offerCard(o)).join('')||'<div class="card">Пока пусто. Отмечайте предложения звёздочкой в поиске.</div>'}</div></div></section>`},
about(){return `<section><div class="wrap" style="max-width:820px"><h2>О проекте</h2>
<p>На рынке железнодорожных грузоперевозок информация об услугах операторов, условиях предоставления подвижного состава и цифровых сервисах распределена между различными информационными ресурсами. Это усложняет поиск подходящего предложения и сопоставление условий перевозки.</p>
<p>RailConnect — концепция единого информационного пространства, направленного на повышение клиентоориентированности железнодорожных грузоперевозок.</p>
<p>Платформа объединяет информацию об операторах, предоставляет инструменты поиска и сравнения предложений и обеспечивает централизованный доступ к существующим цифровым сервисам отрасли.</p>
<div class="grid g2">${[['Цель проекта','Упростить грузоотправителю поиск оператора и сопоставление условий перевозки.'],['Основные задачи','Собрать данные об операторах, реализовать поиск и сравнение, дать навигацию по цифровым сервисам.'],['Целевая аудитория','Металлургические, горнодобывающие, угольные и нефтехимические предприятия, специалисты по логистике и закупкам, операторы вагонов.'],['Принципы работы','Платформа — информационный агрегатор: не заменяет системы РЖД и ЭТП, ведёт на официальные ресурсы, не выдаёт демо-данные за действующие.'],['Перспективы','Реальная база операторов, API предложений, актуальные тарифы, авторизация и личные кабинеты грузоотправителей.']].map(x=>`<div class="card"><h3>${x[0]}</h3><p class="mut" style="margin:0">${x[1]}</p></div>`).join('')}</div></div></section>`},
notfound(){return `<section><div class="wrap"><h2>Страница не найдена</h2><a href="#home">На главную</a></div></section>`}};
const NAV=[['home','Главная'],['catalog','Каталог операторов'],['search','Поиск перевозки'],['compare','Сравнение предложений'],['services','Цифровые сервисы'],['favorites','Избранное'],['about','О проекте']];
function render(){const h=(location.hash||'#home').slice(1),[p,id]=[h.split('-')[0],h.split('-').slice(1).join('-')];
const view=V[p]||V.notfound;$('#app').innerHTML=view(id)+dl;
$('#links').innerHTML=NAV.map(n=>`<a href="#${n[0]}" class="${n[0]===p?'on':''}">${n[1]}${n[0]==='compare'&&S.cmp.length?`<span class="badge">${S.cmp.length}</span>`:''}${n[0]==='favorites'&&S.fav.length?`<span class="badge">${S.fav.length}</span>`:''}</a>`).join('');
$('#links').classList.remove('open');document.title='RailConnect — '+(NAV.find(n=>n[0]===p)||[0,'платформа железнодорожной логистики'])[1]}
addEventListener('hashchange',()=>{render();scrollTo(0,0)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=+b.dataset.id;
if(a==='menu')$('#links').classList.toggle('open');
if(a==='cmp'){if(S.cmp.includes(id)){S.cmp=S.cmp.filter(x=>x!==id);toast('Предложение убрано из сравнения')}else if(S.cmp.length>=4)toast('В сравнении может быть не более 4 предложений');else{S.cmp.push(id);toast('Добавлено к сравнению')}render()}
if(a==='fav'){S.fav=S.fav.includes(id)?S.fav.filter(x=>x!==id):[...S.fav,id];toast('Избранное обновлено');render()}
if(a==='cmpclear'){S.cmp=[];toast('Сравнение очищено');render()}
if(a==='req')S.reqOffer=id;
if(a==='fltreset'){S.flt={};S.q={};toast('Фильтры сброшены');render()}
if(a==='catreset'){S.cat={q:'',spec:'',wag:'',sort:'name'};render()}
if(a==='hist'){e.preventDefault();S.q=S.hist[id].q;render()}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.cat){S.cat[t.dataset.cat]=t.value;const p=t.selectionStart;render();const n=document.querySelector(`[data-cat="${t.dataset.cat}"]`);if(n&&t.tagName==='INPUT'){n.focus();n.setSelectionRange(p,p)}}
if(t.dataset.flt){S.flt[t.dataset.flt]=t.value;const k=t.dataset.flt,p=t.selectionStart;render();const n=document.querySelector(`[data-flt="${k}"]`);if(n&&t.tagName==='INPUT'){n.focus();try{n.setSelectionRange(p,p)}catch(_){}}}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));
if(f.dataset.form==='search'){S.q=d;const l=[d.from,d.to,d.cargo].filter(Boolean).join(' → ')||'Все направления';S.hist=[{l,q:d},...S.hist.filter(h=>h.l!==l)].slice(0,5);
if(location.hash==='#search')render();else location.hash='#search';toast('Показаны демонстрационные предложения')}
if(f.dataset.form==='request'){$('#app').innerHTML='<section><div class="wrap" style="max-width:640px"><div class="card"><h2>Демо-заявка принята</h2><p>Это демонстрационный прототип: заявка <b>не отправлена</b> оператору и нигде не сохранена.</p><a class="btn" href="#search">Вернуться к поиску</a></div></div></section>';toast('Демонстрационный запрос оформлен');S.reqOffer=null;scrollTo(0,0)}});
render();
