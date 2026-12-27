// The image link remains usable when JavaScript or modal dialogs are unavailable.
const links = document.querySelectorAll('.figure-open');
if (links.length && typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  const dialog = document.createElement('dialog');
  dialog.className = 'figure-viewer';
  dialog.innerHTML = '<div class="figure-controls"><button>−</button><button>+</button><button autofocus>×</button></div><div class="figure-stage" tabindex="0"><img draggable="false" alt=""></div><div class="figure-description"></div>';
  document.body.append(dialog);
  const [less, more, close] = dialog.querySelectorAll('button');
  const stage = dialog.querySelector('.figure-stage');
  const picture = stage.querySelector('img');
  const caption = dialog.querySelector('.figure-description');
  const labels = {
    ru: ['Иллюстрация','Уменьшить','Увеличить','Закрыть'],
    en: ['Illustration','Zoom out','Zoom in','Close'],
    es: ['Ilustración','Alejar','Acercar','Cerrar'],
    pt: ['Ilustração','Reduzir','Ampliar','Fechar']
  };
  const names = labels[document.documentElement.lang.split('-')[0]] || labels.en;
  [dialog,less,more,close].forEach((el,i) => el.setAttribute('aria-label', names[i]));
  let ratio, width, scale;
  function fit() {
    width = Math.min(stage.clientWidth,stage.clientHeight * ratio);
    resize(1);
  }
  function resize(next, x = .5, y = .5) {
    scale = Math.max(1,Math.min(next,6));
    picture.style.width = Math.floor(width * scale) + 'px';
    picture.style.height = Math.floor(width * scale / ratio) + 'px';
    picture.classList.toggle('expanded',scale > 1);
    less.disabled = scale === 1;
    more.disabled = scale === 6;
    stage.scrollLeft = picture.clientWidth * x - stage.clientWidth / 2;
    stage.scrollTop = picture.clientHeight * y - stage.clientHeight / 2;
  }
  function step(factor) {
    const x = picture.clientWidth <= stage.clientWidth ? .5 : (stage.scrollLeft + stage.clientWidth / 2) / picture.clientWidth;
    const y = picture.clientHeight <= stage.clientHeight ? .5 : (stage.scrollTop + stage.clientHeight / 2) / picture.clientHeight;
    resize(scale * factor,x,y);
  }
  less.onclick = () => step(.5);
  more.onclick = () => step(2);
  picture.onclick = e => resize(scale > 1 ? 1 : 2.5,e.offsetX / picture.width,e.offsetY / picture.height);
  close.onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });
  const observer = new ResizeObserver(() => { if (dialog.open) fit(); });
  dialog.addEventListener('close', () => observer.disconnect());
  links.forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
    const source = link.querySelector('img');
    if (!source.naturalWidth) return;
    event.preventDefault();
    ratio = source.naturalWidth / source.naturalHeight;
    picture.src = source.currentSrc;
    picture.alt = source.alt;
    caption.textContent = link.parentNode.querySelector('figcaption')?.textContent || '';
    caption.hidden = !caption.textContent;
    dialog.showModal();
    fit();
    observer.observe(stage);
  }));
}
