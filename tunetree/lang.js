// 日本語／English の切り替え（選んだ言語は、このブラウザーにだけ覚える）
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('tt-lang'); } catch (e) {}
  var want = saved || ((navigator.language || 'ja').indexOf('ja') === 0 ? 'ja' : 'en');
  function apply(l) {
    root.classList.toggle('en', l === 'en');
    root.lang = l;
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.l === l ? 'true' : 'false');
    });
    try { localStorage.setItem('tt-lang', l); } catch (e) {}
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { apply(b.dataset.l); });
    });
    apply(want);
  });
})();
