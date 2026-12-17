// 1) وضع الصور المضمّنة في كل عناصر img التي تحمل data-img
document.querySelectorAll('img[data-img]').forEach(function (img) {
  var key = img.getAttribute('data-img');
  if (window.IMAGES && window.IMAGES[key]) {
    img.src = window.IMAGES[key];
  }
});

// 2) السنة الحالية في الفوتر
document.getElementById('year').textContent = new Date().getFullYear();

// 3) نص يُكتب حرفاً حرفاً
(function () {
  var el = document.getElementById('typed');
  var text = 'control_is_an_illusion';
  var i = 0;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.textContent = '> ' + text; return; }
  function tick() {
    el.textContent = '> ' + text.slice(0, i) + (i < text.length ? '█' : '');
    if (i < text.length) { i++; setTimeout(tick, 90); }
  }
  tick();
})();

// 4) خلفية Matrix
(function () {
  var canvas = document.getElementById('matrix');
  var ctx = canvas.getContext('2d');
  var chars = '01ABCDEFXYZ<>/{}$#';
  var size = 16, drops = [];
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var cols = Math.floor(canvas.width / size);
    drops = [];
    for (var c = 0; c < cols; c++) drops[c] = Math.random() * canvas.height / size;
  }
  resize();
  window.addEventListener('resize', resize);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function draw() {
    ctx.fillStyle = 'rgba(11,19,22,0.12)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#2f6f73';
    ctx.font = size + 'px monospace';
    for (var c = 0; c < drops.length; c++) {
      var ch = chars.charAt(Math.floor(Math.random() * chars.length));
      ctx.fillText(ch, c * size, drops[c] * size);
      if (drops[c] * size > canvas.height && Math.random() > 0.975) drops[c] = 0;
      drops[c]++;
    }
  }
  setInterval(draw, 60);
})();

// 5) تكبير الصور (Lightbox)
(function () {
  var box = document.getElementById('lightbox');
  var big = document.getElementById('lightbox-img');
  var closeBtn = document.getElementById('close');
  function open(img) { big.src = img.src; big.alt = img.alt; box.hidden = false; closeBtn.focus(); }
  function close() { box.hidden = true; big.src = ''; }
  document.querySelectorAll('.card').forEach(function (card) {
    var img = card.querySelector('img');
    card.addEventListener('click', function () { open(img); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
    });
  });
  closeBtn.addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
})();
