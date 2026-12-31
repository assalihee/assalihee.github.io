(function () {
  var dots = Array.prototype.slice.call(document.querySelectorAll('.dot')), pos = 0;
  function show(p) {
    pos = (p + dots.length) % dots.length;
    var d = ITEMS[+dots[pos].dataset.i];
    ['y', 'thread', 'kind', 'title', 'venue'].forEach(function (k) { document.getElementById('d-' + k).textContent = d[k]; });
    dots.forEach(function (el, i) { el.classList.toggle('on', i === pos); el.setAttribute('aria-pressed', i === pos); });
  }
  dots.forEach(function (el, i) { el.addEventListener('click', function () { show(i); }); if (+el.dataset.i === START) pos = i; });
  document.getElementById('prev').addEventListener('click', function () { show(pos - 1); });
  document.getElementById('next').addEventListener('click', function () { show(pos + 1); });
  show(pos);
})();
