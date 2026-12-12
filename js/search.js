import { switchLayout, highlight, fuzzyMatchToken } from './utils.js';
import { setSectionHidden, loadCardImage, resetContentScroll, updateVirtualizedSections, scheduleVirtualizedSections } from './virtual.js';
import { animateSectionReflow } from './reflow.js';

let _sectionEls, _searchCount, _ensureSectionCards, _getTotalCards, _updateScrollTopButton, _getDisplayName, _matchesFormat, _updateSectionCount, _onEmptyState;

export function initSearch({ sectionEls, searchCount, ensureSectionCards, getTotalCards, updateScrollTopButton, getDisplayName, matchesFormat, updateSectionCount, onEmptyState }) {
  _sectionEls = sectionEls;
  _searchCount = searchCount;
  _ensureSectionCards = ensureSectionCards;
  _getTotalCards = getTotalCards;
  _updateScrollTopButton = updateScrollTopButton;
  _getDisplayName = getDisplayName ?? (item => item.name);
  _matchesFormat = matchesFormat ?? (() => true);
  _updateSectionCount = updateSectionCount;
  _onEmptyState = onEmptyState ?? (() => {});
}

// Keyboard result navigation (ArrowUp/Down + Enter) — flattened in the same
// score order the sections/cards are visually reordered into by filterCards.
let _flatResults = [];
let _activeIndex = -1;
let _activeCardEl = null;

function clearActiveCard() {
  if (_activeCardEl) _activeCardEl.classList.remove('kbd-active');
  _activeCardEl = null;
  _activeIndex = -1;
}

function setActiveCard(index) {
  if (_activeCardEl) _activeCardEl.classList.remove('kbd-active');
  _activeIndex = index;
  _activeCardEl = _flatResults[index] ?? null;
  if (_activeCardEl) {
    _activeCardEl.classList.add('kbd-active');
    _activeCardEl.scrollIntoView({ block: 'nearest' });
  }
}

export function moveSearchSelection(delta) {
  if (!_flatResults.length) return;
  const next = _activeIndex < 0
    ? (delta > 0 ? 0 : _flatResults.length - 1)
    : Math.min(Math.max(_activeIndex + delta, 0), _flatResults.length - 1);
  setActiveCard(next);
}

export function openSearchSelection() {
  const card = _activeCardEl ?? _flatResults[0];
  if (!card) return false;
  card.click();
  clearActiveCard();
  return true;
}

// Единый источник правды для разбора запроса и подсчёта релевантности — им
// пользуется не только этот модуль (сетка каталога), но и home-search.js
// (живой поиск на главной) и header-search.js (живой поиск в шапке SEO-страниц),
// чтобы стоп-слова и правила совпадения не расходились по трём копиям.
export const STOP_WORDS = new Set(['логотип', 'лого', 'logo', 'logotype', 'логотипы', 'logotipo', 'logotipos']);

// Единая точка правки для символов-разделителей, которые не должны мешать
// совпадению («т-банк»/«тбанк», «1c/»/«1c»). Один источник — используется и
// для запроса (tokenizeQuery), и для строящихся haystack/nameLow в этом
// модуле, home-search.js, header-search.js и main.js — не дублировать regex.
export function stripSearchPunctuation(s) {
  return s.replace(/[-/]/g, '');
}

// q → { words, rawWords }. words — для подсчёта релевантности (без дефисов
// и слэшей, без стоп-слов); rawWords — для highlight() на исходном написании запроса.
export function tokenizeQuery(q) {
  const trimmed = q.trim();
  const searchable = trimmed.replace(/^(?:(?:descargar|descarga)\s+)?(?:(?:el|los)\s+)?(?:logos?|logotipos?|iconos?)\s+de\s+/i, '');
  const words = stripSearchPunctuation(searchable.toLowerCase()).split(/\s+/).filter(w => w && !STOP_WORDS.has(w));
  const rawWords = trimmed.split(/\s+/).filter(Boolean);
  return { words, rawWords };
}

// Схлопывает подряд идущие одинаковые буквы («оззо» → «озо») — типичный
// эффект залипания/двойного клика клавиши при быстром наборе.
function dedupeChars(s) {
  return s.replace(/(.)\1+/g, '$1');
}

// Варианты одного слова запроса, которые ищутся наравне друг с другом: само
// слово, его раскладка-двойник (switchLayout — тот же физический набор
// клавиш в другой раскладке) и версия каждого из них со схлопнутыми
// повторами букв (dedupeChars). Порог 3+ символа — та же граница, что и у
// fuzzyMatchToken ниже, чтобы схлопывание не выродилось в 1-2-буквенный
// огрызок, совпадающий почти со всем.
function searchCandidates(word) {
  const set = new Set([word, switchLayout(word)]);
  for (const w of [...set]) {
    const dedup = dedupeChars(w);
    if (dedup.length >= 3) set.add(dedup);
  }
  return [...set];
}

export function scoreWord(word, haystack) {
  const candidates = searchCandidates(word);
  for (const c of candidates) if (haystack.includes(c)) return 100;
  const tokens = haystack.split(/\s+/);
  let best = 0;
  for (const t of tokens) {
    if (!t) continue;
    if (candidates.includes(t)) { best = Math.max(best, 90); continue; }
    if (candidates.some(c => t.startsWith(c))) { best = Math.max(best, 70); continue; }
    // Require 3+ chars to prevent single-letter tokens ("т", "в") from matching everything
    if (t.length >= 3 && candidates.some(c => c.startsWith(t))) { best = Math.max(best, 30); }
  }
  if (best === 0) {
    for (const t of tokens) {
      if (!t) continue;
      for (const c of candidates) {
        const dist = fuzzyMatchToken(c, t);
        if (dist > 0) best = Math.max(best, dist === 1 ? 20 : 10);
      }
    }
  }
  return best;
}

export function matchWord(word, haystack) {
  return scoreWord(word, haystack) > 0;
}

function nameBonus(w, nameLow) {
  if (nameLow === w) return 200;
  if (nameLow.startsWith(w + ' ')) return 150;
  if (nameLow.startsWith(w)) return 130;
  if (nameLow.includes(w)) return 50;
  return 0;
}

// Words don't all have to match (AND) — a query like "скачать вк" or "значок
// вк" carries filler words no tag will ever contain. Any item with at least
// one matching word qualifies; items matching every word are ranked above
// partial matches via the matched/total fraction, so noise words can't drown
// out a full match without needing a hand-maintained stop-word list.
// haystack/nameLow are plain strings so this also works for JSON items
// (home-search.js, header-search.js), not just DOM cards.
export function scoreQuery(words, haystack, nameLow) {
  let total = 0;
  let matched = 0;
  for (const w of words) {
    const s = scoreWord(w, haystack);
    if (s === 0) continue;
    matched++;
    total += s + nameBonus(w, nameLow);
  }
  if (matched === 0) return 0;
  return matched === words.length ? total : total * matched / words.length;
}

function scoreCard(words, card) {
  return scoreQuery(words, card.dataset.search, stripSearchPunctuation(card._item.name.toLowerCase()));
}

function updateSearchCount(visible, hasQuery) {
  if (!hasQuery) {
    _searchCount.classList.remove('visible');
    _searchCount.textContent = '';
    return;
  }
  _searchCount.textContent = visible + ' из ' + _getTotalCards();
  _searchCount.classList.add('visible');
}

export function filterCards(q, { animate = false } = {}) {
  const { words, rawWords } = tokenizeQuery(q);
  const hasQuery = words.length > 0;
  let visibleCardCount = 0;
  const hitSections = [];

  _sectionEls.forEach(section => {
    _ensureSectionCards(section);
    let sectionBestScore = 0;

    const doMutate = () => {
      const matchingCards = [];
      section.cards.forEach(card => {
        const score = !_matchesFormat(card._item) ? 0
          : !hasQuery ? 1
          : card._item.comingSoon ? 0 // excluded from search matching — not part of the ready-catalog denominator
          : scoreCard(words, card);
        const match = score > 0;
        card.classList.toggle('hidden', !match);
        if (!match) return;
        card._searchScore = score;
        visibleCardCount++;
        matchingCards.push(card);

        const item = card._item;
        const labelEl = card.querySelector('.label');
        const pathEl = card.querySelector('.card-path');
        if (hasQuery) {
          labelEl.innerHTML = highlight(_getDisplayName(item), rawWords);
          pathEl.innerHTML = highlight(item.figma, rawWords);
          card.classList.add('show-path');
        } else {
          labelEl.textContent = _getDisplayName(item);
          pathEl.textContent = item.figma;
          card.classList.remove('show-path');
        }

        if (score > sectionBestScore) sectionBestScore = score;
      });

      if (hasQuery && matchingCards.length > 1) {
        matchingCards.sort((a, b) => b._searchScore - a._searchScore);
      }

      section.visibleCards = matchingCards;
      _updateSectionCount(section);
      section.grid.style.height = '';
      if (section.mounted) { section.grid.replaceChildren(...matchingCards); matchingCards.forEach(loadCardImage); }
    };

    if (animate) animateSectionReflow(section, doMutate);
    else doMutate();

    const any = section.visibleCards.length > 0;
    setSectionHidden(section.sec, !any);
    if (any) hitSections.push({ section, score: sectionBestScore });
  });

  // Reorder sections by relevance score when searching
  if (hasQuery && hitSections.length > 1) {
    hitSections.sort((a, b) => b.score - a.score);
    const container = hitSections[0].section.sec.parentElement;
    if (container) {
      for (const { section } of hitSections) container.appendChild(section.sec);
    }
  } else if (!hasQuery) {
    // Restore original manifest order
    const container = _sectionEls[0]?.sec?.parentElement;
    if (container) {
      for (const section of _sectionEls) container.appendChild(section.sec);
    }
  }

  updateSearchCount(visibleCardCount, hasQuery);
  const isEmpty = hitSections.length === 0 && hasQuery;
  document.getElementById('empty').classList.toggle('show', isEmpty);
  document.getElementById('content').style.display = isEmpty ? 'none' : '';
  if (isEmpty) {
    _onEmptyState();
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    const allNav = document.querySelector('[data-section="all"]');
    if (allNav) allNav.classList.add('active');
  }

  // Highlight the top result so Enter has an obvious, visible target without
  // requiring an arrow-key press first — mirrors a command-palette flow.
  _flatResults = hasQuery ? hitSections.flatMap(h => h.section.visibleCards) : [];
  if (_flatResults.length) setActiveCard(0);
  else clearActiveCard();
  if (hasQuery && !animate) resetContentScroll();
  else requestAnimationFrame(() => { _updateScrollTopButton(); scheduleVirtualizedSections(); });

  return visibleCardCount;
}
