/* The SELYVO tour (4 Dec 2026): a screen opens full size; the language menu closes on Esc or a click elsewhere. */
(function () {
  'use strict';
  var box = document.getElementById('t-box');
  var last = null;
  function open(btn) {
    if (!box) return;
    var img = box.querySelector('img'), cap = box.querySelector('p');
    img.src = btn.getAttribute('data-full');
    img.alt = btn.getAttribute('data-cap') || '';
    if (cap) cap.textContent = btn.getAttribute('data-cap') || '';
    last = btn; box.hidden = false; document.body.classList.add('t-noscroll');
    box.scrollTop = 0;
    var c = box.querySelector('button'); if (c) c.focus();
  }
  function shut() {
    if (!box || box.hidden) return;
    box.hidden = true; document.body.classList.remove('t-noscroll');
    var img = box.querySelector('img'); if (img) img.removeAttribute('src');
    if (last) { try { last.focus(); } catch (e) {} }
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    var btn = t && t.closest ? t.closest('.t-shot') : null;
    if (btn) { e.preventDefault(); open(btn); return; }
    if (box && !box.hidden && (t === box || (t.closest && t.closest('.t-box button')))) { shut(); return; }
    var d = document.querySelector('.t-lang[open]');
    if (d && !(t.closest && t.closest('.t-lang'))) d.removeAttribute('open');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (box && !box.hidden) { shut(); return; }
    var d = document.querySelector('.t-lang[open]');
    if (d) { d.removeAttribute('open'); var s = d.querySelector('summary'); if (s) s.focus(); }
  });
  // the current chapter in view in the chapters' strip on small screens
  try {
    var cur = document.querySelector('.t-side a[aria-current]');
    var ol = cur && cur.closest('ol');
    if (ol && ol.scrollWidth > ol.clientWidth) ol.scrollLeft = Math.max(0, cur.offsetLeft - 16);
  } catch (e) {}
})();
