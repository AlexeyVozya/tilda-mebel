// Общие скрипты прототипа: мобильное меню, анимации появления, тосты
(function () {
  const header = document.querySelector('header.site');
  const burger = document.querySelector('.burger');
  if (burger && header) {
    burger.addEventListener('click', () => header.classList.toggle('open'));
    document.querySelectorAll('nav.main a').forEach(a => a.addEventListener('click', () => header.classList.remove('open')));
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  window.showToast = function (msg) {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._tm);
    t._tm = setTimeout(() => t.classList.remove('show'), 2800);
  };

  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
