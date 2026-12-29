const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),q=$('#query'),hits=$('#hits');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const menu='Конкурсы|Лента|Профиль|Зачётная книжка|Расписание|Ликвидация академических задолженностей|Документы|Курсы|Портфолио|Журналы|Библиотечные системы|Мероприятия|Анкетирование|Заказ справок|Общежития|Поиск|Сервисы|ОСМДО КубГУ|Оплата обучения|Обратная связь|Вернуться на сайт'.split('|');
const program='01.03.02 Прикладная математика и информатика',books=['25-ПМ-23','26-ПМ-26'];
const labels=['ФИО','Транслитерация фамилии и имени','Группа','Курс','Номер зачетной книжки','Факультет','Кафедра','Дата рождения','Гражданство','E-Mail','Номер телефона','План','Год поступления','Идентификатор автора Scopus','Дата последнего входа','Дополнительный E-Mail','Дополнительный телефон'];
let data=['Сохт Султан Капланович','','ПМ1-01030209-1о','1',books[1],'Факультет компьютерных технологий и прикладной математики','Центр искусственного интеллекта','21 сентября 2005 г.','РОССИЯ','sultan.sokht@yandex.ru','+7 (918) 623-80-80',program+' (СМОиКЗ) (2026-2027).plx','2026','','28 декабря 2026 г.','',''];
let state={data,photo:'img/portrait.jpg',checks:[true,true],year:'2026-2027',term:'Осень'};
try{Object.assign(state,JSON.parse(localStorage.getItem('campusPrivateProfile3')||'{}'))}catch{}data=state.data;
function save(){try{localStorage.setItem('campusPrivateProfile3',JSON.stringify(state))}catch{alert('Браузер не сохранил изменения. Проверьте доступ к хранилищу.')}}
const rows=[['Алгебра и аналитическая геометрия',180,'Пелипенко Е.Ю.'],['Дискретная математика',144,'Костенко К.И.'],['Математический анализ',180,'Чубырь Н.О.'],['Программирование',216,'Добровольская Н.Ю.'],['Алгебра и аналитическая геометрия',0,'Пелипенко Е.Ю.'],['Баскетбол',82,'Зорин Е.Н.'],['Введение в специальность',72,'Чубырь Н.О.'],['Иностранный язык',72,'Баклагова Ю.В., Семерджиди В.Н.'],['Математический анализ',0,'Александров А.А., Чубырь Н.О.'],['Основы российской государственности',72,'Безрученко Д.А.'],['Программирование',0,'Михайличенко А.А.'],['Физическая культура и спорт',72,'Зорин Е.Н.'],['Введение в специальность',0,'Коваленко А.В.']].map(([name,hours,teacher],i)=>({name,hours,teacher,type:i<4?'Экзамен':i===12?'Курсовой проект':'Зачет',mark:[7,8,11,5,6,10,4,9].includes(i)?'Зачет':'',credit:+(hours/36).toFixed(6),i}));
let tab=0,edit=false,book=1,filters=['','1','','Да'];
const btn=(action,text,cls='btn')=>`<button data-do="${action}" class="${cls}">${text}</button>`;
const img=()=>`<img class="portrait" src="${esc(state.photo)}" alt="Фото профиля">`;
function show(title,html){$('article').innerHTML=`<h3>${esc(title)}</h3>${html}`;modal.showModal()}
function unavailable(title){show(title,'Этот раздел пока не реализован в демонстрационной версии.')}
function detail(r){go('sheet-'+r.i)}
function select(items,val,attr){return `<select ${attr}>${items.map(x=>`<option ${x===val?'selected':''}>${x}</option>`).join('')}</select>`}
function profile(){
const tabs=['Личная информация','Доп. контакты','Безопасность'];
const fields=(tab===0?data.slice(0,15).map((_,i)=>i):[15,16]).map(i=>{
const width=i===11?6:[2,3,4,12,13,14].includes(i)?2:3;
const val=esc(data[i]);const control=[2,4,11].includes(i)?btn(i===4?'book':i===2?'group':'plan',val,''):`<input value="${val}" aria-label="${labels[i]}" maxlength="100" data-id="${i}" ${edit&&[0,1,7,8,9,10,13,15,16].includes(i)?'':'readonly'}>`;
return `<div class="field" style="grid-column:span ${width}">${labels[i]}${control}</div>`}).join('');
const checks=['обработку','передачу'].map((w,i)=>`<label class="checks"><input type="checkbox" data-check="${i}" ${state.checks[i]?'checked':''}> Я согласен(-на) на <span class="link">${w} персональных данных</span></label>`).join('');
main.innerHTML=`<div class="profile"><div><div class="card person">${img()}<span class="badge">♟ Обучающийся</span><div class="name">${esc(data[0])}</div>${btn('photo','↥  Загрузить фото')}${btn('ticket','▣  Студенческий билет')}</div>
<div class="card"><div class="row between"><label class="field" style="width:49%">Учебный год${select(['2025-2026','2026-2027'],state.year,'data-pref="year"')}</label><label class="field" style="width:45%">Семестр${select(['Осень','Весна'],state.term,'data-pref="term"')}</label></div>
${['Учебная деятельность','Общий'].map((x,i)=>`<div class="stats"><b>${i?'★':'◆'}</b><div>${x}<br><span>${state.year==='2026-2027'&&state.term==='Осень'?'3 (0)':'Нет данных'}</span></div></div>`).join('')}<div style="text-align:right">${btn('nav8','Перейти к портфолио  ➜','plain')}</div></div></div>
<div><div class="tabs">${tabs.map((t,i)=>btn('tab'+i,t,i===tab?'selected':'')).join('')}${tab===2?'':btn('edit',edit?'✓':'✎')}</div>
<div class="card">${tab===2?`<strong>Локальные данные</strong><p>Демо без авторизации. Изменения хранятся в этом браузере. Исходные данные и фото находятся в файлах проекта. Не публикуйте их.</p>${btn('reset','Восстановить исходный профиль')}`:`${edit?`<div class="row">${btn('edit','Сохранить')}${btn('cancel','Отмена','btn light')} Только в этом браузере</div>`:''}<div class="fields">${fields}</div>${tab===0?checks:''}`}</div>
<div class="card"><strong style="font-size:.88rem">Полезное</strong><div class="row" style="margin-top:.4rem">${['Ведомости','Результат освоения ОП','Задолженности','Пропущено: 0 ч.','Чат группы'].map((x,i)=>btn('more'+i,['⚑','⚑','▣','♟','↗'][i]+' '+x,'plain')).join('')}</div></div></div></div>`;
if($('.tabs .btn'))$('.tabs .btn').title=edit?'Сохранить':'Редактировать';}
function grade(){
main.innerHTML=`<div class="row">${btn('back','←  Назад')}${books.map((x,i)=>btn('set'+i,x,i===book?'btn':'btn light')).join('')}</div>
<div class="card title row between">Зачётная книжка № ${books[book]}${btn('print','▤  Печатная форма')}</div><div class="card row between" style="align-items:start"><div>${esc(data[0])}<br>${esc(data[2])}</div>${program}</div>
<div class="card filters">${[['Курс','1','2','3','4'],['Семестр','1','2','3','4','5','6','7','8'],['Вид контроля','Экзамен','Зачет','Курсовой проект'],['Группировать','Да','Нет']].map(([title,...opts],i)=>`<div class="filter"><img alt="" src="img/${[3,5,4,16][i]}.png">${filters[i]?`<span>${title}</span>`:''}${select(i===3?opts:[title,...opts],filters[i],`aria-label="${title}" data-filter="${i}"`)}</div>`).join('')}</div><hr><div id="tables"></div>`;
const list=rows.filter(r=>book===1&&(!filters[0]||filters[0]==='1')&&(!filters[1]||filters[1]==='1')&&(!filters[2]||filters[2]===r.type));
$('#tables').innerHTML=list.length?(filters[3]==='Да'?[...new Set(list.map(r=>r.type))]:['']).map(type=>`<section class="card sheet"><h2>1-й курс 1-й семестр 2026-2027 ${type?'('+type+')':''}</h2><table><thead><tr><th>Дисциплина (модуль, раздел)</th><th>Кол-во часов</th><th title="Зачётные единицы">З. ед. <span class="hintQ">?</span></th><th>Оценка</th><th>Преподаватель</th></tr></thead><tbody>${list.filter(r=>!type||type===r.type).map(r=>`<tr><td>${btn('row'+r.i,r.name,'')}${type?'':' · '+r.type}</td><td>${r.hours}</td><td>${r.credit}</td><td>${r.mark?'<span class="pass">Зачет</span>':''}</td><td>${r.teacher}</td></tr>`).join('')}</tbody></table></section>`).join(''):`<div class="card">Нет данных в демоверсии для выбранной книжки и фильтров. ${btn('clear','Сбросить')}</div>`;
const count=list.filter(r=>r.mark).length;if(count)$('#tables').insertAdjacentHTML('beforeend',`<div class="graphs"><div class="card"><b>Количество оценок (в %)</b><div class="ring" title="Зачет: ${count} из ${count}"></div><center>Зачет · 100%</center></div><div class="card"><b>Средняя оценка по курсам</b><div class="axis">Нет числовых оценок</div><center>Ср. оценка · Ср. оценка по группе</center></div></div>`)}
const body=document.body;
function drawer(open){body.classList.toggle('hidden',!open);$('#toggle').textContent=open?'×':'☰'}
function render(){const page=location.hash.slice(1)||'profile';const idx=paths.indexOf(page);body.classList.toggle('legacy',/^sheet-([0-9]|1[012])$/.test(page));body.classList.toggle('finding',page==='find');body.classList.toggle('postal',page==='mail');$('#account').hidden=true;
$('nav').innerHTML=menu.map((x,i)=>btn('nav'+i,`<img src="img/${i}.png" alt="">${x}${[10,11,14,16].includes(i)?'<i>⌄</i>':''}`,i===idx?'active':'')+(i===16?'<div id="subnav" hidden>'+['Отчеты','Учебная литература','Мои отзывы о преподавателях','Рейтинг обучающихся'].map((n,j)=>btn('more'+(10+j),'<img src="img/'+[13,9,8,8][j]+'.png" alt="">'+n,'')).join('')+'</div>':'')).join('');
installMenus(page);const [surname,...others]=data[0].trim().split(/ +/);$('#user').innerHTML=`<img src="${esc(state.photo)}" alt=""> <span>${esc(surname+' '+others.slice(0,2).map(x=>x[0]+'.').join(' '))} ⌄</span>`;
(views[page] instanceof Function && Object.hasOwn(views,page)?views[page]:profile)()}
function go(hash){edit=false;tab=0;location.hash=hash;render();window.scrollTo(0,0)}
window.onhashchange=()=>{edit=false;render();window.scrollTo(0,0)};
$('#toggle').onclick=()=>drawer(body.classList.contains('hidden'));$('#shade').onclick=()=>drawer(false);drawer(true);
$('#close').onclick=()=>modal.close();
$('#vision').onclick=()=>document.documentElement.classList.toggle('contrast');
$('#full').onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{show('Полноэкранный режим','Браузер не поддерживает переход в полноэкранный режим.')}};
$('#winter').onclick=()=>body.classList.toggle('off');if(matchMedia('(prefers-reduced-motion: reduce)').matches)body.classList.add('off');
$('#flakes').innerHTML=Array.from({length:42},()=>`<i style="left:${100*Math.random()}%;width:${.1+.5*Math.random()}rem;aspect-ratio:1;opacity:${Math.random()};animation-duration:${9+14*Math.random()}s;animation-delay:-${25*Math.random()}s"></i>`).join('');
function search(){const text=q.value.toLowerCase().trim().replaceAll('ё','е');hits.innerHTML=[['Почта','nav21'],...menu.map((name,i)=>[name,'nav'+i]),...rows.map(r=>[r.name+' · '+r.type,'row'+r.i])].filter(([name])=>name.toLowerCase().replaceAll('ё','е').includes(text)).map(([name,a])=>btn(a,name,'')).join('')||'Ничего не найдено'}
q.oninput=q.onfocus=search;q.onkeydown=e=>{if(e.key==='Escape'){hits.innerHTML='';q.blur()}if(e.key==='Enter')$('#hits button')?.click()};
document.addEventListener('click',e=>{
const el=e.target.closest('[data-do]');if(e.target!==q)hits.innerHTML='';if(!el)return;
q.value='';const a=el.dataset.do,i=Number(a.match(/\d+$/)?.[0]);
if(a.startsWith('nav')){if([10,11,14,16].includes(i)){toggleSection(i);return}if(paths[i])return go(paths[i]);if(i===15){q.focus();search();return}return unavailable(menu[i])}
if(a.startsWith('row'))return detail(rows[i]);if(a==='more0'){book=1;filters=['','1','','Да'];return go('book')}if(a==='more2')return go('debts');if(a.startsWith('more'))return unavailable(el.textContent);
if(a.startsWith('tab')){tab=i;edit=false;return profile()}
if(a.startsWith('set')){book=i;return grade()}
switch(a){case 'clear':book=1;filters=['','1','','Да'];grade();break;
case 'back':go('profile');break;case 'book':book=1;go('book');break;
case 'photo':$('#upload').click();break;case 'print':window.print();break;
case 'ticket':show('Профиль студента · ДЕМО',`${esc(data[0])}<br>${esc(data[2])}<p>Официальный студенческий билет недоступен.</p>`);break;
case 'group':show(data[2],program);break;case 'plan':show('Учебный план',esc(data[11])+'<p>Файл плана отсутствует в демоверсии.</p>');break;
case 'reset':if(confirm('Удалить локальные изменения профиля?')){localStorage.removeItem('campusPrivateProfile3');location.reload()}break;
case 'cancel':edit=false;profile();break;
case 'edit':if(edit){if($('[data-id="0"]')?.value.trim()==='')return show('ФИО','Укажите имя.');document.querySelectorAll('[data-id]').forEach(x=>data[x.dataset.id]=x.value.trim());save()}edit=!edit;render();break;}});
document.onchange=e=>{const x=e.target,d=x.dataset;if('filter' in d){filters[d.filter]=x.selectedIndex===0&&d.filter!=='3'?'':x.value;grade()}if(d.pref){state[d.pref]=x.value;save();profile()}if('check' in d){state.checks[d.check]=x.checked;save()}};
$('#upload').onchange=async e=>{const file=e.target.files[0];if(!file)return;e.target.value='';try{const image=await createImageBitmap(file),c=document.createElement('canvas');c.width=c.height=480;const s=Math.min(image.width,image.height);c.getContext('2d').drawImage(image,(image.width-s)/2,(image.height-s)/2,s,s,0,0,480,480);image.close();state.photo=c.toDataURL('image/jpeg',.9);save();render()}catch{show('Ошибка','Выберите изображение JPG или PNG.')}};
