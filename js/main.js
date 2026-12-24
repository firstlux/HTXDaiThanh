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

// Hiệu ứng khi cuộn: chạy một lần khi mục hiện ra; tắt nếu máy chọn giảm chuyển động
function onSeen(el, before, after, threshold) {
  before(el);
  const watcher = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { after(el); watcher.disconnect(); }
  }, { threshold });
  watcher.observe(el);
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const wait = (el) => el.classList.add('wait');
  const go = (el) => el.classList.remove('wait');

  // Hành trình: container xếp chồng dần
  const yard = document.querySelector('.yard');
  [...yard.children].forEach((col, c) => {
    [...col.querySelectorAll('.box')].reverse().forEach((box, r) => box.style.setProperty('--i', c * 2 + r * 2));
  });
  onSeen(yard, wait, go, 0.15);

  // Bản đồ: các tuyến vẽ ra từ Cát Lái
  onSeen(document.querySelector('.map'), wait, go, 0.35);

  // Tín, Tâm, Trí: container đung đưa rồi đứng yên
  onSeen(document.querySelector('.crane'), () => {}, (el) => el.classList.add('sway'), 0.3);

  // Quy trình: xe chạy dọc đường theo thao tác cuộn
  const street = document.querySelector('.street');
  let queued = false;
  const drive = () => {
    queued = false;
    const top = street.getBoundingClientRect().top;
    const p = Math.min(1, Math.max(0, (innerHeight * 0.95 - top) / (innerHeight * 0.95)));
    street.style.setProperty('--go', p.toFixed(4));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(drive); } }, { passive: true });
  drive();
}
