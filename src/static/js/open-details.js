(function () {
  function openFor(id) {
    if (!id) return;
    var el = document.getElementById(decodeURIComponent(id));
    if (!el) return;
    var d = el.closest('details');
    if (!d) return;
    d.open = true;
    el.scrollIntoView();
  }
  function fromHash() { openFor(location.hash.slice(1)); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a) openFor(a.getAttribute('href').slice(1));
  });
  window.addEventListener('hashchange', fromHash);
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details').forEach(function (d) { d.open = true; });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fromHash);
  else fromHash();
})();
