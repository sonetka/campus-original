const paths=Object.assign([],{1:'feed',2:'profile',3:'book',5:'debts',6:'docs',7:'courses',8:'portfolio',13:'cert',21:'mail'});
const views={profile,book:grade,feed,debts:()=>main.innerHTML='<h2 class="heading">График ликвидации задолженностей</h2><div class="notice blue">Академические задолженности отсутствуют</div>',docs:()=>catalog('docs'),courses:()=>catalog('courses'),portfolio,cert,mail};
const icon=n=>`<img class="ico" src="img/${n}.png" alt="">`, pop=$('#account');
const action=(key,label,cls='')=>`<button class="${cls}" data-act="${key}">${label}</button>`;
const storeKey='campusPrivateDB3';let db={docs:[],courses:[],orders:[],letters:[]};
function readDB(){try{Object.assign(db,JSON.parse(localStorage.getItem(storeKey)||'{}'))}catch{}}
readDB();function commit(){try{localStorage.setItem(storeKey,JSON.stringify(db))}catch{alert('Не удалось сохранить изменения. Проверьте свободное место в браузере.');readDB()}}
const handlers={profile:()=>go('profile'),mail:()=>go('mail'),look:()=>show('Внешний вид',action('snow','Снег и гирлянда','btn')+' '+action('contrast','Контраст','btn')),snow:()=>$('#winter').click(),contrast:()=>$('#vision').click(),switcher:()=>show('Сменить аккаунт','В демоверсии доступен только один локальный профиль.'),logout:()=>go('exit')};
views.exit=()=>main.innerHTML=`<div class="card">Демосеанс завершён. Данные остались в браузере. ${action('profile','Вернуться в демоверсию','btn')}</div>`;
pop.innerHTML=['Профиль','Почта','Внешний вид','Сменить аккаунт','Выйти'].map((x,i)=>action(['profile','mail','look','switcher','logout'][i],icon(30+i)+x)).join('');
$('#user').onclick=()=>pop.hidden=!pop.hidden;
document.addEventListener('click',e=>{if(!e.target.closest('#user'))pop.hidden=true;const b=e.target.closest('[data-act]');if(b){const [k,v]=b.dataset.act.split(':');handlers[k]?.(v)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')pop.hidden=true});
function form(title,html,submit,label='Сохранить'){
 show(title,`<form class="editor">${html}<small>Демо · данные остаются только в этом браузере.</small><button class="btn">${label}</button></form>`);
 $('.editor').onsubmit=e=>{e.preventDefault();const f=e.currentTarget;submit(Object.fromEntries(new FormData(f)));modal.close()}}
const categories=['Зачетная книжка','Уведомление','Перемещения'];
const posts=['Математический анализ','Иностранный язык'].map(x=>['2026-12-25',0,`Вам 25.12.2026 выставлена оценка «Зачтено» за зачет по дисциплине «${x}» за 1 курс 1 семестр`]);
posts.push(['2026-11-23',1,`Уважаемые студенты и преподаватели КубГУ!<p>Администрацией Кубанского государственного университета создан канал «ВНИМАНИЕ КубГУ» исключительно для оповещения о режиме работы вуза и действиях при экстренных и чрезвычайных ситуациях, возникающих на территории муниципального образования г. Краснодар.</p><p>Убедительная просьба подписаться на канал, включить уведомления и следовать исходя из полученной информации.</p><p>Для филиалов КубГУ будут созданы отдельные каналы. Информация будет сообщена дополнительно.</p>`]);
let cat=-1,day='';const ruDate=s=>s.split('-').reverse().join('.'),dot=i=>`<i class="dot d${i}"></i>`;
function feed(){let last='';main.innerHTML=`<div class="hello">Добрый день, ${esc(data[0].split(' ').slice(1).join(' ')||data[0])}!</div><div class="feed"><div>${posts.filter(([d,c])=>(cat<0||cat===c)&&(!day||d===day)).map(([d,c,t])=>{let date=d===last?'':`<div class="day">▣  ${ruDate(d)}</div>`;last=d;return date+`<div class="card post p${c}">${dot(c)}<strong>${categories[c]}</strong>${c?'<div class="time">18:20</div>':''}<div>${t}</div></div>`}).join('')||'<div class="card">Нет записей за выбранный период или по этой категории.</div>'}</div><div class="chips"><span>Категории:</span>${categories.map((x,i)=>action('category:'+i,dot(i)+x,cat===i?'chosen':'')).join('')}<span>По дате:</span>${action('date','▣ '+(day?ruDate(day):'Выбрать дату'))}${day||cat>=0?action('resetFeed','Сбросить фильтры'):''}</div></div>`}
handlers.category=i=>{cat=cat===+i?-1:+i;feed()};handlers.date=()=>form('По дате',`<input type="date" name="date" value="${day||'2026-12-25'}">`,x=>{day=x.date;feed()},'Применить');handlers.resetFeed=()=>{cat=-1;day='';feed()};
let listMode=false,reverse=false;
function catalog(key){const course=key==='courses';main.innerHTML=`<div class="catalogTitle">${course?'Курсы':'Документы'}<div class="segments">${action('mode:0',icon('grid'),listMode?'':'on')}${action('mode:1',icon('lines'),listMode?'on':'')}</div></div><div class="finder"><i></i><input type="search" placeholder="${course?'Поиск курса...':'Поиск ...'}">${action('sort',icon('sort'))}</div><div id="results"></div>`;
 const field=$('.finder input');function update(){const items=db[key].filter(x=>x.title.toLowerCase().includes(field.value.toLowerCase())).sort((a,b)=>a.title.localeCompare(b.title,'ru')*(reverse?-1:1));$('#results').className=listMode?'':'tiles';$('#results').innerHTML=items.map(x=>`<div class="card">${esc(x.title)}</div>`).join('')||`<div class="notice"><b>ℹ</b>${field.value?'Ничего не найдено':'Нет добавленных '+(course?'курсов':'документов')}</div>`;$('.segments button').classList.toggle('on',!listMode);$('.segments button:last-child').classList.toggle('on',listMode);$('.finder button').style.transform=reverse?'scaleY(-1)':''}
 handlers.mode=v=>{listMode=!!+v;update()};handlers.sort=()=>{reverse=!reverse;update()};field.oninput=update;$('.finder button').title='Порядок сортировки';$('.segments button').title='Плитка';$('.segments button:last-child').title='Список';update()}
const years=['2026-2027','2025-2026'],terms=['Осень','Весна'];let yr='Все года',sem='Все семестры';
function portfolio(){main.innerHTML=`<div class="row between"><h2 class="heading">Портфолио</h2>${action('add','＋ Добавить','btn big')}</div><div class="period">${select(['Все года',...years],yr,'id="yr"')} ${select(['Все семестры',...terms],sem,'id="sem"')}</div><div id="items"></div>`;
 $('#yr').onchange=e=>{yr=e.target.value;sem='Все семестры';portfolio()};$('#sem').disabled=yr==='Все года';$('#sem').onchange=e=>{sem=e.target.value;portfolio()};
 $('#items').innerHTML=db.docs.map((x,i)=>(yr==='Все года'||yr===x.year)&&(sem==='Все семестры'||sem===x.term)?`<div class="card row between"><div>${esc(x.title)} · ${x.year} · ${x.term}</div><div>${x.file?action('download:'+i,'Скачать','plain'):''} ${action('remove:'+i,'Удалить','plain')}</div></div>`:'').join('')||'<div class="card">Тут пока пусто, нажмите на кнопку "Добавить" чтобы добавить новый документ</div>'}
handlers.add=()=>form('Добавить документ',`<input required maxlength="120" name="title" placeholder="Название">${select(years,yr,'name="year"')}${select(terms,sem,'name="term"')}<label>PDF или изображение до 1 МБ<input type="file" name="file" accept="application/pdf,image/png,image/jpeg"></label>`,async x=>{const f=x.file;delete x.file;if(f.size){if(f.size>1048576||!['application/pdf','image/png','image/jpeg'].includes(f.type))return alert('Выберите PDF, PNG или JPEG до 1 МБ');const r=new FileReader();x.file=await new Promise(ok=>{r.onload=()=>ok(r.result);r.readAsDataURL(f)});x.name=f.name}db.docs.unshift(x);commit();if(location.hash==='#portfolio')portfolio()});
handlers.download=i=>{const a=document.createElement('a'),x=db.docs[i];a.download=x.name;a.href=x.file;a.click()};handlers.remove=i=>{if(confirm('Удалить запись из портфолио?')){db.docs.splice(i,1);commit();portfolio()}};
let all=false;
function cert(){main.innerHTML=`<div class="certHead">${icon('paper')}Заказ справок ${action('order','＋ Заказать справку','btn big')}</div><div class="certHead second">${icon('list')}Заказанные справки <div class="segments">${action('all:0','Активные',all?'':'on')}${action('all:1','Все',all?'on':'')}</div></div>${db.orders.map((x,i)=>!all&&x.cancel?'':`<div class="card row between">${esc(x.kind)} · ${x.count} шт. · ${x.date} · ${x.cancel?'Отменена': 'Заявка в демоверсии'} ${x.cancel?'':action('cancelOrder:'+i,'Отменить','plain')}</div>`).join('')||`<div class="emptyCert">${icon('blank')}<b>${all?'Заказанных':'Активных'} справок в данный момент нет</b>Нажмите «Заказать справку», чтобы оформить новую.</div>`}`}
handlers.all=i=>{all=!!+i;cert()};handlers.cancelOrder=i=>{db.orders[i].cancel=true;commit();cert()};handlers.order=()=>form('Заказать справку',`Вид справки${select(['Об обучении','О стипендии'],'','name="kind"')}Количество<input type="number" min="1" max="10" name="count" required value="1">Заявка не отправляется в университет.`,x=>{db.orders.unshift({...x,date:new Date().toLocaleDateString('ru')});commit();cert()},'Создать демозаявку');

let folder=0,unread=false,queryMail='',scope='Все поля';
const folders=['Входящие','Отправленные','Папки','Избранное','Корзина','Вернуться в личный кабинет'];
function mail(){main.innerHTML=`<div class="mailTop">${action('fold','☰')}<img src="img/brand.png" alt="">Почта <small>ДЕМО</small><em>${$('#user span').innerHTML.split(' ')[0]}</em>${action('look',icon('paint'))}</div><div class="mailNav">${action('write','+ Написать','btn big')}${folders.map((x,i)=>action('folder:'+i,icon(35+i)+`<span>${x}</span>`,folder===i?'current':'')).join('')}</div><div class="mailTools"><label><input type="checkbox" ${unread?'checked':''}> Показать только непрочитанные сообщения</label><div class="finder"><i></i><input type="search" placeholder="Введите текст для поиска..." value="${esc(queryMail)}">${action('scope',icon('tune'))}</div>${action('find','Поиск','btn big')}${action('reload',icon('refresh'))}</div><div class="mailList"></div>`;
 $('.mailTools label input').onchange=e=>{unread=e.target.checked;letters()};$('.finder input').oninput=e=>{queryMail=e.target.value;letters()};$('.finder button').title='Искать: '+scope;$('.mailTools>button:last-child').title='Обновить';letters()}
function letters(){const html=db.letters.map((x,i)=>{const inBox=[x.inbox,!x.inbox,true,x.star,x.trash][folder]&&(folder===4||!x.trash);if(!inBox||unread&&x.read||!(scope==='Тема'?x.subject:scope==='Адресат'?x.to:x.subject+x.to+x.text).toLowerCase().includes(queryMail.trim().toLowerCase()))return '';return `<div class="letter">${action('star:'+i,x.star?'★':'☆')}${action('openMsg:'+i,esc(x.to)+' · '+esc(x.subject),x.read?'':'bold')}${action('trash:'+i,x.trash?'Восстановить':'В корзину','plain')}</div>`}).join('');$('.mailList').innerHTML=html||`<div class="emptyMail">${icon('tray')}<b>${queryMail||unread?'Ничего не найдено':'Нет сообщений'}</b>${queryMail||unread?'Попробуйте изменить фильтры':'В этом разделе пока нет сообщений'}</div>`}
Object.assign(handlers,{fold:()=>body.classList.toggle('folded'),folder:i=>{if(+i===5)return go('profile');folder=+i;queryMail='';mail()},find:letters,reload:()=>{readDB();letters()},scope:()=>form('Поиск по сообщениям',select(['Все поля','Тема','Адресат'],scope,'name="scope"'),x=>{scope=x.scope;mail()}),
write:()=>form('Новое сообщение',`<label>Кому${select(['Себе','Демо-группа'],'Себе','name="to"')}</label><input required maxlength="140" name="subject" placeholder="Тема"><textarea name="text" rows="6" required maxlength="5000" placeholder="Сообщение"></textarea>Письмо не покидает браузер.`,x=>{db.letters.unshift({...x,read:true});folder=1;if(x.to==='Себе'){db.letters.unshift({...x,inbox:true,read:false});folder=0}queryMail='';unread=false;commit();mail()},'Отправить локально'),
star:i=>{const x=db.letters[i];x.star=!x.star;commit();letters()},trash:i=>{const x=db.letters[i];x.trash=!x.trash;commit();letters()},openMsg:i=>{const x=db.letters[i];x.read=true;commit();letters();show(x.subject,`<b>${esc(x.to)}</b><p style="white-space:pre-wrap">${esc(x.text)}</p>`)} });

Object.assign(paths,{0:'contests',4:'schedule',9:'journals'});
const logs=[
[0,'Лек','О.05','', 'Пелипенко Е. Ю.',52],...[1,2].map(i=>[0,'Лаб','О.05',`, п/г ${i}`,'Пелипенко Е. Ю.',50]),
[6,'Лек','В.04','','Коваленко А. В.',16],
...['1, часть 1','1, часть 2','2, часть 1, часть 1','2, часть 1, часть 2','2, часть 2'].map((x,i)=>[6,'Лаб','В.04',', п/г '+x,[1,4].includes(i)?'Фокин Д. Н.':'Акиньшина В. А.',[32,2,16,16,2][i]]),
[1,'Лек','О.08','','Костенко К. И.',50],[1,'Лаб','О.08',', п/г 1','Бушуева О. А.',34],[1,'Лаб','О.08',', п/г 2','Костенко К. И.',34],
[7,'Лаб','О.03',', п/г 1','Баклагова Ю. В.',34],[7,'Лаб','О.03',', п/г 2','Семерджиди В. Н.',34],
[2,'Лек','О.04','','Чубырь Н. О.',50],[2,'Лаб','О.04',', п/г 1','Чубырь Н. О.',68],[2,'Лаб','О.04',', п/г 2','Савин В. Н.',68],
[9,'Лек','О.20','','Капшук А. Ю.',20],[9,'Пр','О.20','','Безрученко Д. А.',40]
].map(([i,t,k,p,n,h])=>[t,'Б1.'+k,rows[i].name+p,n,'0/'+h]);
const lookup='<input id="localfind" type="search" placeholder="Поиск">';
function filterLocal(){const v=$('#localfind').value.toLowerCase();document.querySelectorAll('[data-searchable]').forEach(x=>x.hidden=!x.textContent.toLowerCase().includes(v))}
views.journals=()=>{
main.innerHTML=`<div class="card title row between">▤ Мои журналы ${action('jmenu','МЕНЮ ☰','btn')}</div><div class="card row between">${select(['2026-2027','2025-2026'],'2026-2027','id="jy"')}${select(['1','2'],'1','id="jsm"')}${lookup}</div><div class="jdays">ВСЕ　　 ПОНЕДЕЛЬНИК　 28.12.2026　　 ВТОРНИК　 29.12.2026　　 СРЕДА　 30.12.2026</div><div id="jlist"></div>`;
function fill(){ $('#jlist').innerHTML=$('#jy').selectedIndex||$('#jsm').selectedIndex?'<div class="card">Нет данных за этот период</div>':`<div class="card log">${['Вид занятий','Индекс','Дисциплина','Преподаватель','Часов'].map(x=>`<strong>${x}</strong>`).join('')}</div>`+logs.map(([t,k,n,p,h],i)=>`<div class="log" data-searchable><div><span class="pass ${t}">${t}</span></div><div>${k}</div>${action('jinfo:'+i,n,'ink')}<div>${p}</div><div>${h}</div></div>`).join('');filterLocal()}
$('#jy').onchange=$('#jsm').onchange=fill;$('#localfind').oninput=filterLocal;fill()};
handlers.jinfo=i=>show(logs[i][2],logs[i].join(' · '));handlers.jmenu=()=>show('Мои журналы',action('toSched','Расписание','btn')+' '+btn('book','Зачётная книжка'));handlers.toSched=()=>{modal.close();go('schedule')};
views.schedule=()=>{
let kind=0,start=0;const groups=['1-38030103-1о-з','1-38030305-1о-з','1-40030104-1о','1-40030104-1о-з','2-38030103-1о','2-38030103-1о-з','2-38030305-1о-з','2-40030104-1о','2-40030104-1о-з','2-40030104-2о-з'].map(x=>['АРМ'+x,'Арм',x[0]+' курс']);groups.push([data[2],'ФКТиПМ','1 курс']);
const lists=[groups,[],[...new Set(logs.map(x=>x[3]))].map(x=>[x,'',''])];
main.innerHTML=`<div class="row between"><b>Расписание</b>${['По группам','По аудиториям','По преподавателям'].map((n,i)=>action('sk:'+i,n,'btn light')).join('')} 2026-2027</div><div class="card">${lookup}</div><div id="slist"></div>`;
function fill(){const all=lists[kind].filter(r=>r.join(' ').toLowerCase().includes($('#localfind').value.toLowerCase()));$('#slist').innerHTML=all.slice(start,start+10).map(([n,f,c])=>`<div class="log group"><button class="ink" data-act="scheduleInfo">${esc(n)}</button><span>${f}</span><span>${c}</span></div>`).join('')+(all.length?`<div class="card row">${start+1}–${Math.min(all.length,start+10)} из ${all.length} ${action('prevS','❮')} ${action('nextS','❯')}</div>`:'<div class="card">Нет данных</div>');document.querySelectorAll('[data-act^="sk:"]').forEach((x,i)=>x.classList.toggle('light',kind!==i));handlers.nextS=()=>{if(start+10<all.length){start+=10;fill()}}}
handlers.prevS=()=>{start=Math.max(start-10,0);fill()};handlers.sk=i=>{kind=+i;start=0;$('#localfind').value='';fill()};$('#localfind').oninput=()=>{start=0;fill()};fill()};handlers.scheduleInfo=()=>show('Расписание','Время и место занятий не указаны на скриншотах.');
views.contests=()=>{main.innerHTML=`<div class="row between"><b style="font-size:2rem">КОНКУРСЫ</b>${action('requests','☷ Мои заявки','btn')}</div><div class="card">${lookup}</div><details class="card contest" open><summary>Доступ к конкурсу</summary><p>Обучающиеся　 Сотрудники　 Преподаватели</p></details>${action('resetC','Сбросить фильтры','btn light')}`+[['TEST','Тестовый',15,'26.02.26 - 03.03.26'],['АльфаТревел','Образовательные путешествия',10,'25.02.26 - 26.02.26']].map(([n,t,m,date],i)=>`<div class="card contest" data-searchable><span class="pass" style="float:right;background:#2076be">${2-i}</span><h2>${n}</h2><b>${t}</b><p class="row between">Кол-во мест: ${m}<span>◷ ${date}</span></p><hr>${action('contestInfo','→','btn')}</div>`).join('');$('#localfind').oninput=filterLocal};handlers.requests=()=>show('Мои заявки','Нет локальных заявок');handlers.resetC=views.contests;handlers.contestInfo=()=>show('Конкурс','Период подачи заявок завершён.');

// Дополнительные экраны локальной версии
Object.assign(paths,{12:'survey',15:'find'});
const expanded=new Set(), sections={10:[['Znanium','chain'],['ЭБС "Лань"','chain'],['ЮРАЙТ','chain']],11:[['Мероприятия',11,'events']],14:[['ЛК проживающего','resident'],['Участие в конкурсах',8,'contests']]};
function toggleSection(i,init=false){
 if(!init){if(expanded.has(i))expanded.delete(i);else expanded.add(i)}
 const box=$(i===16?'#subnav':'#section'+i);box.hidden=!expanded.has(i);
 const b=$('nav [data-do="nav'+i+'"]');b.querySelector('i').textContent=box.hidden?'⌄':'⌃';b.setAttribute('aria-expanded',!box.hidden)
}
function installMenus(page){
 if(page==='events')expanded.add(11);
 for(const [i,links] of Object.entries(sections)){
 const box=document.createElement('div');box.id='section'+i;box.className='subgroup';$('nav [data-do="nav'+i+'"]').after(box);
 for(const [name,img,path] of links){const b=document.createElement('button');b.innerHTML=`<img alt="" src="img/${img}.png">${esc(name)}`;b.onclick=()=>path?go(path):unavailable(name);if(path==='events'&&page===path)b.className='active';box.append(b)}toggleSection(+i,true)}toggleSection(16,true)
}
rows.forEach(r=>views['sheet-'+r.i]=()=>{
 const sample=r.i===4, alg=sample||r.i===0;
 const fields=[[['Статус',sample?'Не закрыта':'—'],['Тип',r.type],['Группа',data[2]],['Кафедра',alg?'Прикладной математики':'—'],['Дисциплина',r.name]],[['Преподаватель',r.teacher],['Курс','1'],['Год контроля','2026-2027'],['Блок',alg?'Б1.О':'—'],['Учебный план','01.03.02 Приклад.plx']],[['Часов',r.hours],['Семестр',1],['Дата изменения',sample?'15.12.2026':'—'],['Компьютер',sample?'FPM130WS05':'—'],['Сохранений',sample?1:'—']]];
 main.innerHTML=`<div class="oldbar"><span>ЭИОС КубГУ <small>ДЕМО</small></span><a href="#profile">♟ ЛИЧНЫЙ КАБИНЕТ</a><a href="#find">▤ СПРАВОЧНИК ﹀</a><a href="#book">▤ МЕНЮ ﹀</a><a href="#profile"><img src="img/legacy.png" alt="Профиль"></a>﹀</div><div class="oldpage"><a href="#book">◀ Выбрать другую ведомость</a><h1>Ведомость учета успеваемости студентов по рейтингу</h1>${fields.map(set=>`<div class="facts">${set.map(([label,val])=>`<div><b>${label}</b><span>${esc(val)}</span></div>`).join('')}</div>`).join('')}<div class="result"><div><b>№</b><b>Номер зачетной книжки</b><span>1</span><span>${esc(books[1])}</span></div><div><b>Дата сдачи</b><b>Оценка</b><span></span><span>${esc(r.mark)}</span></div></div><hr></div>`;
});
const polls=[['11.12.2026',8,'Актуальный адрес электронной почты для доступа в Антиплагиат.','Уважаемый студент! Проверьте свою электронную почту в личном кабинете. Если адрес электронной почты ошибочный или вы не имеете к ней доступа укажите сво…'],['28.07.2026',4,'Сбор данных о семьях студентов и сотрудников КубГУ','Уважаемый студент!<br>Сбор данных о семьях студентов и сотрудников КубГУ проводится для:<br>– заполнения федеральных и ведомственных мониторингов;<br>– расчёта…']];
const norm=x=>x.toLowerCase().replaceAll('ё','е').trim();
views.survey=()=>{
 main.innerHTML=`<div class="pollhead"><strong>?</strong> Анкетирование<button title="Обновить">⟳</button></div><select class="pollinput" aria-label="Статус"><option>Активные анкеты</option><option>Завершённые анкеты</option><option>Все анкеты</option></select><input class="pollinput magnify" placeholder="Поиск" type="search"><div class="pollgrid"></div>`;
 function draw(){const arr=polls.filter(p=>$('select.pollinput').selectedIndex!==1&&norm(p.join(' ')).includes(norm($('input.pollinput').value)));$('.pollgrid').innerHTML=arr.map(([date,id,name,text])=>`<div class="poll"><div><time>${date}</time></div><small>#${id}</small><h2>${name}</h2><p>${text}</p><button>﹀ Развернуть</button></div>`).join('')||'Анкеты не найдены';document.querySelectorAll('.poll button').forEach(b=>b.onclick=()=>{const wide=b.parentElement.classList.toggle('wide');b.textContent=wide?'︿ Свернуть':'﹀ Развернуть'})}
 $('.pollhead button').onclick=views.survey;$('select.pollinput').onchange=$('input.pollinput').oninput=draw;draw()
};
views.find=()=>{
 main.innerHTML='<input type="search" class="magnify" placeholder="Поиск…" id="bigfind"><div id="found"></div>';
 const items=[...menu.map((n,i)=>[n,'nav'+i]),['Почта','nav21'],...rows.map(r=>[r.name+' · '+r.type+' · '+r.teacher,'row'+r.i]),...polls.map(p=>[p[2],'nav12'])];
 const input=$('#bigfind');input.oninput=()=>{const key=norm(input.value);$('#found').innerHTML=key?(items.filter(([name])=>norm(name).includes(key)).map(([n,a])=>btn(a,esc(n),'')).join('')||'Ничего не найдено'):'Введите запрос в строку поиска'};input.oninput();input.focus()
};
views.events=()=>{
 const now=new Date(), stamp=x=>x.toLocaleDateString('ru-RU');let month=new Date(2026,11,1),picked='',cards=false,mine=false,week=-1;
 main.innerHTML='<input type="search" class="magnify" id="evq" placeholder="Поиск мероприятий…"><div id="planner"><div id="mini"></div><div id="large"></div></div>';
 const eventOf=x=>!mine&&/^0[123]\.01\.2027$/.test(stamp(x))&&'новогодние каникулы'.includes(norm($('#evq').value))?'Новогодние каникулы':'';
 function draw(){
 const y=month.getFullYear(),m=month.getMonth(),offset=(month.getDay()+6)%7,length=Math.ceil((new Date(y,m+1,0).getDate()+offset)/7)*7;
 const days=Array.from({length},(_,i)=>new Date(y,m,1-offset+i)),label=month.toLocaleString('ru',{month:'long'});
 const grid=small=>{let html='<div class="daygrid"><b>'+(small?'№':'')+'</b>'+['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(n=>`<b>${n}</b>`).join('');days.forEach((x,i)=>{const w=Math.floor(i/7);if(!small&&week>=0&&week!==w)return;
 if(i%7===0){const thu=days[i+3],year=thu.getFullYear(),num=Math.ceil(((Date.UTC(year,thu.getMonth(),thu.getDate())-Date.UTC(year,0,1))/86400000+1)/7);html+=`<button data-week="${w}">${small?num:week===w?'◀':'▶'}</button>`}
 const ev=eventOf(x);html+=`<button data-day="${i}" class="${x.getMonth()!==m?'muted':''} ${stamp(x)===stamp(now)?'today':''} ${picked===stamp(x)?'picked':''}">${x.getDate()}${ev?small?'<sup>•</sup>':`<em title="${ev}">${ev}</em>`:''}</button>`});return html+'</div>'};
 $('#mini').innerHTML=`<div class="month"><button data-shift="-1">❮</button><b>${label}<br><small>${y}</small></b><button data-shift="1">❯</button></div>${grid(true)}<hr>`+['Сегодня: '+now.toLocaleDateString('ru',{day:'numeric',month:'long'})+', '+now.toLocaleDateString('ru',{weekday:'long'}),'▦  Календарь','⊞  Карточки','☷  Все','✓  Участие в мероприятиях'].map((n,i)=>`<button class="mode ${[cards?2:1,mine?4:3].includes(i)?'picked':''}" data-mode="${i}">${n}</button>`).join('');
 const matches=days.filter(x=>eventOf(x)&&(!picked||picked===stamp(x)));
 $('#large').innerHTML=cards?(matches.map(x=>`<p>${stamp(x)} · ${eventOf(x)}</p>`).join('')||'Мероприятия не найдены'):grid(false);
 }
 $('#planner').onclick=e=>{const b=e.target.closest('button');if(!b)return;const {day,shift,mode,week:w}=b.dataset;
 if(shift){month.setMonth(month.getMonth()+Number(shift));week=-1;picked=''}
 if(w!==undefined){week=week===+w?-1:+w;cards=false}
 if(day!==undefined){const x=new Date(month.getFullYear(),month.getMonth(),1-(month.getDay()+6)%7+Number(day));picked=picked===stamp(x)?'':stamp(x);if(b.closest('#large'))show(stamp(x),eventOf(x)||'Нет мероприятий по выбранным условиям')}
 if(mode==='0'){month=new Date(now.getFullYear(),now.getMonth(),1);picked=stamp(now);week=-1}if(+mode===1||+mode===2){cards=+mode===2;week=-1}if(+mode>=3){mine=+mode===4;picked=''}draw()};$('#evq').oninput=draw;draw()
};

render();