'use strict';
(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  let theme = 'dark';
  try { theme = localStorage.getItem('cp-softwarehouse-theme') || 'dark'; } catch {}
  const applyTheme = (value) => {
    root.dataset.theme = value === 'light' ? 'light' : 'dark';
    themeToggle?.setAttribute('aria-label', root.dataset.theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro');
    try { localStorage.setItem('cp-softwarehouse-theme', root.dataset.theme); } catch {}
  };
  applyTheme(theme);
  themeToggle?.addEventListener('click', () => applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light'));

  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const closeMenu = () => {
    nav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menu');
  };
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    nav?.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });
  nav?.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  window.matchMedia('(min-width:901px)').addEventListener('change', (event) => { if (event.matches) closeMenu(); });
  document.querySelectorAll('[data-year]').forEach((element) => { element.textContent = String(new Date().getFullYear()); });

  const interest = document.querySelector('#contact-interest');
  const message = document.querySelector('#contact-message');
  document.querySelectorAll('[data-interest]').forEach((link) => {
    link.addEventListener('click', () => { if (interest) interest.value = link.dataset.interest; });
  });
  const params = new URLSearchParams(window.location.search);
  const requestedInterest = params.get('interesse');
  if (interest && [...interest.options].some((option) => option.value === requestedInterest)) interest.value = requestedInterest;
  if (message && params.get('projeto')) message.value = `Gostaria de conversar sobre o projeto ${params.get('projeto').slice(0, 120)}.`;

  const form = document.querySelector('#contact-form');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const nameInput = document.querySelector('#contact-name');
    const name = nameInput.value.trim();
    const details = message.value.trim();
    nameInput.setCustomValidity(name ? '' : 'Informe seu nome.');
    message.setCustomValidity(details ? '' : 'Conte brevemente o que você precisa.');
    if (!form.reportValidity()) return;
    const company = document.querySelector('#contact-company').value.trim();
    const deadline = document.querySelector('#contact-deadline').value;
    const budget = document.querySelector('#contact-budget').value;
    const text = [
      'Olá, Carolina! Conheci a Software House e gostaria de conversar sobre um projeto.',
      `Nome: ${name}`,
      company ? `Empresa: ${company}` : '',
      `Interesse: ${interest.selectedOptions[0].textContent}`,
      `Quando pretendo começar: ${deadline}`,
      `Investimento: ${budget}`,
      `O que preciso: ${details}`
    ].filter(Boolean).join('\n\n');
    const url = 'https://wa.me/5528999863947?text=' + encodeURIComponent(text);
    window.location.assign(url);
  });
  document.querySelectorAll('#contact-name, #contact-message').forEach((input) => {
    input.addEventListener('input', () => input.setCustomValidity(''));
  });

  if (nav && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        nav.querySelectorAll('a').forEach((link) => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
    document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section));
  }
})();
