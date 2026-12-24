// Đóng/mở menu trên điện thoại
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', String(open));
  btn.textContent = open ? 'Đóng' : 'Menu';
}

btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); btn.focus(); }
});

// Container xếp chồng dần khi cuộn đến mục Hành trình
const yard = document.querySelector('.yard');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  [...yard.children].forEach((col, c) => {
    [...col.querySelectorAll('.box')].reverse().forEach((box, r) => box.style.setProperty('--i', c * 2 + r * 2));
  });
  yard.classList.add('wait');
  const watcher = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { yard.classList.remove('wait'); watcher.disconnect(); }
  }, { threshold: 0.15 });
  watcher.observe(yard);
}
