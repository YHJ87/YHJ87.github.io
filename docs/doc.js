/* Kobo 설계서 공용 스크립트: 한/일 전환 (포트폴리오와 같은 저장 키 kobo_pf_lang) */
(function () {
  'use strict';
  var KEY = 'kobo_pf_lang';
  var root = document.documentElement;

  function pick() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'ko' || q === 'ja') return q;
      var s = localStorage.getItem(KEY);
      if (s === 'ko' || s === 'ja') return s;
    } catch (e) {}
    return (navigator.language || '').toLowerCase().indexOf('ja') === 0 ? 'ja' : 'ko';
  }

  function apply(lang) {
    root.lang = lang;
    var t = root.getAttribute('data-title-' + lang);
    if (t) document.title = t;
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    // 문서 사이를 오갈 때도 언어가 유지되도록 링크에 ?lang 을 붙여요
    document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
      var base = a.getAttribute('href').replace(/([?&])lang=(ko|ja)&?/, '$1').replace(/[?&]$/, '');
      var hash = '';
      var i = base.indexOf('#');
      if (i >= 0) { hash = base.slice(i); base = base.slice(0, i); }
      a.setAttribute('href', base + (base.indexOf('?') >= 0 ? '&' : '?') + 'lang=' + lang + hash);
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  apply(pick());   // <head> 에서 실행해 첫 화면부터 맞는 언어로

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.lang);
    var cur = document.querySelector('.tabs a[aria-current="page"]');
    if (cur) { var t = cur.parentNode; t.scrollLeft = cur.offsetLeft - (t.clientWidth - cur.offsetWidth) / 2; }
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { apply(b.dataset.lang); });
    });
  });
})();
