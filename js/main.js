'use strict';

/* ===== Configurações editáveis ===== */
const STUDIO = {
  whatsapp: '5511954793997',
  defaultMessage: 'Olá! Gostaria de agendar um horário no Milla Studio.',
  // Coloque suas fotos na pasta images/ com estes nomes (ou edite a lista)
  gallery: ['foto2.jpeg','foto3.jpeg','foto4.jpeg','foto5.jpeg','foto6.jpeg','foto7.jpeg']};
const whatsappUrl = (msg = STUDIO.defaultMessage) =>
  `https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ===== Botões de WhatsApp ===== */
function setupWhatsApp() {
  document.querySelectorAll('[data-whatsapp]').forEach(el => {
    el.href = whatsappUrl();
    el.target = '_blank';
    el.rel = 'noopener';
  });
}

/* ===== Menu mobile ===== */
function setupMenu() {
  const btn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  const toggle = open => {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  btn.addEventListener('click', () => toggle(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));
  document.addEventListener('keydown', e => e.key === 'Escape' && toggle(false));
}

/* ===== Animações de entrada ===== */
function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) return items.forEach(i => i.classList.add('visible'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  items.forEach(i => io.observe(i));
}

/* ===== Galeria com modal ===== */
function setupGallery() {
  const grid = document.getElementById('gallery');
  const modal = document.getElementById('modal');
  const body = document.getElementById('modal-body');
  let current = 0;

  const items = STUDIO.gallery.map((file, i) => {
    const btn = document.createElement('button');
    btn.className = 'g-item';
    btn.setAttribute('aria-label', `Ampliar foto ${i + 1}`);
    const img = new Image();
    img.alt = `Trabalho de nail design ${i + 1}`;
    img.loading = 'lazy';
    img.src = `images/${file}`;
    img.onerror = () => {
      img.remove();
      btn.dataset.missing = file;
      btn.insertAdjacentHTML('beforeend', `<span class="ph">Adicione images/${file}</span>`);
    };
    btn.append(img);
    btn.addEventListener('click', () => open(i));
    grid.append(btn);
    return { btn, file };
  });

  function render() {
    const { btn, file } = items[current];
    body.innerHTML = btn.dataset.missing
      ? `<p>Adicione a foto <strong>images/${file}</strong> para vê-la aqui.</p>`
      : `<img src="images/${file}" alt="Trabalho de nail design ${current + 1}">`;
  }
  function open(i) { current = i; render(); modal.hidden = false; modal.querySelector('.modal-close').focus(); }
  function close() { modal.hidden = true; items[current].btn.focus(); }
  function step(d) { current = (current + d + items.length) % items.length; render(); }

  modal.querySelector('.modal-close').addEventListener('click', close);
  modal.querySelector('.prev').addEventListener('click', () => step(-1));
  modal.querySelector('.next').addEventListener('click', () => step(1));
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
}

/* ===== Formulário -> WhatsApp ===== */
function setupForm() {
  document.getElementById('booking').addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(e.target);
    const quando = d.get('quando').trim();
    const msg = `Olá! Meu nome é ${d.get('nome').trim()}. Gostaria de agendar: ${d.get('servico')}.` +
      (quando ? ` Preferência: ${quando}.` : '');
    window.open(whatsappUrl(msg), '_blank', 'noopener');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  setupWhatsApp();
  setupMenu();
  setupReveal();
  setupGallery();
  setupForm();
});
