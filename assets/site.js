// HaDev — dil seçimi (Türkçe / English) ve üst çubuk gölgesi. Çerez, analiz ya da ağ isteği yok.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('hadev-lang'); } catch (e) {}
  var fromUrl = (location.search.match(/[?&]lang=(tr|en)\b/) || [])[1];
  var lang = fromUrl || saved || ((navigator.language || 'tr').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en');

  function apply(l) {
    root.setAttribute('data-lang', l);
    root.lang = l;
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
    var btns = document.querySelectorAll('.lang button');
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-set') === l ? 'true' : 'false');
  }
  apply(lang);

  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    var btns = document.querySelectorAll('.lang button');
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener('click', function () {
      lang = this.getAttribute('data-set');
      try { localStorage.setItem('hadev-lang', lang); } catch (e) {}
      apply(lang);
    });
    var top = document.querySelector('.top');
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
    if (top) {
      var onScroll = function () { top.classList.toggle('scrolled', window.scrollY > 4); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  });
})();
