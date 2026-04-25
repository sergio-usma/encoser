/* ====================================================================
   ENCOSER MARITIME SOLUTIONS · Interactions
   ==================================================================== */

(() => {
  'use strict';

  /* ---------- Preloader ---------- */
  window.addEventListener('load', () => {
    const pre = document.getElementById('preloader');
    if (pre) setTimeout(() => pre.classList.add('is-hidden'), 500);
  });

  /* ---------- Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Nav scroll state ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 24) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById('burger');
  const links = document.querySelector('.nav__links');
  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        links.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      })
    );
  }

  /* ---------- Hero particles ---------- */
  const particlesEl = document.getElementById('particles');
  if (particlesEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const COUNT = window.innerWidth < 768 ? 18 : 36;
    for (let i = 0; i < COUNT; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      const size = Math.random() * 2 + 1;
      p.style.left = Math.random() * 100 + '%';
      p.style.bottom = '-' + Math.random() * 20 + '%';
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.opacity = (Math.random() * 0.6 + 0.2).toFixed(2);
      p.style.animationDuration = (Math.random() * 18 + 14) + 's';
      p.style.animationDelay = (Math.random() * 12) + 's';
      p.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
      particlesEl.appendChild(p);
    }
  }

  /* ---------- Reveal on scroll ---------- */
  const targets = document.querySelectorAll(
    '.section__head, .service, .credential, .about__copy, .about__visual, .partners__feature, .contact__form, .contact__info'
  );
  targets.forEach(t => t.classList.add('reveal'));

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
  );
  targets.forEach(t => io.observe(t));

  /* ---------- Smooth-scroll for hash links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const y = target.getBoundingClientRect().top + window.scrollY - 60;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- Language toggle (visual stub: ES <-> EN) ---------- */
  const I18N = {
    es: {
      navAbout: 'Nosotros', navServices: 'Servicios', navPartners: 'Aliados',
      navCredentials: 'Credenciales', navContact: 'Contacto', talk: 'Hablemos'
    },
    en: {
      navAbout: 'About', navServices: 'Services', navPartners: 'Partners',
      navCredentials: 'Credentials', navContact: 'Contact', talk: "Let's talk"
    }
  };
  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      langBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      const dict = I18N[lang];
      const navLinks = document.querySelectorAll('.nav__links a');
      if (navLinks.length >= 5) {
        navLinks[0].textContent = dict.navAbout;
        navLinks[1].textContent = dict.navServices;
        navLinks[2].textContent = dict.navPartners;
        navLinks[3].textContent = dict.navCredentials;
        navLinks[4].textContent = dict.navContact;
      }
      const talkBtn = document.querySelector('.btn--ghost-light');
      if (talkBtn) {
        const svg = talkBtn.querySelector('svg');
        talkBtn.textContent = dict.talk + ' ';
        if (svg) talkBtn.appendChild(svg);
      }
      document.documentElement.lang = lang;
    });
  });

  /* ---------- Contact form ---------- */
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const service = (data.get('service') || '').toString().trim();
      const message = (data.get('message') || '').toString().trim();

      if (!name || !email || !message) {
        note.style.color = '#ff8b8b';
        note.textContent = 'Por favor completa nombre, correo y mensaje.';
        return;
      }

      // Compose mailto fallback (works on GitHub Pages without backend)
      const subject = encodeURIComponent(`Solicitud de contacto — ${service || 'General'}`);
      const body = encodeURIComponent(
        `Nombre: ${name}\nCorreo: ${email}\nTeléfono: ${phone}\nServicio: ${service}\n\nMensaje:\n${message}`
      );
      window.location.href = `mailto:contacto@encosermaritime.com?subject=${subject}&body=${body}`;

      note.style.color = '';
      note.textContent = 'Abriendo tu cliente de correo... Si no se abre, escríbenos a contacto@encosermaritime.com';
      form.reset();
    });
  }

  /* ---------- Subtle parallax on hero beams (mouse) ---------- */
  const beams = document.querySelectorAll('.hero__beam');
  if (beams.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let raf = null;
    document.addEventListener('mousemove', e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 30;
        const y = (e.clientY / window.innerHeight - 0.5) * 30;
        beams.forEach((b, i) => {
          const factor = (i + 1) * 0.4;
          b.style.transform = `translate(${x * factor}px, ${y * factor}px) rotate(${i % 2 ? -4 : 8}deg)`;
        });
        raf = null;
      });
    });
  }
})();
