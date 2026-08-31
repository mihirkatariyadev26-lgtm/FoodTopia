// ==============================
//  FOODTOPIA CAFE – script.js
// ==============================

/* ---------- Navbar scroll effect ---------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  // Update active nav link
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

/* ---------- Hamburger toggle ---------- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  });
});

/* ---------- Floating Particles ---------- */
const particlesContainer = document.getElementById('particles');
const PARTICLE_COUNT = 18;

for (let i = 0; i < PARTICLE_COUNT; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const size = Math.random() * 5 + 2;
  p.style.cssText = `
    width:  ${size}px;
    height: ${size}px;
    left:   ${Math.random() * 100}%;
    animation-duration: ${Math.random() * 10 + 8}s;
    animation-delay:    ${Math.random() * 8}s;
    opacity: ${Math.random() * 0.4 + 0.1};
  `;
  particlesContainer.appendChild(p);
}

/* ---------- Menu category filter ---------- */
const filterBtns  = document.querySelectorAll('.filter-btn');
const menuCards   = document.querySelectorAll('.menu-card');
const menuHeaders = document.querySelectorAll('.menu-category-header');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const cat = btn.dataset.category;

    menuCards.forEach(card => {
      const match = cat === 'all' || card.dataset.category === cat;
      card.style.display = match ? 'flex' : 'none';
    });

    menuHeaders.forEach(header => {
      if (cat === 'all') {
        header.style.display = 'block';
        return;
      }
      // Show header only if it matches category and has visible cards after it
      const headerCat = header.dataset.category;
      header.style.display = headerCat === cat ? 'block' : 'none';
    });
  });
});

/* ---------- Scroll-reveal animation ---------- */
const revealElements = document.querySelectorAll(
  '.menu-card, .combo-card, .highlight, .contact-item, .about-stat-card, .stat'
);

revealElements.forEach(el => el.classList.add('fade-in'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, (i % 6) * 60); // stagger per batch
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

/* ---------- Contact form ---------- */
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  const original = btn.innerHTML;

  btn.innerHTML = '✅ Message Sent!';
  btn.style.background = '#27ae60';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = original;
    btn.style.background = '';
    btn.disabled = false;
    form.reset();
  }, 3000);
});

/* ---------- FAB visibility ---------- */
const fab = document.getElementById('fab');
window.addEventListener('scroll', () => {
  fab.style.opacity = window.scrollY > 200 ? '1' : '0';
  fab.style.pointerEvents = window.scrollY > 200 ? 'auto' : 'none';
});
fab.style.opacity = '0';

/* ---------- Smooth scroll offset for fixed nav ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    window.scrollTo({
      top: target.offsetTop - offset,
      behavior: 'smooth'
    });
  });
});
