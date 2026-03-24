const html = document.documentElement;
const btn = document.getElementById('themeToggle');
btn.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  btn.textContent = isDark ? '🌙' : '☀️';
});

const ham = document.getElementById('hamburger');
const nav = document.getElementById('main-nav');
ham.addEventListener('click', () => {
  nav.classList.toggle('nav-mobile-open');
});

document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => nav.classList.remove('nav-mobile-open'));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, entry.target.dataset.delay || 0);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-group').forEach((el, i) => {
  el.dataset.delay = i * 80;
  observer.observe(el);
});

document.querySelectorAll('.project-card').forEach((el, i) => {
  el.dataset.delay = i * 80;
  observer.observe(el);
});

document.querySelectorAll('.timeline-item').forEach((el, i) => {
  el.dataset.delay = i * 100;
  observer.observe(el);
});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--accent)' : '';
  });
});