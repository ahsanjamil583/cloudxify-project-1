'use strict';

const root = document.documentElement;
const siteHeader = document.querySelector('.site-header');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem('portfolio-theme', theme);
  const isLight = theme === 'light';
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  themeIcon.textContent = isLight ? '☾' : '☼';
  document.querySelector('meta[name="theme-color"]').setAttribute('content', isLight ? '#f5f7ff' : '#07111f');
}

const savedTheme = localStorage.getItem('portfolio-theme');
const systemTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
setTheme(savedTheme || systemTheme);

themeToggle.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
});

function closeMenu() {
  navLinks.classList.remove('active');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', 'Open navigation menu');
}

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

document.addEventListener('click', (event) => {
  if (!navLinks.contains(event.target) && !hamburger.contains(event.target)) closeMenu();
});

window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

const phrases = [
  'a Full-Stack Developer',
  'a Flutter Developer',
  'an AI Agent Builder',
  'a Problem Solver'
];
const typedElement = document.getElementById('typedText');
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeLoop() {
  const currentPhrase = phrases[phraseIndex];
  typedElement.textContent = currentPhrase.slice(0, characterIndex);

  if (prefersReducedMotion) {
    typedElement.textContent = phrases[0];
    return;
  }

  if (!deleting && characterIndex < currentPhrase.length) {
    characterIndex += 1;
    setTimeout(typeLoop, 64);
    return;
  }

  if (!deleting && characterIndex === currentPhrase.length) {
    deleting = true;
    setTimeout(typeLoop, 1250);
    return;
  }

  if (deleting && characterIndex > 0) {
    characterIndex -= 1;
    setTimeout(typeLoop, 34);
    return;
  }

  deleting = false;
  phraseIndex = (phraseIndex + 1) % phrases.length;
  setTimeout(typeLoop, 260);
}

typeLoop();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const skillObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const fill = entry.target.querySelector('.fill');
    fill.style.width = `${entry.target.dataset.percent}%`;
    observer.unobserve(entry.target);
  });
}, { threshold: 0.45 });

document.querySelectorAll('.skill').forEach((skill) => skillObserver.observe(skill));

const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const selectedFilter = button.dataset.filter;

    projectCards.forEach((card) => {
      const tags = card.dataset.tags.split(' ');
      const shouldShow = selectedFilter === 'all' || tags.includes(selectedFilter);
      card.classList.toggle('is-hidden', !shouldShow);
    });
  });
});

const sections = [...document.querySelectorAll('main section[id]')];
const navigationAnchors = [...document.querySelectorAll('.nav-links a')];

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navigationAnchors.forEach((anchor) => {
      anchor.classList.toggle('active', anchor.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-38% 0px -55% 0px', threshold: 0 });

sections.forEach((section) => navObserver.observe(section));

const projectData = {
  iptv: {
    title: 'IPTV Streaming Application',
    description: 'A paid cross-platform streaming product designed for live channels, movies and series. The implementation focused on playback reliability, subscription enforcement and a smooth mobile viewing experience.',
    details: [
      ['Role', 'Flutter Developer'],
      ['Organization', 'MuFaw'],
      ['Core stack', 'Flutter, HLS, M3U, APIs'],
      ['Highlights', 'EPG, secure auth, subscriptions']
    ]
  },
  analytics: {
    title: 'Unified Social Media Analytics Dashboard',
    description: 'An enterprise dashboard that centralizes multi-platform performance metrics. The work included reusable React components, OAuth-connected data views, filters and export-oriented analytics widgets.',
    details: [
      ['Role', 'Frontend Developer'],
      ['Organization', 'Rezins'],
      ['Core stack', 'React, FastAPI, OAuth'],
      ['Impact', '30% lower data-fetch latency']
    ]
  },
  nexus: {
    title: 'Entrepreneur–Investor Collaboration Hub',
    description: 'A complete real-time platform supporting profiles, idea pitches, collaboration requests, deal management, chat and peer-to-peer video meetings between two distinct user roles.',
    details: [
      ['Type', 'Personal full-stack project'],
      ['Core stack', 'MERN, JWT, MongoDB'],
      ['Realtime', 'Socket.IO and WebRTC'],
      ['Architecture', 'Role-based dashboards and APIs']
    ]
  },
  bizxus: {
    title: 'AI Business Commerce Assistant',
    description: 'A multi-tenant platform concept for helping businesses manage products and customer conversations while an AI assistant retrieves business knowledge and supports ordering workflows.',
    details: [
      ['Type', 'AI-enabled SaaS project'],
      ['Core stack', 'React, FastAPI, MongoDB'],
      ['AI layer', 'RAG and agent tools'],
      ['Channel', 'WhatsApp automation']
    ]
  }
};

const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalGrid = document.getElementById('modalGrid');

function closeProjectModal() {
  projectModal.close();
  document.body.classList.remove('modal-open');
}

document.querySelectorAll('.project-detail').forEach((button) => {
  button.addEventListener('click', () => {
    const project = projectData[button.dataset.project];
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalGrid.replaceChildren(...project.details.map(([label, value]) => {
      const block = document.createElement('div');
      const heading = document.createElement('strong');
      const content = document.createElement('span');
      heading.textContent = label;
      content.textContent = value;
      block.append(heading, content);
      return block;
    }));
    projectModal.showModal();
    document.body.classList.add('modal-open');
  });
});

modalClose.addEventListener('click', closeProjectModal);
projectModal.addEventListener('click', (event) => {
  const bounds = projectModal.getBoundingClientRect();
  const clickedOutside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (clickedOutside) closeProjectModal();
});
projectModal.addEventListener('cancel', () => document.body.classList.remove('modal-open'));

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const fields = {
  name: {
    input: document.getElementById('name'),
    error: document.getElementById('nameError'),
    validate: (value) => value.length >= 2 ? '' : 'Please enter at least 2 characters.'
  },
  email: {
    input: document.getElementById('email'),
    error: document.getElementById('emailError'),
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Please enter a valid email address.'
  },
  message: {
    input: document.getElementById('message'),
    error: document.getElementById('messageError'),
    validate: (value) => value.length >= 10 ? '' : 'Please write at least 10 characters.'
  }
};

function validateField(field) {
  const value = field.input.value.trim();
  const message = field.validate(value);
  field.error.textContent = message;
  field.input.classList.toggle('invalid', Boolean(message));
  field.input.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}

Object.values(fields).forEach((field) => {
  field.input.addEventListener('blur', () => validateField(field));
  field.input.addEventListener('input', () => {
    if (field.input.classList.contains('invalid')) validateField(field);
  });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = '';
  const isValid = Object.values(fields).every(validateField);

  if (!isValid) {
    formStatus.style.color = 'var(--danger)';
    formStatus.textContent = 'Please correct the highlighted fields.';
    const firstInvalid = Object.values(fields).find((field) => field.input.classList.contains('invalid'));
    firstInvalid?.input.focus();
    return;
  }

  formStatus.style.color = 'var(--success)';
  formStatus.textContent = 'Thanks! Your message has been validated and noted.';
  contactForm.reset();
});

const easterEggTrigger = document.getElementById('easterEggTrigger');
const easterEggToast = document.getElementById('easterEggToast');
let easterEggClicks = 0;
let toastTimer;

function triggerEasterEgg() {
  easterEggClicks += 1;
  if (easterEggClicks < 5) return;
  easterEggClicks = 0;
  easterEggToast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => easterEggToast.classList.remove('show'), 3200);
}

easterEggTrigger.addEventListener('click', triggerEasterEgg);
easterEggTrigger.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    triggerEasterEgg();
  }
});

document.getElementById('currentYear').textContent = new Date().getFullYear();
