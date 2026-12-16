'use strict';

const one = selector => document.querySelector(selector);
const cards = [...document.querySelectorAll('.card')];
const tabs = [...document.querySelectorAll('.tabs button')];
const query = one('#query');
const grade = one('#grade');
const subject = one('#subject');
const savedButton = one('#saved');
const gameGroupHeading = one('#goi-ten-heading');
const storageKey = 'vndoc.teacher.saved.v1';
const validIds = new Set(cards.map(card => card.dataset.id));
let kind = '';
let savedOnly = false;
let saved = new Set();
let storageWritable = true;

function readSaved() {
  if (!storageWritable) return;
  try {
    const values = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(values)) saved = new Set(values.filter(id => validIds.has(id)));
  } catch { /* Keep bookmarks usable for this visit. */ }
}

// A saved roster belongs to the origin where the teacher created it.
try {
  if (localStorage.getItem('batde:v1') !== null) {
    one('[data-id="bat-de"] .launch').href = '/apps/bat-de/';
  }
} catch { /* The standalone game remains available when storage is disabled. */ }

function normalize(value) {
  return value.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
}

const searchable = new Map(cards.map(card => [card, normalize([
  card.querySelector('h3').textContent, card.querySelector('p').textContent,
  card.querySelector('.meta').textContent, card.dataset.keys, card.dataset.sub
].join(' '))]));

function render() {
  const terms = normalize(query.value.trim()).split(/\s+/).filter(Boolean);
  let count = 0;
  let visibleGameGroupCount = 0;
  for (const card of cards) {
    const entry = card.dataset;
    const isSaved = saved.has(entry.id);
    const button = card.querySelector('.save');
    button.hidden = false;
    button.setAttribute('aria-pressed', String(isSaved));
    button.setAttribute('aria-label', (isSaved ? 'Bỏ lưu ' : 'Lưu ') + card.querySelector('h3').textContent);
    button.textContent = isSaved ? '★' : '☆';
    const inGrade = !grade.value || (entry.min && Number(entry.min) <= Number(grade.value) && Number(grade.value) <= Number(entry.max));
    card.hidden = Boolean((kind && entry.kind !== kind) || (subject.value && !entry.sub.split('|').includes(subject.value)) ||
      !inGrade || (savedOnly && !isSaved) || !terms.every(term => searchable.get(card).includes(term)));
    if (!card.hidden) {
      count++;
      if (entry.gameGroup === 'goi-ten') visibleGameGroupCount++;
    }
  }
  if (gameGroupHeading) gameGroupHeading.hidden = visibleGameGroupCount === 0;
  for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab.dataset.kind === kind));
  if (savedButton) savedButton.setAttribute('aria-pressed', String(savedOnly));
  const savedCount = one('#saved-count');
  if (savedCount) savedCount.textContent = saved.size;
  one('#heading').textContent = savedOnly ? 'Hoạt động đã lưu' : kind || 'Tất cả hoạt động';
  one('#count').textContent = count + ' mục';
  one('#empty').hidden = count !== 0;
  one('#empty h3').textContent = savedOnly && !saved.size ? 'Chưa có hoạt động đã lưu' : 'Chưa tìm thấy hoạt động';
  one('#empty p').textContent = savedOnly && !saved.size ? 'Nhấn ngôi sao trên thẻ để dùng lại trong tiết sau.' : 'Thử từ khóa khác hoặc xóa bộ lọc.';
  one('#reset').hidden = !(savedOnly || kind || grade.value || subject.value || query.value);
}

function restore() {
  const params = new URLSearchParams(location.search);
  kind = tabs.some(tab => tab.dataset.kind === params.get('loai')) ? params.get('loai') : '';
  savedOnly = params.get('luu') === '1';
  query.value = params.get('q') || '';
  for (const [control,key] of [[subject,'mon'],[grade,'lop']]) {
    const value = params.get(key) || '';
    control.value = [...control.options].some(option => option.value === value) ? value : '';
  }
  render();
}

function update() {
  const url = new URL(location.href);
  for (const [key,value] of Object.entries({q:query.value,mon:subject.value,lop:grade.value,loai:kind,luu:savedOnly ? '1' : ''})) {
    if (value) url.searchParams.set(key,value);
    else url.searchParams.delete(key);
  }
  history.replaceState(null, '', url);
  render();
}

function clearFilters() {
  query.value = grade.value = subject.value = kind = '';
  savedOnly = false;
  update();
  query.focus();
}

readSaved();
one('#filters').hidden = false;
if (savedButton) savedButton.hidden = false;
one('#filters').addEventListener('submit', event => event.preventDefault());
query.addEventListener('input', update);
for (const control of [grade,subject]) control.addEventListener('change', update);
for (const tab of tabs) tab.addEventListener('click', () => { kind = tab.dataset.kind; update(); });
savedButton?.addEventListener('click', () => {
  savedOnly = !savedOnly;
  query.value = grade.value = subject.value = kind = '';
  update();
  one('#catalog').scrollIntoView();
});
for (const card of cards) {
  card.querySelector('.save').addEventListener('click', () => {
    readSaved();
    const id = card.dataset.id;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch { storageWritable = false; }
    render();
    if (savedOnly && card.hidden) (document.querySelector('.card:not([hidden]) .save') || one('#show-all')).focus();
  });
}
one('#reset').addEventListener('click', clearFilters);
one('#show-all').addEventListener('click', clearFilters);
window.addEventListener('pageshow', () => { readSaved(); restore(); });
window.addEventListener('storage', event => { if (!event.key || event.key === storageKey) { readSaved(); render(); } });
restore();
