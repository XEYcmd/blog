import type { Lang } from './data';
import { MOURNING } from './data';

/**
 * 全站悼念弹窗。
 *
 * 只在 MOURNING 为 true 时输出；同一标签页会话内关闭一次后不再弹出。
 * 内容与样式都集中在 mourning.ts / global.css，悼念结束后关闭 MOURNING 即可。
 */
export function mourningModal(lang: Lang): string {
  if (!MOURNING) return '';

  const isEn = lang === 'en';
  const title = isEn ? 'In Memory of Jun Maeda' : '悼念 麻枝准';
  const closeLabel = isEn ? 'Close' : '关闭';
  const okLabel = isEn ? 'Close' : '知道了';
  const body = isEn
    ? `<p>This site is temporarily in grayscale to mourn the passing of Jun Maeda.</p>
      <p><em>Kanon</em>, <em>Air</em>, <em>Clannad</em>, <em>Little Busters!</em>, <em>Charlotte</em>… Through his stories and music, he walked with so many of us through youth and farewell.</p>
      <p>Good night, Jun Maeda, the Demon King — this time, there is no Light Orb.</p>`
    : `<p>本站暂时转为黑白，悼念麻枝准老师。</p>
      <p>《Kanon》《Air》《Clannad》《Little Busters!》《Charlotte》……他用故事与音乐，陪许多人走过青春和告别。</p>
      <p>晚安，大魔王麻枝准，这一次没有光玉。</p>`;

  return `<style>
html.is-mourning { filter: grayscale(1); }
body.has-mourning-modal { overflow: hidden; }
.mourning-modal { position: fixed; inset: 0; z-index: 300; display: grid; place-items: center; padding: 1.2rem; }
.mourning-modal[hidden] { display: none; }
.mourning-modal__backdrop { position: absolute; inset: 0; background: rgba(6, 5, 12, 0.76); backdrop-filter: blur(6px); }
.mourning-modal__panel { position: relative; width: min(28rem, 100%); padding: 1.7rem 1.6rem 1.4rem; border-radius: 18px; border: 1px solid var(--glass-border); background: linear-gradient(160deg, rgba(38, 32, 58, 0.98), rgba(18, 15, 30, 0.98)); box-shadow: 0 28px 90px rgba(0, 0, 0, 0.55); text-align: left; animation: mourning-pop 0.38s var(--ease-out) both; }
.mourning-modal__kicker { margin: 0 0 0.5rem; font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.22em; color: var(--c-text-dim); }
.mourning-modal__title { margin: 0 0 0.75rem; font-family: var(--font-display); font-size: 1.35rem; line-height: 1.3; }
.mourning-modal__body { margin: 0 0 1.2rem; color: var(--c-text-dim); font-size: 0.9rem; line-height: 1.75; }
.mourning-modal__body p { margin: 0 0 0.65rem; }
.mourning-modal__body p:last-child { margin-bottom: 0; }
.mourning-modal__ok { display: inline-flex; align-items: center; justify-content: center; min-width: 6rem; padding: 0.55rem 1.1rem; border-radius: 999px; border: 1px solid var(--glass-border); background: rgba(255, 255, 255, 0.1); color: var(--c-text); font: inherit; cursor: pointer; }
.mourning-modal__ok:hover { background: rgba(255, 255, 255, 0.18); }
.mourning-modal__close { position: absolute; top: 0.55rem; right: 0.65rem; width: 2rem; height: 2rem; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--c-text-dim); font-size: 1.3rem; line-height: 1; cursor: pointer; }
.mourning-modal__close:hover { background: rgba(255, 255, 255, 0.1); color: var(--c-text); }
@keyframes mourning-pop { from { opacity: 0; transform: translateY(10px) scale(0.98); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .mourning-modal__panel { animation: none; } }
</style>
<div class="mourning-modal" id="mourning-modal" hidden>
  <div class="mourning-modal__backdrop" data-mourning-close></div>
  <div class="mourning-modal__panel" role="dialog" aria-modal="true" aria-labelledby="mourning-title" aria-describedby="mourning-desc">
    <button class="mourning-modal__close" type="button" data-mourning-close aria-label="${closeLabel}">×</button>
    <p class="mourning-modal__kicker">IN MEMORIAM</p>
    <h2 class="mourning-modal__title" id="mourning-title">${title}</h2>
    <div class="mourning-modal__body" id="mourning-desc">
      ${body}
    </div>
    <button class="mourning-modal__ok" type="button" data-mourning-close>${okLabel}</button>
  </div>
</div>
<script>
(function () {
  var modal = document.getElementById('mourning-modal');
  if (!modal) return;

  var KEY = 'xey_mourning_seen';
  try {
    if (sessionStorage.getItem(KEY) === '1') return;
  } catch (e) {}

  var lastFocus = document.activeElement;
  var ok = modal.querySelector('.mourning-modal__ok');

  function open() {
    modal.hidden = false;
    document.body.classList.add('has-mourning-modal');
    if (ok) ok.focus();
  }

  function close() {
    modal.hidden = true;
    document.body.classList.remove('has-mourning-modal');
    try {
      sessionStorage.setItem(KEY, '1');
    } catch (e) {}
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  modal.addEventListener('click', function (event) {
    if (event.target.closest('[data-mourning-close]')) close();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !modal.hidden) close();
  });

  // 焦点留在弹窗内
  modal.addEventListener('keydown', function (event) {
    if (event.key !== 'Tab' || modal.hidden) return;
    var focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  requestAnimationFrame(open);
})();
</script>`;
}
