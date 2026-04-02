// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => entries.forEach((el) => { if (el.isIntersecting) el.target.classList.add('visible'); }),
  { threshold: 0.1 }
);
revealEls.forEach((el) => observer.observe(el));

// ===== NAV SCROLL HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((s) => {
    if (window.scrollY >= s.offsetTop - 80) current = s.id;
  });
  document.querySelectorAll('.nav-links a').forEach((a) => {
    a.style.color =
      a.getAttribute('href') === '#' + current ? '#fff' : 'rgba(255,255,255,0.75)';
  });
});

// ===== CTA SCROLL BUTTONS =====
document.getElementById('navCta')?.addEventListener('click', () => {
  document.getElementById('cta').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('heroCta')?.addEventListener('click', () => {
  document.getElementById('cta').scrollIntoView({ behavior: 'smooth' });
});

// ===== FAQ TOGGLE =====
document.querySelectorAll('[data-faq]').forEach((item) => {
  item.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('[data-faq]').forEach((i) => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ===== MOUSE CURSOR GLOW =====
const cursorGlow = document.getElementById('cursor-glow');
const cursorDot = document.getElementById('cursor-dot');

document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top = e.clientY + 'px';
});

document.querySelectorAll('a, button, .course-card, .faq-item').forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursorDot.style.width = '18px';
    cursorDot.style.height = '18px';
    cursorDot.style.background = 'rgba(79,163,255,0.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursorDot.style.width = '8px';
    cursorDot.style.height = '8px';
    cursorDot.style.background = 'rgba(79,163,255,0.85)';
  });
});

// ===== COURSE CARD 3D TILT =====
document.querySelectorAll('.course-card').forEach((card) => {
  // Add shine overlay element
  const shine = document.createElement('div');
  shine.className = 'card-shine';
  card.appendChild(shine);

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    const tiltX = -(dy / (rect.height / 2)) * 18;
    const tiltY = (dx / (rect.width / 2)) * 18;

    card.style.transition = 'box-shadow 0.1s, border-color 0.3s';
    card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.04)`;

    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', mx + '%');
    card.style.setProperty('--my', my + '%');
  });

  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.5s ease, box-shadow 0.3s, border-color 0.3s';
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'box-shadow 0.1s, border-color 0.3s';
  });
});
