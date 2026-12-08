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
      <p><em>Clannad</em>, <em>Angel Beats!</em>, <em>Charlotte</em>… Through his stories and music, he walked with so many of us through youth and farewell.</p>
      <p>Thank you for everything you left behind.</p>`
    : `<p>本站暂时转为黑白，悼念麻枝准老师。</p>
      <p>《Clannad》《Angel Beats!》《Charlotte》……他用故事与音乐，陪许多人走过青春和告别。</p>
      <p>谢谢你留下的一切。</p>`;

  return `<div class="mourning-modal" id="mourning-modal" hidden>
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
