const WHATSAPP_NUMBER = '919341102949';
const EMAIL_ADDRESS   = 'admin@rabta.co.in';

document.body.classList.add('is-loading');

/* ── Service modal data ──────────────────────────────────── */
const serviceDetails = {
  bookkeeping: {
    title: 'Bookkeeping Support',
    body: 'We provide dedicated QuickBooks-certified bookkeeping professionals who maintain accurate, up-to-date financial records for your CPA clients — integrated into your existing workflow.',
    points: [
      'Transaction categorization and general ledger maintenance inside QuickBooks Online or Desktop',
      'Journal entries, expense categorization, and revenue recording on daily, weekly, or monthly cycles',
      'Workpaper preparation and documentation to support your senior accounting team'
    ]
  },
  reconciliation: {
    title: 'Bank & Account Reconciliation',
    body: 'Accurate reconciliation is the foundation of every clean financial close. Our QuickBooks-certified team ensures all accounts balance and exceptions are flagged immediately.',
    points: [
      'Bank and credit card reconciliation with transaction matching inside QuickBooks',
      'Variance identification and exception reporting with clear escalation to your senior staff',
      'Monthly reconciliation packages delivered within your agreed SLA turnaround window'
    ]
  },
  'ap-ar': {
    title: 'Accounts Payable & Receivable',
    body: 'We manage the full AP and AR cycle for your CPA clients, keeping cash flow visibility high and reducing administrative burden on your team.',
    points: [
      'Invoice processing, vendor management, bill entry, payment tracking, and AP aging reports',
      'Invoice generation, customer statements, payment tracking, and collections support in QuickBooks',
      'Regular AP/AR aging reports to give your partners and clients clear cash flow visibility'
    ]
  },
  payroll: {
    title: 'Payroll Support',
    body: 'Our payroll support team handles the operational side of payroll processing so your firm can serve more payroll clients without increasing local headcount.',
    points: [
      'Payroll data preparation, timesheet management, and employee record maintenance',
      'Payroll reconciliation and payroll reporting across multiple client accounts',
      'Payroll approval and sign-off remains with the U.S. CPA partner as required by law'
    ]
  },
  reporting: {
    title: 'Financial Reporting',
    body: 'We produce clean, accurate, management-ready financial reports for your clients — on time, every month, formatted to your firm\'s standards inside QuickBooks.',
    points: [
      'Profit & loss statements, balance sheets, and cash flow statements prepared monthly',
      'Management dashboards and KPI reports tailored to individual client requirements',
      'Month-end close support including journal entries, accruals, adjustments, and final package assembly'
    ]
  },
  'tax-support': {
    title: 'Tax Preparation Support',
    body: 'Tax season is the highest-pressure period for CPA firms. RABTA provides structured tax preparation support so your team can handle more returns without burnout.',
    points: [
      'Document collection, tax organizer management, and client follow-up for outstanding items',
      'Workpaper preparation, data validation, and return assembly to support your licensed CPAs',
      'Status tracking and pipeline reporting so your tax season workflow stays on schedule'
    ]
  },
  'month-end': {
    title: 'Month-End Close Support',
    body: 'A faster, cleaner month-end close gives your clients better visibility and your team more capacity. We build the support structure to make it happen consistently.',
    points: [
      'Bank reconciliation, journal entries, accruals, prepaids, and fixed asset tracking in QuickBooks',
      'Workpaper preparation, supporting schedules, and variance analysis for the close package',
      'Financial statement assembly and management report preparation to your firm\'s standards'
    ]
  },
  'audit-support': {
    title: 'Audit Support',
    body: 'Our audit support team helps your firm manage the documentation and preparation workload so your licensed auditors can focus on review and judgment.',
    points: [
      'PBC list management, document tracking, and status reporting for your audit team',
      'Audit schedule preparation, sampling support, and workpaper organization for review',
      'Testing documentation and evidence assembly to keep audit timelines on track'
    ]
  },
  operations: {
    title: 'Business Operations Support',
    body: 'Beyond accounting, RABTA can support the administrative and operational backbone of your CPA firm — reducing overhead and improving firm-wide efficiency.',
    points: [
      'Virtual assistant support including calendar management, scheduling, and email coordination',
      'CRM management, contact updates, pipeline tracking, and client onboarding documentation',
      'Data entry, process documentation, and administrative workflows to free your team for billable work'
    ]
  }
};

/* ── DOM references ─────────────────────────────────────── */
const loader       = document.getElementById('page-loader');
const progressBar  = document.getElementById('scroll-progress');
const revealEls    = document.querySelectorAll('.reveal');
const metrics      = document.querySelectorAll('.metric');
const navToggle    = document.querySelector('.nav-toggle');
const topbar       = document.querySelector('.topbar');
const audioButton  = document.querySelector('.audio-toggle');
const ambientAudio = document.getElementById('ambient-audio');
const modal        = document.getElementById('service-modal');
const modalTitle   = document.getElementById('service-modal-title');
const modalBody    = document.getElementById('service-modal-body');
const modalList    = document.getElementById('service-modal-list');
const stepper      = document.querySelector('[data-stepper]');
const steps        = stepper ? [...stepper.querySelectorAll('.timeline-step')] : [];
const tiltCards    = document.querySelectorAll('.tilt-card');
const cursorGlow   = document.querySelector('.cursor-glow');
const parallaxCard = document.querySelector('[data-parallax-card]');
const form         = document.getElementById('whatsapp-form');
const formStatus   = document.getElementById('form-status');
const sections     = [...document.querySelectorAll('.section-cinematic')];

const WA = (msg) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

/* ── Page loader ─────────────────────────────────────────── */
let loaderDone = false;
const finishLoading = () => {
  if (!loader || loaderDone) return;
  loaderDone = true;
  loader.classList.add('is-hidden');
  document.body.classList.remove('is-loading');
  setTimeout(() => loader.remove(), 700);
};
document.addEventListener('DOMContentLoaded', () => setTimeout(finishLoading, 650));
window.addEventListener('load', finishLoading);
setTimeout(finishLoading, 1500);

/* ── Reveal on scroll ────────────────────────────────────── */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('show'); revealObs.unobserve(e.target); } });
}, { threshold: 0.14 });
revealEls.forEach((el) => revealObs.observe(el));

/* ── Metric counters ─────────────────────────────────────── */
const metricObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const node    = e.target;
    const target  = Number(node.dataset.target || 0);
    const prefix  = node.dataset.prefix || '';
    const suffix  = node.dataset.suffix || '';
    const start   = performance.now();
    const dur     = 1200;
    const tick    = (t) => {
      const p = Math.min((t - start) / dur, 1);
      node.textContent = `${prefix}${Math.round(target * (1 - Math.pow(1 - p, 3)))}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    metricObs.unobserve(node);
  });
}, { threshold: 0.4 });
metrics.forEach((m) => metricObs.observe(m));

/* ── Mobile nav ──────────────────────────────────────────── */
if (navToggle && topbar) {
  navToggle.addEventListener('click', () => {
    const open = topbar.classList.toggle('menu-open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  topbar.querySelectorAll('.nav a').forEach((a) =>
    a.addEventListener('click', () => {
      topbar.classList.remove('menu-open');
      navToggle.setAttribute('aria-expanded', 'false');
    })
  );
}

/* ── Service modals ──────────────────────────────────────── */
const openModal = (key) => {
  const d = serviceDetails[key];
  if (!d || !modal) return;
  modalTitle.textContent = d.title;
  modalBody.textContent  = d.body;
  modalList.innerHTML    = d.points.map((p) => `<li>${p}</li>`).join('');
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};
const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};
document.querySelectorAll('.service-card').forEach((card) => {
  card.addEventListener('click', (e) => {
    if (!e.target.closest('button, a')) openModal(card.dataset.service);
  });
  card.querySelector('.service-link')?.addEventListener('click', (e) => {
    e.stopPropagation(); openModal(card.dataset.service);
  });
});
modal?.querySelectorAll('[data-close-modal]').forEach((n) => n.addEventListener('click', closeModal));
document.querySelector('.service-modal-close')?.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

/* ── Audio ───────────────────────────────────────────────── */
let uiCtx, lastTone = 0;
const initAudio = async () => {
  if (uiCtx) return uiCtx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  uiCtx = new AC();
  if (uiCtx.state === 'suspended') await uiCtx.resume();
  return uiCtx;
};
const playTone = async () => {
  const now = performance.now();
  if (now - lastTone < 90) return;
  lastTone = now;
  const ctx = await initAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator(), gain = ctx.createGain(), filt = ctx.createBiquadFilter();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(980, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(1420, ctx.currentTime + 0.045);
  filt.type = 'highpass'; filt.frequency.value = 720;
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.022, ctx.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.11);
  osc.connect(filt); filt.connect(gain); gain.connect(ctx.destination);
  osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.12);
};
if (audioButton && ambientAudio) {
  ambientAudio.volume = 0.16;
  const setAudioUi = (on) => {
    audioButton.classList.toggle('is-playing', on);
    audioButton.setAttribute('aria-pressed', String(on));
    const lbl = audioButton.querySelector('.audio-text');
    if (lbl) lbl.textContent = on ? 'Ambient soundtrack on' : 'Ambient soundtrack off';
  };
  setAudioUi(false);
  audioButton.addEventListener('click', async () => {
    try {
      await initAudio();
      if (ambientAudio.paused) { await ambientAudio.play(); setAudioUi(true); }
      else { ambientAudio.pause(); setAudioUi(false); }
      playTone();
    } catch (err) { setAudioUi(false); }
  });
  document.addEventListener('pointerdown', playTone, { passive: true });
}

/* ── Timeline stepper ────────────────────────────────────── */
const updateStepper = () => {
  if (!steps.length) return;
  let best = 0, bestDist = Infinity;
  steps.forEach((s, i) => {
    const d = Math.abs(s.getBoundingClientRect().top - window.innerHeight * 0.33);
    if (d < bestDist) { bestDist = d; best = i; }
  });
  steps.forEach((s, i) => s.classList.toggle('active-step', i === best));
};

/* ── Scroll progress ─────────────────────────────────────── */
const updateProgress = () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && total > 0) progressBar.style.width = `${(window.scrollY / total) * 100}%`;
};

/* ── Section tones ───────────────────────────────────────── */
const updateTone = () => {
  let active = sections[0], bestDist = Infinity;
  sections.forEach((s) => {
    const r = s.getBoundingClientRect();
    const d = Math.abs(r.top - window.innerHeight * 0.25);
    const inView = r.top < window.innerHeight * 0.85 && r.bottom > window.innerHeight * 0.15;
    s.classList.toggle('is-in-view', inView);
    if (d < bestDist) { bestDist = d; active = s; }
  });
  sections.forEach((s) => s.classList.toggle('is-active', s === active));
  const tone = active?.dataset.sectionTone;
  if (tone) document.body.setAttribute('data-tone', tone);
};

window.addEventListener('scroll', () => { updateStepper(); updateProgress(); updateTone(); }, { passive: true });
window.addEventListener('load',   () => { updateStepper(); updateProgress(); updateTone(); });
window.addEventListener('resize', () => { updateProgress(); updateTone(); });

/* ── Tilt cards ──────────────────────────────────────────── */
tiltCards.forEach((card) => {
  const L = 8;
  card.addEventListener('mousemove', (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = card.getBoundingClientRect();
    const rx = (0.5 - (e.clientY - r.top)  / r.height) * L;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * L;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ── Cursor glow ─────────────────────────────────────────── */
if (cursorGlow && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('pointermove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top  = `${e.clientY}px`;
  }, { passive: true });
}

/* ── Parallax hero card ──────────────────────────────────── */
if (parallaxCard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  parallaxCard.addEventListener('mousemove', (e) => {
    const r  = parallaxCard.getBoundingClientRect();
    const rx = (0.5 - (e.clientY - r.top) / r.height) * 6;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
    parallaxCard.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    parallaxCard.style.transformStyle = 'preserve-3d';
  });
  parallaxCard.addEventListener('mouseleave', () => { parallaxCard.style.transform = ''; });
}

/* ── Nav active state ────────────────────────────────────── */
const navLinks   = [...document.querySelectorAll('.nav a[href^="#"]')];
const navTargets = navLinks.map((a) => {
  const t = document.querySelector(a.getAttribute('href'));
  return t ? { link: a, target: t } : null;
}).filter(Boolean);

const updateNav = () => {
  if (!navTargets.length) return;
  let active = navTargets[0], bestDist = Infinity;
  navTargets.forEach((entry) => {
    const r = entry.target.getBoundingClientRect();
    const inRange = r.top <= window.innerHeight * 0.42 && r.bottom >= 110;
    const dist    = Math.abs(r.top - 118);
    if ((inRange || dist < bestDist) && dist <= bestDist) { bestDist = dist; active = entry; }
  });
  navTargets.forEach(({ link }) => link.classList.toggle('is-active', link === active.link));
  if (topbar) topbar.classList.toggle('is-scrolled', window.scrollY > 18);
};
window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('load',   updateNav);
window.addEventListener('resize', updateNav);

/* ── WhatsApp form ───────────────────────────────────────── */
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const get = (k) => (d.get(k) || '').toString().trim();
    const name      = get('name');
    const company   = get('company');
    const phone     = get('phone');
    const role      = get('role');
    const size      = get('projectType');
    const timeline  = get('timeline');
    const challenge = get('challenge');
    const notes     = get('message');

    if (!name || !company || !phone || !role || !size || !timeline || !challenge) {
      if (formStatus) {
        formStatus.textContent = 'Please complete all required fields before continuing to WhatsApp.';
        formStatus.className   = 'form-status show error';
      }
      return;
    }

    const msg = [
      'Hello RABTA, I would like to enquire about offshore accounting capacity for my CPA firm.',
      '',
      `Name: ${name}`,
      `Firm Name: ${company}`,
      `Phone: ${phone}`,
      `Role: ${role}`,
      `Team Size: ${size}`,
      `Timeline: ${timeline}`,
      `Biggest Capacity Challenge: ${challenge}`,
      `Additional Notes: ${notes || 'N/A'}`
    ].join('\n');

    if (formStatus) {
      formStatus.textContent = 'Opening WhatsApp with your enquiry…';
      formStatus.className   = 'form-status show success';
    }
    window.open(WA(msg), '_blank', 'noopener,noreferrer');
    setTimeout(() => { form.reset(); if (formStatus) formStatus.className = 'form-status'; }, 600);
  });
}
