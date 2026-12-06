import { esc } from './esc';
import { u } from './base';
import { localize, text } from './data';
import type { Lang } from './data';
import { pageShell } from './html';
import { animeList, animeTags, animeTagEn, baikeUrl } from '../data/anime';
import { animeNameEn } from '../data/anime-en';

/** 每行显示的标签数上限（避免卡片过高） */
const MAX_TAGS = 3;

/** 标签展示名：筛选用的 data-tag 始终保持中文 key */
const tagLabel = (tag: string, lang: Lang): string => (lang === 'en' ? (animeTagEn[tag] ?? tag) : tag);

/** 番剧展示名：英文页用英文名，缺译名时回退中文原名 */
const nameLabel = (item: (typeof animeList)[number], lang: Lang): string =>
  lang === 'en' ? (animeNameEn[item.name] ?? item.name) : item.name;

/** AniList 上只有漫画条目、没有动画条目的作品 */
const ANILIST_MANGA_ONLY = new Set(['炎拳']);

/** 外部资料页：中文站用百度百科，英文站用 AniList 搜索 */
const refUrl = (item: (typeof animeList)[number], lang: Lang): string =>
  lang === 'en'
    ? `https://anilist.co/search/${ANILIST_MANGA_ONLY.has(item.name) ? 'manga' : 'anime'}?search=${encodeURIComponent(nameLabel(item, lang))}`
    : baikeUrl(item);

function renderItem(item: (typeof animeList)[number], index: number, lang: Lang): string {
  const t = text[lang];
  const tags = item.tags.slice(0, MAX_TAGS);
  const extra = item.tags.length > MAX_TAGS ? `<span class="anime__tag anime__tag--more">+${item.tags.length - MAX_TAGS}</span>` : '';
  const displayName = nameLabel(item, lang);
  // 搜索同时匹配中英文名，英文页输入中文也能搜到
  const searchName = `${item.name} ${displayName}`.toLowerCase();
  const nameAttrs =
    lang === 'en' && displayName !== item.name
      ? ` title="${esc(item.name)}" aria-label="${esc(displayName)} (${esc(item.name)})"`
      : '';

  return `<li class="anime__item" data-tags="${esc(item.tags.join(' '))}" data-name="${esc(searchName)}">
    <span class="anime__index" aria-hidden="true">${String(index + 1).padStart(3, '0')}</span>
    <div class="anime__main">
      <span class="anime__name"${nameAttrs}>${esc(displayName)}</span>
      <span class="anime__tags">${tags.map((tag) => `<span class="anime__tag">${esc(tagLabel(tag, lang))}</span>`).join('')}${extra}</span>
    </div>
    <span class="anime__links">
      <a class="anime__link anime__link--baike" href="${esc(refUrl(item, lang))}" target="_blank" rel="noopener noreferrer" title="${esc(t.animeBaikeTitle)}" aria-label="${esc(displayName)} · ${esc(t.animeBaikeTitle)}">${esc(t.animeBaike)}</a>
    </span>
  </li>`;
}

export function animePage(opts: { lang: Lang; path: string }): string {
  const { lang, path } = opts;
  const t = text[lang];
  const tags = animeTags();

  const items = animeList.map((item, i) => renderItem(item, i, lang)).join('\n');

  const content = `<section class="container anime${lang === 'en' ? ' anime--en' : ''}">
    <header class="anime__head">
      <h1>${esc(t.animeTitle)}</h1>
      <p>${esc(t.animeSubtitle)}</p>
      <p class="meta">${esc(t.animeCount(animeList.length))}</p>
    </header>

    <div class="anime__toolbar">
      <label class="anime__search">
        <span class="sr-only">${esc(t.animeSearchLabel)}</span>
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        <input type="search" id="anime-search" placeholder="${esc(t.animeSearchPlaceholder)}" autocomplete="off" spellcheck="false">
      </label>
      <p class="anime__hint" id="anime-hint">${esc(t.animeHint)}</p>
    </div>

    <div class="anime__filters" role="group" aria-label="${esc(t.animeFilterLabel)}">
      <button class="anime__chip is-active" type="button" data-tag="">${esc(t.animeAll)}</button>
      ${tags.map((tag) => `<button class="anime__chip" type="button" data-tag="${esc(tag)}">${esc(tagLabel(tag, lang))}</button>`).join('')}
    </div>

    <ul class="anime__list" id="anime-list">
      ${items}
    </ul>

    <p class="anime__empty" id="anime-empty" hidden>${esc(t.animeEmpty)}</p>

    <p class="anime__note">
      ${esc(t.animeNote)}
      <a href="${lang === 'en' ? 'https://anilist.co/' : 'https://baike.baidu.com/'}" target="_blank" rel="noopener noreferrer">${esc(t.animeBaikeTitle)}</a>${t.animeNameNote ? ` · ${esc(t.animeNameNote)}` : ''}
    </p>
  </section>`;

  return pageShell({
    lang,
    path,
    title: t.animeTitle,
    description: t.animeSubtitle,
    content,
  });
}

/** 筛选脚本：搜索 + 标签过滤，纯前端，不依赖框架 */
export function animeScript(lang: Lang): string {
  const showing = lang === 'zh' ? '显示 ' : 'Showing ';
  return `<script>
(function () {
  var list = document.getElementById('anime-list');
  if (!list) return;
  var items = Array.prototype.slice.call(list.querySelectorAll('.anime__item'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.anime__chip'));
  var input = document.getElementById('anime-search');
  var empty = document.getElementById('anime-empty');
  var hint = document.getElementById('anime-hint');
  var activeTag = '';
  var keyword = '';

  function apply() {
    var shown = 0;
    items.forEach(function (el) {
      var name = el.getAttribute('data-name') || '';
      var tags = el.getAttribute('data-tags') || '';
      var okTag = !activeTag || (' ' + tags + ' ').indexOf(' ' + activeTag + ' ') !== -1;
      var okKey = !keyword || name.indexOf(keyword) !== -1;
      var show = okTag && okKey;
      el.hidden = !show;
      if (show) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
    if (hint) hint.textContent = ${JSON.stringify(showing)} + shown + ' / ' + items.length;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');
      activeTag = chip.getAttribute('data-tag') || '';
      apply();
    });
  });

  if (input) {
    input.addEventListener('input', function () {
      keyword = input.value.trim().toLowerCase();
      apply();
    });
    // 按 / 快速聚焦搜索框
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== input) {
        e.preventDefault();
        input.focus();
      }
    });
  }

  apply();
})();
</script>`;
}
