import { icon } from './icons.js';

const esc = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const stamp = date => new Date(date).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const size = n => n<1024 ? n+' Б' : (n/1024).toLocaleString('ru',{maximumFractionDigits:1})+' КБ';
const btn = (key,label,value='',cls='') =>
  `<button type="button" class="ac-btn ${cls}" data-ws="${key}" value="${esc(value)}">${label}</button>`;
const panel = content => `<section class="ac-panel ws-block">${content}</section>`;
const heading = (title,desc='') => `<header><h1>${esc(title)}</h1>${desc?`<p>${desc}</p>`:''}</header>`;
const form = (action,placeholder,label,value='') => {
  const search=action==='search'||action==='filter';
  return `<form data-edit="${action}"><div class="ac-input">${search?icon('search'):''}
    <input name="value" aria-label="${placeholder}" placeholder="${placeholder}" value="${esc(value)}" maxlength="80" required>
    ${search&&value?tool('close','Сбросить поиск','cross'):''}</div>
    <button class="ac-btn ac-primary">${label}</button></form>`;
};
const tool = (action,label,glyph,value='') =>
  `<button type="button" class="ws-tool" data-ws="${action}" value="${esc(value)}" aria-label="${esc(label)}" title="${esc(label)}">${icon(glyph)}</button>`;
const toggle = (key,title,desc,enabled) => `<div class="ws-row ws-option">
  <span class="ws-icon">${icon(({searches:'history',beta:'palette'})[key]||'plug')}</span>
  <div class="ac-grow"><strong id="ws-title-${key}">${title}</strong><p id="ws-${key}">${desc}</p></div>
  <button type="button" data-ws="toggle" role="switch" aria-labelledby="ws-title-${key}" aria-describedby="ws-${key}" aria-checked="${!!enabled}" value="${key}"></button></div>`;
const disclosure = (name,title,glyph,body,open=false) =>
  `<details class="ws-details" data-section="${name}" ${open?'open':''}>
    <summary>${icon(glyph)}${title}${icon('next')}</summary>
    <div class="ws-block">${body}</div></details>`;
const empty = (glyph,title,hint) =>
  `<div class="ws-empty"><span class="ws-icon">${icon(glyph)}</span><h2>${title}</h2><p>${hint}</p></div>`;
const amount = n => `${n} ${n%100>=11&&n%100<=14?'материалов':n%10===1?'материал':n%10>=2&&n%10<=4?'материала':'материалов'}`;
const folderArt = `<div class="ws-art" aria-hidden="true"><div class="ws-folder-art">
  ${['telegram','github','figma'].map(key=>`<img alt="" src="/assets/logos/svgs/${key}.svg">`).join('')}
  </div></div>`;
const messages = {
  plan_required:'Для этого нужен активный платный тариф',
  not_found:'Материал или приглашение недоступны. Проверьте код и срок действия',
  invalid_arguments:'Проверьте введённые данные',
  duplicate:'Такая запись уже есть',
  capacity:'Достигнут предел. Удалите ненужные записи и попробуйте снова',
  multiple:'Выберите один SVG за раз',
  invalid_svg:'Нужен статический SVG до 512 КБ с xmlns, без скриптов, анимации, внешних ссылок и встроенных изображений',
  rate_limited:'Лимит обращений исчерпан. Попробуйте позже',
  demo:'В демо изменения не сохраняются. Войдите через Telegram',
};
const picture = (url,cls='') => `<span class="ws-thumb ${cls}">${url?`<img src="${esc(url)}" alt="" referrerpolicy="no-referrer">`:icon('library')}</span>`;
function publicImage(item) {
  const url=item.preview?.startsWith('https://trace-logos.ru/assets/') ? item.preview.slice('https://trace-logos.ru'.length) : '';
  return picture(url,url.startsWith('/assets/logos/') ? 'ws-catalog-thumb ws-logo' : 'ws-catalog-thumb');
}
const caption = item => item.unavailable?'Недоступно':esc(({original:'Оригинал','macos-light':'Светлый','macos-dark':'Тёмный'})[item.variant] || item.variant?.replace('variant-','Вариант '));
function catalogLink(item,content,cls) {
  return item.id&&!item.unavailable
    ? `<a class="${cls}" href="/${esc(item.id)}/" target="_blank" rel="noopener">${content}${icon('external')}</a>`
    : `<div class="${cls}">${content}</div>`;
}
function card(item,action) {
  const title=item.name || item.material;
  const content=`${publicImage(item)}<strong>${esc(title)}</strong><small>${caption(item)}</small>`;
  return `<div class="ws-tile">${catalogLink(item,content,'ws-asset')}
    ${action==='add'?btn('add',icon('plus')+'Добавить',item.material):
      action==='added'?'<span class="ws-added">'+icon('check')+'В коллекции</span>':
      action==='remove'?tool('remove','Убрать из коллекции — '+title,'cross',item.material):''}</div>`;
}
const svgPreview = url => url?
  `<button type="button" class="ws-background" data-ws="background" title="Сменить фон" aria-label="Тёмный фон предпросмотра" aria-pressed="false">
    ${picture(url)}<span aria-hidden="true"></span></button>`:picture();
function fileCard(f,pro) {
  const colors=f.colors?.filter(v=>/^#[a-f0-9]{6}$/.test(v))||[];
  return `<div class="ws-tile ws-file">${svgPreview(f.url)}<strong>${esc(f.name)}</strong>
    <small>${size(f.original_size)} → ${size(f.bytes)}</small>
    ${colors.length?`<div class="ws-palette">${colors.map(v=>
      `<button type="button" data-ws="color" value="${v}" title="${v}" aria-label="Найти цвет ${v}" style="--swatch:${v}"></button>`).join('')}</div>`:''}
    <div class="ws-row">${pro?btn('download',icon('download')+'Скачать',f.id,'ac-link'):''}
    ${tool('delete_file','Удалить '+f.name,'trash',f.id)}</div></div>`;
}
function timeline(rows,searches) {
  const day=new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',timeZone:'Europe/Moscow'});
  const time=new Intl.DateTimeFormat('ru-RU',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Moscow'});
  let previous='';
  return rows.slice(0,20).map(item=>{
    const date=new Date(searches?item.searched_at:item.charged_at);
    const label=day.format(date);
    const divider=label===previous?'':`<h3 class="ws-day">${label}</h3>`;
    previous=label;
    const when=`<time datetime="${date.toISOString()}">${time.format(date)}</time>`;
    return divider+(searches?`<div class="ws-event">${icon('search')}<span class="ac-grow">${esc(item.query)}</span>${when}</div>`:
      catalogLink(item,`${publicImage(item)}<div class="ac-grow"><strong>${esc(item.name||item.material)}</strong>
        <small>${caption(item)}</small></div>${when}`,'ws-event'));
  }).join('');
}
const grid = html => `<div class="ws-grid">${html}</div>`;
const demoData = {
  list:{collections:[{id:'sample',name:'Клиенты',count:1,owned:true}]},
  open:{name:'Клиенты',owned:true,invites:[],items:[{name:'Telegram',id:'logos/social/telegram',variant:'original',preview:'https://trace-logos.ru/assets/logos/svgs/telegram.svg'}]},
  activity:{logos:126,emoji:32,days:10,queries:[],deliveries:[]},
  files:{files:[]},
};

export function openWorkspace(root,screen,state,request,failure) {
  const pro=state.plan==='pro', paid=state.active;
  let id='', page=0, searches=false, query='', selection, pending=false, invite='', results;
  let firstActivityPage;
  const call = async (op,data={}) => {
    if (state.demo) {
      if (demoData[op]) return demoData[op];
      throw Error('demo');
    }
    const result=await request(op,data);
    if (!['ok','accepted'].includes(result.status)) throw Error(result.status);
    return result;
  };
  function render(html) {
    if (!root.isConnected) return;
    root.innerHTML=html+'<div role="status" hidden class="ac-note"></div>';
    document.title=(root.querySelector('h1')?.textContent || 'Личный кабинет')+' · Trace Logos';
  }
  function notify(message,anchor) {
    if (!root.isConnected) return;
    const status=root.querySelector('[role=status]');
    if (anchor?.isConnected) anchor.after(status);
    status.hidden=false;
    status.textContent=message;
    status.scrollIntoView({block:'nearest'});
  }
  const pager = more => !page&&!more?'':`<div class="ws-row ws-pages">
    ${page?btn('prev',icon('back')+'Назад'):''}<small>Стр. ${page+1}</small>${more?btn('next','Дальше'+icon('arrow')):''}</div>`;
  async function collections() {
    const {collections:list,enabled}=await call('list');
    const create=paid?btn('create',icon('plus')+'Создать коллекцию','','ac-primary'):
      '<a class="ac-btn ac-primary" href="#plans">Создавать коллекции с Plus</a>';
    const join=disclosure('accept','Ввести код приглашения','mail',form('accept','Одноразовый код','Принять'));
    const folders=list.map(c=>`<button class="ws-folder" data-ws="open" value="${esc(c.id)}">
        <span class="ws-mini-folder" aria-hidden="true"></span>${icon('arrow')}
        <strong>${esc(c.name)}</strong><small>${amount(Number(c.count))}${c.owned?'':' · Только просмотр'}</small></button>`).join('');
    render(`<div class="ws-head">${heading('Коллекции','Логотипы и эмодзи для ваших проектов')}${list.length?create:''}</div>`+
      (paid?`<div class="ws-create ac-panel" hidden>${form('create','Название коллекции','Создать')}${tool('cancel','Отмена','cross')}</div>`:'')+
      (list.length?(list.length>4?`<label class="ac-input ws-filter">${icon('search')}<input type="search" placeholder="Поиск по коллекциям" aria-label="Поиск по коллекциям"></label>`:'')+
        grid(folders)+'<p class="ws-no-match" hidden>Коллекций с таким названием нет</p>':
        `<section class="ws-welcome ac-panel">${folderArt}<h2>${paid?'Создайте первую коллекцию':'У вас пока нет коллекций'}</h2>
          <p>${paid?'Соберите в одной папке логотипы и эмодзи, которые часто используете вместе':'Откройте подборку по коду приглашения или подключите Plus для своих коллекций'}</p>
          ${create}</section>`)+join+
      (paid?panel(toggle('collections','Доступ для MCP','Разрешить ИИ-агентам читать и создавать коллекции, добавлять материалы',enabled)):''));
  }
  async function detail() {
    const data=await call('open',{id});
    const edit=data.owned&&paid;
    const inviteForm=pro?form('invite','Имя получателя','Создать код'):'';
    const manage=data.owned?disclosure('manage','Управление','settings',
      (edit?form('rename','Новое название','Переименовать',data.name):'')+
      btn('delete','Удалить коллекцию','','ac-danger')):'';
    const sharing=data.owned && (pro||data.invites.length) ? disclosure('share','Доступ','user',
      (pro?'<p>Код открывает доступ только на просмотр. Передайте его одному человеку в течение 24 часов</p>':'')+
      inviteForm+(invite?`<div class="ac-note ws-row"><code class="ac-grow">${esc(invite)}</code> ${btn('copy','Скопировать')}</div>`:'')+
      data.invites.map(v=>`<div class="ws-row"><div class="ac-grow"><strong>${esc(v.label)}</strong><small>${v.accepted?'Доступ открыт':'Код до '+stamp(v.expires)}</small></div>
        ${btn('revoke','Отозвать',v.id)}</div>`).join(''),!!invite||!!root.querySelector('[data-section=share][open]')):'';
    const saved=new Set(data.items.map(x=>x.material));
    const content=results?
      (results.length?grid(results.map(x=>card(x,saved.has(x.material)?'added':'add')).join('')):empty('search','Ничего не найдено','Попробуйте другое название')):
      data.items.length?grid(data.items.map(x=>card(x,edit?'remove':'')).join('')):
        panel(empty('folder','Пока пусто',edit?'Найдите логотип или эмодзи в каталоге и нажмите «Добавить»':'Здесь появятся материалы коллекции'));
    render(btn('back',icon('back')+'Все коллекции','','ac-link')+
      heading(data.name,amount(data.items.length)+(edit?'':' · Только просмотр'))+
      (sharing||manage?`<div class="ws-tools">${sharing}${manage}</div>`:'')+
      (edit?form('search','Логотип или эмодзи','Найти',query):'')+
      (results?`<div class="ws-row"><h2 class="ac-grow">Результаты поиска</h2>${btn('close','К коллекции','','ac-link')}</div>`:'')+
      content);
  }
  async function activity() {
    if (!paid) return render(heading('Активность')+panel('<a href="#plans">Доступно с Plus</a>'+btn('clear','Очистить историю поиска')));
    const d=page===0&&firstActivityPage ? firstActivityPage : await call('activity',{page});
    if (page===0) firstActivityPage=d;
    const rows=searches?d.queries:d.deliveries;
    const tabs=['Материалы','Запросы'].map((label,i)=>
      `<button type="button" role="tab" data-ws="tab" value="${i}" id="ws-tab-${i}" aria-selected="${i===+searches}" tabindex="${i===+searches?0:-1}" aria-controls="ws-feed">${icon(i?'search':'plans')}${label}</button>`).join('');
    const stats=[[d.logos,'Логотипы','image'],[d.emoji,'Эмодзи','smile'],[d.days,'Активные дни','calendar']];
    const settings=searches?toggle('searches','Сохранять историю','До 500 последних запросов за 30 дней',d.searches):
      '<p class="ws-hint">'+icon('clock')+'Один вариант учитывается один раз за 24 часа</p>';
    render(heading('Активность','За последние 30 дней по всем подключённым клиентам')+
      `<div class="ws-stats">${stats.map(([n,title,glyph])=>
        `<div class="ws-stat"><span class="ws-icon">${icon(glyph)}</span><strong>${Number(n).toLocaleString('ru-RU')}</strong><small>${title}</small></div>`).join('')}</div>
      <div class="ws-tabs" role="tablist" aria-label="История MCP">${tabs}</div>
      <section class="ac-panel ws-feed" role="tabpanel" id="ws-feed" aria-labelledby="ws-tab-${+searches}">
        ${settings}
        ${rows.length?timeline(rows,searches):searches?
          empty('search','Нет сохранённых запросов',d.searches?'Здесь появятся поисковые запросы из MCP':'Включите историю, чтобы видеть следующие запросы'):
          empty('history','Пока нет выдач','Здесь появятся логотипы и эмодзи, полученные через MCP')}
        ${pager(rows.length>20)}
        ${searches&&rows.length?btn('clear',icon('trash')+'Очистить историю','','ac-link'):''}
      </section>`);
  }
  async function library() {
    const data=await call('files',{page,query:query||undefined});
    const showFiles=data.files.length||query||page;
    const drop=`<label class="ws-drop${showFiles?' ws-compact':''}">
      <input type="file" accept=".svg,image/svg+xml" aria-label="Выберите SVG">
      <span class="ws-paper" aria-hidden="true">${icon('code')}</span>
      <span class="ac-grow"><strong>Добавьте SVG</strong><small>Перетащите файл сюда или выберите на устройстве</small><small>Статический SVG до 512 КБ</small></span>
      <span class="ac-btn ac-primary">${icon('upload')}Выбрать файл</span></label>`;
    const preview=selection?`<section class="ac-panel ws-block">
      <div class="ws-row ws-preview">${svgPreview('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(selection.svg))}
      <div class="ac-grow"><strong>${esc(selection.name)}.svg</strong><small>${size(selection.original)} → ${size(selection.bytes)}</small>
        <p>Сохраним оптимизированную версию без комментариев и лишних пробелов</p></div></div>
      <div class="ws-row ws-confirm">${btn('discard','Отмена')}${btn('save','Сохранить','','ac-primary')}</div></section>`:'';
    render(heading('Мои SVG','Личная библиотека · до 200 файлов')+
      (pro?preview||drop:'<a class="ac-btn" href="#plans">Открыть библиотеку с Pro</a>')+
      (pro&&showFiles?form('filter',data.beta?'Название или #rrggbb':'Название файла','Найти',query):'')+
      (data.files.length?grid(data.files.map(f=>fileCard(f,pro)).join('')):showFiles?
        panel(empty('search','Ничего не найдено','Измените запрос или сбросьте поиск')):'')+pager(data.hasMore)+
      (pro?panel(toggle('library','Доступ для MCP','Разрешить ИИ-агентам искать и получать ваши SVG. Ссылки действуют 5 минут',data.enabled)+
        toggle('beta','Поиск по цвету <span class="ws-beta">Бета</span>','Ищите по HEX или выберите цвет под файлом. Учитываются первые 12 HEX-цветов',data.beta)):''));
  }
  function support() {
    render(heading('Поддержка')+(pro?panel(`<h2>Приоритетное обращение Pro</h2>
      <form data-edit="support"><input name="contact" aria-label="Telegram" placeholder="@username" required pattern="@[a-zA-Z0-9_]{5,32}" value="${state.username?'@'+esc(state.username):''}">
      <textarea name="message" rows="4" required maxlength="400" placeholder="Чем помочь?" aria-label="Сообщение"></textarea>
      <small>Передадим администратору ваш Telegram и текст обращения</small><button class="ac-btn ac-primary">Отправить</button></form>`):'')+
      '<a class="ac-help" href="https://t.me/mansurov_rafael" target="_blank" rel="noopener">Написать в Telegram</a>');
  }
  function redraw() {
    if (screen==='activity') return activity();
    if (screen==='support') return support();
    if (screen==='library') return library();
    return id?detail():collections();
  }
  async function run(task,anchor) {
    if (pending) return;
    pending=true;
    const status=root.querySelector('[role=status]');
    if (status?.classList.contains('ac-note')) status.hidden=true;
    root.inert=true;
    root.setAttribute('aria-busy','true');
    try { await task(); }
    catch (e) {
      if (e.message==='expired') return failure(e);
      if (root.isConnected) notify(messages[e.message]||'Не удалось выполнить действие. Обновите страницу и попробуйте ещё раз',anchor);
    } finally {pending=false;root.inert=false;root.removeAttribute('aria-busy');}
  }
  root.addEventListener('submit',event=>{
    event.preventDefault();
    const form=event.target;
    const action=form.dataset.edit;
    const fields=new FormData(form);
    const value=fields.get('value')?.trim();
    run(async()=>{
      if (action==='support') {
        const answer=await call(action,{contact:fields.get('contact'),message:fields.get('message'),confirmed:true});
        return render(heading('Обращение принято')+panel('Номер заявки · '+esc(answer.id)));
      }
      if (!value) throw Error('invalid_arguments');
      if (action==='filter') { query=value;page=0; }
      else if (action==='search') {query=value;results=(await call(action,{query})).items;}
      else if (action==='create') id=(await call(action,{name:value})).id;
      else if (action==='accept') id=(await call(action,{code:value})).id;
      else if (action==='invite') invite=(await call(action,{id,name:value})).code;
      else if (action==='rename') await call(action,{id,name:value});
      await redraw();
      if (['accept','create','rename'].includes(action)) root.scrollIntoView({block:'start'});
      if (action==='invite') root.querySelector('code')?.scrollIntoView({block:'center'});
    },form);
  });
  function previewFile(files) {
    if (!files.length) return;
    run(async()=>{
      if (files.length!==1) throw Error('multiple');
      const [file]=files;
      if (file.size>524288 || !/\.svg$/i.test(file.name)) throw Error('invalid_svg');
      const name=file.name.slice(0,-4).trim().slice(0,80)||'SVG';
      const source=await file.text();
      const data=await call('preview',{name,svg:source});
      selection={...data,name,source};
      await redraw();
    },root.querySelector('.ws-drop'));
  }
  root.addEventListener('change',event=>{
    if (!event.target.files) return;
    previewFile([...event.target.files]);
    event.target.value='';
  });
  for (const type of ['dragover','dragleave','drop']) {
    root.addEventListener(type,event=>{
      const zone=event.target.closest('.ws-drop');
      if (!zone) return;
      event.preventDefault();
      zone.classList.toggle('ws-over',type==='dragover');
      if (type==='drop') previewFile([...event.dataTransfer.files]);
    });
  }
  root.addEventListener('input',event=>{
    if (!event.target.closest('.ws-filter')) return;
    const search=event.target.value.trim().toLowerCase();
    const folders=root.querySelectorAll('.ws-folder');
    for (const folder of folders) folder.hidden=!folder.querySelector('strong').textContent.toLowerCase().includes(search);
    root.querySelector('.ws-no-match').hidden=!!root.querySelector('.ws-folder:not([hidden])');
  });
  function showCreate(open) {
    const box=root.querySelector('.ws-create');
    box.hidden=!open;
    root.querySelector('[data-ws=create]').hidden=open;
    const welcome=root.querySelector('.ws-welcome');
    if (welcome) welcome.hidden=open;
    (open?box.querySelector('input'):root.querySelector('[data-ws=create]')).focus();
  }
  root.addEventListener('keydown',event=>{
    if (event.key==='Escape'&&event.target.closest('.ws-create')) showCreate(false);
  });
  root.addEventListener('click',event=>{
    const button=event.target.closest('button[data-ws]');
    if (!button) return;
    const {value,dataset:{ws:action}}=button;
    if (action==='background') {
      button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));
      return;
    }
    if (action==='create'||action==='cancel') return showCreate(action==='create');
    if (action==='tab'&&searches===Boolean(+value)) return;
    run(async()=>{
      switch (action) {
        case 'tab': searches=Boolean(+value);page=0;break;
        case 'open': id=value;break;
        case 'toggle':
          await call('settings',{key:value,value:button.getAttribute('aria-checked')!=='true'});
          if (value==='searches') firstActivityPage=null;
          break;
        case 'save':
          await call('upload',{name:selection.name,svg:selection.source});
          selection=null;query='';page=0;break;
        case 'discard': selection=null;break;
        case 'color': query=value;page=0;break;
        case 'download': {
          const {files}=await call('file',{id:value});
          if (!root.isConnected) return;
          const link=document.createElement('a');
          link.href=files[0].url+'&download='+encodeURIComponent(files[0].name+'.svg');
          link.rel='noreferrer';link.click();return;
        }
        case 'delete_file':
          if (!confirm('Удалить SVG из личной библиотеки?')) return;
          await call(action,{id:value});page=0;break;
        case 'clear':
          if (!confirm('Очистить всю историю поиска MCP? Лимит материалов не изменится.')) return;
          await call(action);firstActivityPage=null;page=0;break;
        case 'copy': await navigator.clipboard.writeText(invite);button.textContent='Скопировано';return;
        case 'revoke': await call(action,{id,invite:value});invite='';break;
        case 'add':
          await call(action,{id,materials:[value]});
          break;
        case 'remove': await call(action,{id,material:value});break;
        case 'delete':
          if (!confirm('Удалить коллекцию и отозвать доступ у всех участников?')) return;
          await call(action,{id});
          // fall through
        case 'back': id='';invite='';results=null;query='';break;
        case 'close': query='';results=null;page=0;break;
        case 'next': page++;break;
        case 'prev': page--;break;
        default: return;
      }
      await redraw();
      if (['prev','next','back','open','color'].includes(action)) {
        const target=root.querySelector('.ws-tabs,[data-edit=filter]')||root;
        target.scrollIntoView({block:'start'});
      }
    },button.closest('.ws-grid,.ac-panel,.ws-details,.ws-tabs')).then(()=>{
      if (action==='tab') root.querySelector('[role=tab][aria-selected=true]')?.focus({preventScroll:true});
      if (action==='toggle') root.querySelector(`[role=switch][value="${value}"]`)?.focus({preventScroll:true});
    });
  });
  return run(redraw);
}
