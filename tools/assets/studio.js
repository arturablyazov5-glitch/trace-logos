const byId = id => document.getElementById(id);
const locale = document.documentElement.lang.toLowerCase();
const lang = ['ru', 'en', 'es', 'pt-br'].indexOf(locale);
const message = (...versions) => versions[Math.max(lang, 0)];
const status = byId('status');

// Optical alignment uses the actual ink bounds, including punctuation below the x-height.
async function centerGlyphs() {
  const tiles = document.querySelectorAll('.ts-orbit i');
  for (const tile of tiles) {
    const glyph = document.createElement('span');
    glyph.textContent = tile.textContent;
    const baseline = document.createElement('span');
    baseline.className = 'ts-baseline';
    glyph.append(baseline);
    tile.replaceChildren(glyph);
  }
  await document.fonts.ready;
  const context = document.createElement('canvas').getContext('2d');
  if (!context) return;
  const measure = () => {
    for (const tile of tiles) {
      const glyph = tile.firstElementChild;
      const style = getComputedStyle(glyph);
      context.font = style.fontWeight + ' ' + style.fontSize + ' ' + style.fontFamily;
      context.textBaseline = 'alphabetic';
      const bounds = context.measureText(glyph.textContent);
      const baseline = glyph.lastElementChild.offsetTop;
      const inkCenter = baseline + (bounds.actualBoundingBoxDescent - bounds.actualBoundingBoxAscent) / 2;
      const shift = glyph.offsetHeight / 2 - inkCenter;
      glyph.style.transform = 'translateY(' + shift + 'px)';
    }
  };
  measure();
  new ResizeObserver(measure).observe(document.querySelector('.ts-hero'));
}
centerGlyphs();

function examples(pairs) {
  const demo = document.querySelector('.ts-demo');
  const titles = [...demo.querySelectorAll('.ts-examples-labels b, .ts-tabs button')].map(button => button.textContent);
  const [before, after] = [...demo.querySelectorAll('.ts-examples-labels small, .ts-compare small')].map(label => label.textContent);
  const grid = document.createElement('div');
  grid.className = 'ts-examples';
  function element(tag, value) {
    const node = document.createElement(tag);
    node.textContent = value;
    return node;
  }
  pairs.forEach(([source, result], index) => {
    const card = document.createElement('article');
    if (byId('source')) {
      const names = [
        ['Кавычки', 'Quotation marks', 'Comillas', 'Aspas'],
        ['Тире', 'Dashes', 'Rayas', 'Travessões'],
        ['Лишние пробелы', 'Extra spaces', 'Espacios extra', 'Espaços extras'],
        ['Многоточие', 'Ellipsis', 'Puntos suspensivos', 'Reticências'],
        ['Прямая речь', 'Direct speech', 'Discurso directo', 'Discurso direto'],
        ['Неразрывные пробелы', 'Nonbreaking spaces', 'Espacios inseparables', 'Espaços inseparáveis'],
        ['Денежные суммы', 'Currency', 'Moneda', 'Moeda'],
        ['Диапазоны', 'Ranges', 'Intervalos', 'Intervalos'],
        ['Номер', 'Number sign', 'Número', 'Número']
      ];
      card.setAttribute('aria-label', message(...names[index]));
    } else {
      card.append(element('h3', titles[index]));
    }
    for (const [label, value] of [[before,source],[after,result]]) {
      const row = document.createElement('div');
      row.append(element('small', byId('source')
        ? (label === before ? message('До', 'Before', 'Antes', 'Antes') : message('После', 'After', 'Después', 'Depois'))
        : label));
      const line = element('span', '');
      const highlights = byId('drop')
        ? [/(#[a-f0-9]+)/i, /d="([^"]+)"/, /(<!--.*?-->)/][index]
        : [ /([«»"])/g, /([—-]|\u00a0)/g, /( {2,}|\u00a0)/g, /(\.{3}|…)/g,
            /([«»"]|\u00a0)/g, /(\u00a0)/g, /(руб\.|₽|\u00a0)/g, /([‑-])/g, /(№[ ]|\u00a0)/g ][index];
      let offset = 0;
      for (const match of value.matchAll(new RegExp(highlights.source, 'gi'))) {
        const start = match.index + match[0].indexOf(match[1]);
        line.append(value.slice(offset, start));
        const visible = match[1].replaceAll('\u00a0','°').replace(/ {2,}/g, spaces => '·'.repeat(spaces.length));
        line.append(element('mark', visible));
        offset = start + match[1].length;
      }
      line.append(value.slice(offset));
      row.append(line);
      card.append(row);
    }
    grid.append(card);
  });
  demo.replaceChildren(demo.querySelector('h2'), grid);
}

function textStudio() {
  const source = byId('source');
  const copy = byId('copy');
  const marks = byId('marks');
  const toggles = [...document.querySelectorAll('.ts-switches input')];
  let formatted = '';
  const sample = 'В студии "Линия"   новый проект - серия афиш...\nПриходите в пятницу в 19:00. Вход - 500 руб.';
  const lines = ['Студия "Линия"', 'Дизайн - это диалог', 'В   студии', 'Продолжение следует...', 'Он сказал: "Привет!"', 'В доме у реки', 'Цена 500 руб.', '2020-2026', '№ 12'];
  examples(lines.map(line => [line, typografize(line, CONTENT_OPTS)]));
  function update() {
    const options = Object.fromEntries(toggles.map(input => [input.name, input.checked]));
    formatted = typografize(source.value, { ...CONTENT_OPTS, ...options, spaces: options.nbsp });
    byId('result').textContent = marks.checked ? formatted.replaceAll(' ', '·').replaceAll('\u00a0', '°') : formatted;
    copy.disabled = !formatted.trim();
    byId('clear').hidden = !source.value;
    byId('sample').hidden = !!source.value;
    status.textContent = '';
  }
  source.addEventListener('input', update);
  for (const toggle of [...toggles, marks]) toggle.addEventListener('change', update);
  byId('sample').onclick = () => { source.value = sample; update(); source.focus(); };
  byId('clear').onclick = () => { source.value = ''; update(); source.focus(); };
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(formatted);
      status.textContent = message('Текст скопирован', 'Text copied', 'Texto copiado', 'Texto copiado');
    } catch {
      marks.checked = false;
      update();
      const range = document.createRange();
      range.selectNodeContents(byId('result'));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      // Browsers can turn nonbreaking spaces into plain spaces when copying a selection.
      const copyPlainText = event => {
        if (!event.clipboardData) return;
        event.preventDefault();
        event.clipboardData.setData('text/plain', formatted);
      };
      document.addEventListener('copy', copyPlainText, { once: true });
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {
        // Keep the clean result selected for manual copying.
      } finally {
        document.removeEventListener('copy', copyPlainText);
      }
      if (copied) {
        getSelection().removeAllRanges();
        status.textContent = message('Текст скопирован', 'Text copied', 'Texto copiado', 'Texto copiado');
        return;
      }
      status.textContent = message('Скопируйте выделенный текст', 'Copy the selected text', 'Copia el texto seleccionado', 'Copie o texto selecionado');
    }
  };
  update();
}

async function vectorStudio() {
  const drop = byId('drop');
  const file = byId('file');
  const download = byId('download');
  const sample = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
    <!-- A six-petal flower -->
    <g transform="translate(80 80)" fill="#7352ec">
      ${Array.from({length:6}, (_, i) => `<ellipse transform="rotate(${i * 60})" cx="0" cy="-35" rx="22" ry="38" />`).join('\n      ')}
      <circle cx="0" cy="0" r="18" fill="#ffdf53"/>
    </g>
  </svg>`;
  let request = 0;
  let urls = [];
  function release() {
    urls.forEach(url => URL.revokeObjectURL(url));
    urls = [];
  }
  const bytes = size => size.toLocaleString(locale) + message(' Б', ' B', ' B', ' B');
  const engine = () => import('./vendor/svgo-4.0.0.mjs');
  async function load(input) {
    const id = ++request;
    release();
    byId('loaded').hidden = true;
    byId('empty').hidden = false;
    download.removeAttribute('href');
    status.textContent = message('Оптимизация…', 'Optimizing…', 'Optimizando…', 'Otimizando…');
    try {
      if (!input || input.size > 10 * 1024 * 1024) throw Error();
      const raw = await input.text();
      if (id !== request) return;
      const doc = new DOMParser().parseFromString(raw, 'image/svg+xml');
      if (doc.documentElement.localName !== 'svg' || doc.documentElement.namespaceURI !== 'http://www.w3.org/2000/svg' || doc.querySelector('parsererror')) throw Error();
      if (doc.querySelector('script,foreignObject') || [...doc.querySelectorAll('*')].some(element =>
        [...element.attributes].some(attr => /^on/i.test(attr.name) || /^\s*javascript:/i.test(attr.value))
      )) throw Error();
      const { optimize } = await engine();
      if (id !== request) return;
      const output = optimize(raw, {multipass:true, plugins:[
        {name:'preset-default', params:{overrides:{cleanupIds:false}}},
        'removeScripts'
      ]}).data;
      const original = new Blob([input], {type:'image/svg+xml'});
      const optimized = new Blob([output], {type:'image/svg+xml'});
      const best = optimized.size < input.size ? optimized : original;
      urls = [original, best].map(blob => URL.createObjectURL(blob));
      const images = [byId('original'), byId('optimized')];
      images.forEach((img, i) => { img.src = urls[i]; });
      await Promise.all(images.map(img => img.decode()));
      if (id !== request) return;
      byId('before').textContent = bytes(input.size);
      byId('after').textContent = bytes(best.size);
      byId('saving').textContent = best === original ? message('Уже оптимизирован', 'Already optimized', 'Ya optimizado', 'Já otimizado') :
        '−' + ((1 - best.size / input.size) * 100).toLocaleString(locale,{maximumFractionDigits:1}) + '%';
      download.href = urls[1];
      download.download = input.name.replace(/\.svg$/i,'') + '-optimized.svg';
      byId('empty').hidden = true;
      byId('loaded').hidden = false;
      status.textContent = '';
    } catch {
      if (id !== request) return;
      release();
      status.textContent = message('Не удалось открыть SVG. Выберите корректный файл до 10 МБ.', 'Choose a valid SVG up to 10 MB.', 'Elige un SVG válido de hasta 10 MB.', 'Escolha um SVG válido de até 10 MB.');
    }
  }
  byId('choose').onclick = byId('another').onclick = () => file.click();
  file.onchange = () => { if (file.files.length) load(file.files[0]); file.value = ''; };
  byId('sample').onclick = () => load(new File([sample], 'flower.svg'));
  drop.ondragover = event => { event.preventDefault(); drop.classList.add('over'); };
  drop.ondragleave = () => drop.classList.remove('over');
  drop.ondrop = event => {
    event.preventDefault();
    drop.classList.remove('over');
    load(event.dataTransfer.files[0]);
  };
  const { optimize } = await engine();
  const fragments = ['<path fill="#ffffff" d="M1 2h3"/>', '<path d="M 0.00 0.00 L 30.00 0.00"/>', '<!-- icon -->\n<circle r="8"/>'];
  examples(fragments.map(fragment => [fragment, optimize('<svg>'+fragment+'</svg>').data.slice(5,-6)]));
}
if (byId('source')) textStudio();
else vectorStudio();
