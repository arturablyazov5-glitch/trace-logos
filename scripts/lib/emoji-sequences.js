'use strict';
const { LANGS } = require('./en-transform');
const groups = require('../../emoji/combinations.json');
const path = '/emoji/combinations/';
const glossary = '/emoji/glossary.json';
const anchor = emoji => 'seq-' + Array.from(emoji, c => c.codePointAt(0).toString(16)).join('-');

function sequenceIndex(catalog, sets) {
  const segments = new Intl.Segmenter('en', { granularity: 'grapheme' });
  const bySymbol = new Map(), bySequence = new Map(), sections = new Set();
  const examples = new Map();
  for (const set of sets) {
    for (const phrase of set.combinations || []) {
      if (examples.has(phrase.emoji)) throw new Error('Two examples of ' + phrase.emoji);
      examples.set(phrase.emoji, { phrase, set });
    }
  }
  const paragraphs = groups.map(group => {
    if (!/^[a-z-]+$/.test(group.id) || !group.entries.length || sections.has(group.id) ||
        LANGS.some(l => !group.title[l]?.trim())) throw new Error('Invalid combination topic ' + group.id);
    sections.add(group.id);
    const entries = group.entries.map(text => {
      const { emoji } = text;
      const parts = Array.from(segments.segment(emoji), ({ segment }) => catalog.byChar.get(segment));
      if (parts.length < 2 || parts.some(p => !p) || bySequence.has(emoji) ||
          LANGS.some(l => !text[l]?.trim())) throw new Error('Invalid emoji combination ' + emoji);
      const entry = { emoji, text, parts, id: anchor(emoji), ...examples.get(emoji) };
      bySequence.set(emoji, entry);
      for (const part of new Set(parts)) {
        if (!bySymbol.has(part)) bySymbol.set(part, []);
        bySymbol.get(part).push(entry);
      }
      return entry;
    });
    return { ...group, entries };
  });
  return { groups: paragraphs, bySymbol, bySequence };
}

module.exports = { sequencePath: path, glossary, anchor, sequenceIndex };
