// Просмотр работ: клик, стрелки, свайп, Esc. Без JavaScript картинка просто открывается по ссылке.
(() => {
  const viewer = document.querySelector('.viewer');
  const thumbs = [...document.querySelectorAll('.thumb')];
  if (!viewer || !viewer.showModal) return;
  const img = viewer.querySelector('.viewer-img');
  let current = 0;

  const show = (i) => {
    current = (i + thumbs.length) % thumbs.length;
    img.src = thumbs[current].href;
    img.alt = thumbs[current].querySelector('img').alt;
    new Image().src = thumbs[(current + 1) % thumbs.length].href;
  };

  thumbs.forEach((thumb, i) => thumb.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    show(i);
    viewer.showModal();
    document.documentElement.style.overflow = 'hidden';
  }));

  viewer.querySelector('.viewer-prev').addEventListener('click', () => show(current - 1));
  viewer.querySelector('.viewer-next').addEventListener('click', () => show(current + 1));
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  let startX = null;
  viewer.addEventListener('touchstart', (e) => { startX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  viewer.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();

// Форма: сайт статический, поэтому открываем готовое письмо в почтовой программе.
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { name, email, text } = Object.fromEntries(new FormData(form));
    const body = `${text}\r\n\r\n${name}\r\n${email}`;
    form.querySelector('.form-note').hidden = false;
    location.href = 'mailto:nata@tata-art.ru?subject=' + encodeURIComponent('Сообщение с сайта tata-art.ru') + '&body=' + encodeURIComponent(body);
  });
})();
