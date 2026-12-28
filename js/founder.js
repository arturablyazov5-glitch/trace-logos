const profile = document.querySelector('.founder');

// Links still open the individual clips if scripting is disabled.
const examples = profile.querySelector('.examples');
const player = examples.querySelector('video');
const clips = Array.from(examples.querySelectorAll('[data-clip]'));

function showExample(link) {
  if (!link.hasAttribute('aria-current')) {
    for (const clip of clips) clip.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    player.poster = link.querySelector('img').src;
    player.src = link.href;
    player.setAttribute('aria-label', link.textContent.trim());
    examples.querySelector('#example-caption').textContent = link.dataset.caption;
  }
  player.play().catch(() => { /* Native controls remain available if autoplay is blocked. */ });
}

// Native loop would repeat one video. Advance the playlist after each clip.
player.addEventListener('ended', () => {
  const index = clips.findIndex(clip => clip.hasAttribute('aria-current'));
  showExample(clips[(index + 1) % clips.length]);
});

for (const clip of clips) {
  clip.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showExample(clip);
  });
}

// Keep all seven descriptions in the HTML. The overlapping panels reserve
// space for the longest step so the navigation stays put between selections.
const steps = Array.from(profile.querySelectorAll('.process-step'));
const navigation = profile.querySelector('.step-nav');
const actions = profile.querySelector('.step-actions');
const [previous, next] = actions.querySelectorAll('button');
let currentStep = 0;
const stepButtons = steps.map((step, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', 'Этап ' + (index + 1) + '. ' + step.dataset.label);
  button.setAttribute('aria-controls', step.id);
  button.title = step.dataset.label;
  button.addEventListener('click', () => selectStep(index));
  navigation.append(button);
  return button;
});

function selectStep(index) {
  currentStep = (index + steps.length) % steps.length;
  navigation.querySelector('.step-count').textContent = `Этап ${currentStep + 1} из ${steps.length}`;
  steps.forEach((step, i) => {
    stepButtons[i].classList.toggle('completed', i < currentStep);
    step.toggleAttribute('inert', i !== currentStep);
    stepButtons[i].setAttribute('aria-pressed', String(i === currentStep));
  });
  next.textContent = currentStep === steps.length - 1 ? 'Сначала' : 'Далее';
  const clip = clips.find(item => item.dataset.clip === steps[currentStep].dataset.example);
  if (clip) showExample(clip);
}

previous.addEventListener('click', () => selectStep(currentStep - 1));
next.addEventListener('click', () => selectStep(currentStep + 1));
navigation.addEventListener('keydown', event => {
  const index = stepButtons.indexOf(event.target);
  if (index < 0 || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const offsets = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: steps.length - 1 };
  selectStep(offsets[event.key]);
  stepButtons[currentStep].focus();
});
selectStep(0);
navigation.hidden = actions.hidden = false;

// Scroll snapping also works with touch and without the controls.
function setupClientSlider(section) {
  const track = section.querySelector('.slider-track');
  const slides = Array.from(track.children);
  const prev = section.querySelector('.slider-prev');
  const next = section.querySelector('.slider-next');
  const dots = section.querySelector('.slider-dots');
  let count = 0;
  let stride = 0;
  let slideWidth = 0;
  let index = 0;

  const loop = section.id === 'reviews';
  const wrap = value => (value % count + count) % count;
  let center = 0;
  let origin = 0;
  let settleTimer;

  // Rotate CSS positions only. Reparenting a playing audio element resets it.
  function centerSlides() {
    if (!loop || !count) return;
    clearTimeout(settleTimer);
    origin = index;
    slides.forEach((slide, i) => {
      slide.style.order = wrap(i - origin + center);
    });
    track.scrollTo({ left: center * stride, behavior: 'instant' });
  }

  function select(target) {
    const destination = wrap(target);
    if (loop) {
      centerSlides();
      const direction = wrap(destination - origin);
      const delta = direction > count / 2 ? direction - count : direction;
      if (Math.abs(delta) > center) {
        index = destination;
        centerSlides();
        update();
        return;
      }
      track.scrollTo({ left: (center + delta) * stride,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    } else {
      track.scrollTo({ left: destination * stride });
    }
    index = destination;
  }

  function update() {
    if (!count || !stride) return;
    // Scroll snap may fire before ResizeObserver recalculates the new slide positions.
    if (loop && slides[0].getBoundingClientRect().width !== slideWidth) return;
    const position = Math.round(track.scrollLeft / stride);
    index = loop ? wrap(origin + position - center) : Math.max(0, Math.min(count - 1, position));
    if (loop && position !== center) {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(centerSlides, 160);
    }
    Array.from(dots.children).forEach((dot, i) => {
      dot.setAttribute('aria-current', String(i === index));
    });
  }

  function resize() {
    if (!track.clientWidth) return;
    const visible = Number(getComputedStyle(section).getPropertyValue('--shown'));
    const positions = loop ? slides.length : Math.max(1, slides.length - visible + 1);
    center = Math.floor((slides.length - visible) / 2);
    slideWidth = slides[0].getBoundingClientRect().width;
    stride = slideWidth + parseFloat(getComputedStyle(track).columnGap);
    if (positions !== count) {
      count = positions;
      prev.hidden = next.hidden = dots.hidden = count < 2;
      dots.replaceChildren();
      for (let i = 0; i < count; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Слайд ' + (i + 1) + ' из ' + count);
        dot.setAttribute('aria-controls', track.id);
        dot.addEventListener('click', () => select(i));
        dots.append(dot);
      }
    }
    centerSlides();
    update();
  }

  prev.addEventListener('click', () => select(index - 1));
  next.addEventListener('click', () => select(index + 1));
  track.addEventListener('scroll', update, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: count - 1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target);
  });
  resize();
  const layout = new ResizeObserver(resize);
  layout.observe(track);
  if (loop) layout.observe(slides[0]);
}

profile.querySelectorAll('.client-slider').forEach(setupClientSlider);

const voices = profile.querySelectorAll('.review-slide audio[data-wave]');
for (const audio of voices) {
  const name = audio.closest('article').querySelector('h3').textContent;
  const panel = document.createElement('div');
  panel.className = 'voice';
  panel.innerHTML = '<button type="button"></button><div class="voice-wave"><input type="range" min="0" step="0.01" value="0"></div><span class="voice-time"></span>';
  const toggle = panel.querySelector('button');
  const seek = panel.querySelector('input');
  const time = panel.querySelector('.voice-time');
  seek.setAttribute('aria-label', 'Перемотка записи — ' + name);
  const bars = audio.dataset.wave.split(',').map(height => {
    const bar = document.createElement('i');
    bar.style.height = height + '%';
    seek.before(bar);
    return bar;
  });
  let useNative = false;
  function updateVoice() {
    if (useNative || !Number.isFinite(audio.duration)) return;
    seek.max = audio.duration;
    seek.value = audio.currentTime;
    seek.setAttribute('aria-valuetext', Math.round(audio.currentTime) + ' из ' + Math.round(audio.duration) + ' секунд');
    const seconds = Math.round(audio.duration - audio.currentTime);
    time.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    bars.forEach((bar, i) => bar.classList.toggle('played', i / bars.length < audio.currentTime / audio.duration));
    panel.classList.toggle('playing', !audio.paused);
    toggle.setAttribute('aria-label', (audio.paused ? 'Слушать' : 'Пауза') + ' — ' + name);
    if (!panel.isConnected && !audio.error) {
      audio.hidden = true;
      audio.after(panel);
    }
  }
  function fallback() {
    panel.remove();
    audio.hidden = false;
    useNative = true;
  }
  toggle.onclick = () => {
    if (audio.paused) audio.play().catch(error => { if (error.name !== 'AbortError') fallback(); });
    else audio.pause();
  };
  seek.oninput = () => { audio.currentTime = Number(seek.value); };
  audio.addEventListener('play', () => {
    for (const other of voices) if (audio !== other) other.pause();
  });
  for (const event of ['loadedmetadata','durationchange','play','pause','timeupdate','seeked']) audio.addEventListener(event, updateVoice);
  audio.addEventListener('ended', () => { audio.currentTime = 0; });
  audio.addEventListener('error', fallback);
  updateVoice();
}

const reviewPopup = profile.querySelector('#review-popup');
if (reviewPopup?.showModal && 'ResizeObserver' in window) {
  const identity = reviewPopup.querySelector('.review-profile');
  const reading = reviewPopup.querySelector('.review-reading');
  const track = profile.querySelector('#reviews-slides');
  let trigger;
  let voiceSlot;

  function resetPreview(body) {
    const cut = body.querySelector('.review-cut');
    if (!cut) return;
    cut.classList.remove('review-cut');
    cut.style.webkitLineClamp = '';
    cut.hidden = false;
  }

  function measure(body) {
    resetPreview(body);
    const button = body.nextElementSibling.querySelector('.review-more');
    button.hidden = body.scrollHeight <= body.clientHeight + 1;
    if (button.hidden) return;

    // Keep whole lines, accounting for the spacing between paragraphs.
    const bottom = body.getBoundingClientRect().bottom;
    const line = parseFloat(getComputedStyle(body).lineHeight);
    for (const paragraph of body.children) {
      const rect = paragraph.getBoundingClientRect();
      if (rect.bottom <= bottom + 1) continue;
      const lines = Math.floor((bottom - rect.top + 1) / line);
      paragraph.classList.add('review-cut');
      if (lines > 0) paragraph.style.webkitLineClamp = lines;
      else paragraph.hidden = true;
      break;
    }
  }

  function openReview(card, button) {
    trigger = button;
    identity.style.setProperty('--glow', getComputedStyle(card).getPropertyValue('--glow'));
    identity.replaceChildren(...['.review-byline', '.review-stars', '.review-source'].map(selector =>
      card.querySelector(selector).cloneNode(true)));
    identity.querySelector('h3').id = 'review-author';
    const body = card.querySelector('.review-body').cloneNode(true);
    resetPreview(body);
    reading.replaceChildren(body);

    // Keep the playing audio in its original card. Only the controls travel.
    const voice = card.querySelector('.voice');
    if (voice) {
      voiceSlot = document.createElement('div');
      voiceSlot.style.height = voice.offsetHeight + 'px';
      voiceSlot.className = 'voice';
      voice.replaceWith(voiceSlot);
      reading.prepend(voice);
    }
    reviewPopup.showModal();
    reading.scrollTop = 0;
  }

  reviewPopup.addEventListener('click', event => {
    if (event.target === reviewPopup) reviewPopup.close();
  });
  reviewPopup.addEventListener('close', () => {
    const voice = reading.querySelector('.voice');
    if (voice) voiceSlot.replaceWith(voice);
    else voiceSlot?.remove();
    voiceSlot = null;
    identity.replaceChildren();
    reading.replaceChildren();
    trigger?.focus({ preventScroll: true });
    trigger = null;
  });

  const sizes = new ResizeObserver(entries => {
    for (const entry of entries) measure(entry.target);
  });
  track.classList.add('reviews-ready');
  for (const card of track.children) {
    const body = card.querySelector('.review-body');
    const footer = document.createElement('div');
    footer.className = 'review-footer';
    const button = document.createElement('button');
    button.type = 'button';
    button.hidden = true;
    button.className = 'review-more';
    button.textContent = 'Читать ещё';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', reviewPopup.id);
    button.setAttribute('aria-label', 'Читать ещё — ' + card.querySelector('h3').textContent);
    button.addEventListener('click', () => openReview(card, button));
    footer.append(card.querySelector('.review-source'), button);
    card.append(footer);
    sizes.observe(body);
  }
  document.fonts.ready.then(() => track.querySelectorAll('.review-body').forEach(measure));
}
