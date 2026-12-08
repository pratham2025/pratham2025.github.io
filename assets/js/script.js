'use strict';

// ==========================================================================
// PROJECT CASE STUDY DATA
// ==========================================================================
const PROJECTS = {
  'iris-agent': {
    meta: 'LOCAL AI AGENT // OLLAMA + PLAYWRIGHT + FASTAPI',
    title: 'Iris — Local Email Triage & Digest Agent',
    image: './assets/images/iris_agent.svg',
    desc: 'A privacy-first, local-LLM Gmail monitor, smart triage engine, 6-hour briefing generator, and Gmail-style desktop & web app running 100% offline on Ollama (qwen3.5:4b) and Playwright.',
    bullets: [
      '100% Local & Private: Runs offline inference on Ollama (qwen3.5:4b) with SQLite FTS5 full-text indexing and local attachment caching — zero external cloud LLM calls.',
      'Persistent Playwright Browser Sync: Connects to a signed-in Chrome session without needing GCP OAuth app setup, with automatic 6-hour scheduled briefings and sleep/wake catch-up.',
      'Desktop & Web Experience: FastAPI backend + React/TypeScript/Tailwind UI with isolated rich HTML email rendering, silent Windows system tray (pythonw.exe), and native WinRT desktop alerts.'
    ],
    stack: ['Python 3.11+', 'Ollama (qwen3.5:4b)', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS', 'Playwright', 'SQLite FTS5'],
    links: [
      { label: 'View Repo on GitHub ↗', href: 'https://github.com/pratham2025/Iris-GMail-Agent', primary: true }
    ]
  },
  'getnotify': {
    meta: 'LIVE PRODUCT // FULL STACK',
    title: 'GETNOTIFY — Real-Time Educational Notification Platform',
    image: './assets/images/project-7.png',
    desc: 'A live web platform built to deliver real-time educational notifications, exam updates, and important circulars to students in one clean feed.',
    bullets: [
      'Designed for fast, mobile-friendly access to time-sensitive academic alerts and announcements.',
      'Production deployment live at getnotify.in with streamlined information hierarchy.'
    ],
    stack: ['Full Stack', 'Web Architecture', 'Real-Time Alerts'],
    links: [
      { label: 'Visit getnotify.in ↗', href: 'https://getnotify.in', primary: true },
      { label: 'GitHub Profile ↗', href: 'https://github.com/pratham2025', primary: false }
    ]
  },
  'rag-chatbot': {
    meta: 'RAG & MICROSERVICES // HYBRID RETRIEVAL',
    title: 'Multi-Role FAQ Chatbot with Hybrid Retrieval Using RAG',
    image: './assets/images/multirole_chatbot.png',
    desc: 'Modular multi-role chatbot architecture where each role operates as an independent microservice with its own RESTful API and knowledge base.',
    bullets: [
      'Engineered a hybrid retrieval core combining Transformer semantic embeddings with TF-IDF keyword matching and FAISS vector search.',
      'Decoupled role-specific services via REST APIs for scalable, isolated operation and real-time response generation.'
    ],
    stack: ['Python', 'PyTorch', 'Transformers', 'FAISS', 'Scikit-learn', 'Flask', 'Streamlit', 'RAG'],
    links: [
      { label: 'View on GitHub ↗', href: 'https://github.com/pratham2025', primary: true }
    ]
  },
  'brain-tumor': {
    meta: 'COMPUTER VISION // 93.8% ACCURACY',
    title: 'Brain Tumor Classification (CNN + Flask)',
    image: './assets/images/brain_tumor.png',
    desc: 'Deep learning MRI classification pipeline identifying tumor vs. non-tumor scans with real-time browser upload and inference.',
    bullets: [
      'Trained a Convolutional Neural Network (CNN) achieving 93.8% classification accuracy through OpenCV preprocessing and augmentation.',
      'Wrapped the trained model inside a lightweight Flask web app for instant drag-and-drop MRI inference.'
    ],
    stack: ['Python', 'TensorFlow', 'CNN', 'OpenCV', 'Flask'],
    links: [
      { label: 'View on GitHub ↗', href: 'https://github.com/pratham2025', primary: true }
    ]
  },
  'road-accident': {
    meta: 'TABULAR ML // 0.0561 OOF RMSE',
    title: 'Road Accident Risk Prediction using Ensemble Modeling',
    image: './assets/images/road_accident.png',
    desc: 'High-precision regression pipeline predicting road accident risk via an optimized LightGBM + XGBoost ensemble.',
    bullets: [
      'Achieved a robust Out-of-Fold (OOF) RMSE of 0.0561 using a 5-fold cross-validation strategy to tune final ensemble weights.',
      'Created domain-specific interaction features (e.g., speed_limit * curvature) and standardized categorical encoding with LabelEncoder.'
    ],
    stack: ['Python', 'LightGBM', 'XGBoost', 'Scikit-learn', 'Pandas', 'NumPy'],
    links: [
      { label: 'View on GitHub ↗', href: 'https://github.com/pratham2025', primary: true }
    ]
  },
  'climate-birds': {
    meta: 'PUBLISHED RESEARCH // IJSREM MAY 2025',
    title: 'Climate Change Impact on Scottish Crossbill using ML',
    image: './assets/images/climate_change.png',
    desc: 'Environmental & spatial ML study quantifying climate-driven migration shifts and species distribution, published in IJSREM (Vol. 09, Issue 05).',
    bullets: [
      'Evaluated Linear Regression and Random Forest models on spatial/environmental features, achieving an F1 score of 0.84.',
      'Visualized migration patterns and species distribution shifts with Matplotlib and Seaborn; published with DOI 10.55041/IJSREM48462.'
    ],
    stack: ['Python', 'Scikit-learn', 'Random Forest', 'Linear Regression', 'Seaborn', 'Matplotlib'],
    links: [
      { label: 'View on GitHub ↗', href: 'https://github.com/pratham2025', primary: true }
    ]
  },
  'property-price': {
    meta: 'MULTIMODAL ML // CV + FLASK',
    title: 'Property Price Predictor',
    image: './assets/images/property_price.png',
    desc: 'Real estate valuation system combining visual property cues via CNNs with structured listing features for instant estimates.',
    bullets: [
      'Applied a CNN-based architecture using TensorFlow and OpenCV to extract visual signals alongside property metadata.',
      'Integrated the prediction pipeline into a Flask web interface for real-time user price lookups.'
    ],
    stack: ['Python', 'TensorFlow', 'OpenCV', 'CNN', 'Flask'],
    links: [
      { label: 'View on GitHub ↗', href: 'https://github.com/pratham2025', primary: true }
    ]
  },
  'student-club': {
    meta: 'WEB PLATFORM // MYSQL + BOOTSTRAP',
    title: 'Student Club Management System',
    image: './assets/images/student_club.png',
    desc: 'Dynamic campus club portal centralizing event calendars, announcements, and student member registrations.',
    bullets: [
      'Built a responsive multi-page UI with Bootstrap, HTML, CSS, and JavaScript.',
      'Integrated a relational MySQL backend managed via phpMyAdmin for club records, users, and event details.'
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'MySQL', 'phpMyAdmin'],
    links: [
      { label: 'View on GitHub ↗', href: 'https://github.com/pratham2025', primary: true }
    ]
  }
};

// ==========================================================================
// HELPERS & TOAST
// ==========================================================================
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`copied: ${text}`);
  } catch {
    showToast(text);
  }
}

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', () => copyText(btn.dataset.copy));
});

// ==========================================================================
// LIVE IST CLOCK
// ==========================================================================
const liveClockEl = document.getElementById('liveClock');
function updateClock() {
  if (!liveClockEl) return;
  try {
    const now = new Date();
    const formatted = now.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    liveClockEl.textContent = `${formatted} ist`;
  } catch {
    liveClockEl.textContent = 'ist';
  }
}
updateClock();
setInterval(updateClock, 30000);

// ==========================================================================
// THEME TOGGLE (OBSIDIAN DARK / PAPER LIGHT)
// ==========================================================================
const themeToggleBtn = document.getElementById('themeToggle');
const themeLabel = document.getElementById('themeLabel');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('pratham_theme', theme);
  if (themeLabel) {
    themeLabel.textContent = theme === 'paper' ? 'light' : 'dark';
  }
}

const savedTheme = localStorage.getItem('pratham_theme');
if (savedTheme === 'paper' || savedTheme === 'obsidian') {
  applyTheme(savedTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'obsidian';
  const next = current === 'obsidian' ? 'paper' : 'obsidian';
  applyTheme(next);
  showToast(`theme switched to ${next === 'paper' ? 'editorial light' : 'obsidian dark'}`);
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', toggleTheme);
}

// ==========================================================================
// MOBILE MENU
// ==========================================================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ==========================================================================
// PROJECT FILTERING
// ==========================================================================
const filterPills = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('.project-card[data-category]');

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const target = pill.dataset.filter;
    filterPills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');

    projectCards.forEach((card) => {
      const cats = (card.dataset.category || '').split(/\s+/);
      const match = target === 'all' || cats.includes(target);
      card.classList.toggle('is-hidden', !match);
    });
  });
});

// ==========================================================================
// MODALS (PROJECT CASE STUDY & PUBLICATION CERTIFICATE)
// ==========================================================================
const projectModal = document.getElementById('projectModal');
const closeProjectModalBtn = document.getElementById('closeProjectModal');
const modalImg = document.getElementById('modalImg');
const modalMeta = document.getElementById('modalMeta');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalBullets = document.getElementById('modalBullets');
const modalStack = document.getElementById('modalStack');
const modalLinks = document.getElementById('modalLinks');

function openModal(modal) {
  if (!modal) return;
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function openProjectDetails(key) {
  const data = PROJECTS[key];
  if (!data || !projectModal) return;

  modalImg.src = data.image;
  modalImg.alt = data.title;
  modalMeta.textContent = data.meta;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.desc;

  modalBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');
  modalStack.innerHTML = data.stack.map((s) => `<span>${s}</span>`).join('');
  modalLinks.innerHTML = data.links
    .map(
      (l) =>
        `<a href="${l.href}" target="_blank" rel="noopener noreferrer" class="btn ${l.primary ? 'btn-primary' : 'btn-secondary'}">${l.label}</a>`
    )
    .join('');

  openModal(projectModal);
}

projectCards.forEach((card) => {
  card.addEventListener('click', () => openProjectDetails(card.dataset.project));
});

document.querySelectorAll('[data-open-project]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openProjectDetails(btn.dataset.openProject);
  });
});

if (closeProjectModalBtn) {
  closeProjectModalBtn.addEventListener('click', () => closeModal(projectModal));
}
if (projectModal) {
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeModal(projectModal);
  });
}

// Publication modal
const pubModal = document.getElementById('pubModal');
const closePubModalBtn = document.getElementById('closePubModal');
const openPubTriggers = [
  document.getElementById('openPublicationBtn'),
  document.getElementById('openPublicationCard')
];

openPubTriggers.forEach((el) => {
  if (el) el.addEventListener('click', () => openModal(pubModal));
});
if (closePubModalBtn) {
  closePubModalBtn.addEventListener('click', () => closeModal(pubModal));
}
if (pubModal) {
  pubModal.addEventListener('click', (e) => {
    if (e.target === pubModal) closeModal(pubModal);
  });
}

// ==========================================================================
// COMMAND PALETTE (⌘K / Ctrl+K)
// ==========================================================================
const cmdModal = document.getElementById('cmdModal');
const cmdTrigger = document.getElementById('cmdTrigger');
const cmdInput = document.getElementById('cmdInput');
const cmdList = document.getElementById('cmdList');

const COMMANDS = [
  { label: 'Jump to Overview & Stack', hint: '#about', action: () => scrollToSection('#about') },
  { label: 'Jump to Shipped Projects', hint: '#projects', action: () => scrollToSection('#projects') },
  { label: 'Jump to Experience & Education', hint: '#experience', action: () => scrollToSection('#experience') },
  { label: 'Jump to Certifications & Paper', hint: '#credentials', action: () => scrollToSection('#credentials') },
  { label: 'Jump to Contact', hint: '#contact', action: () => scrollToSection('#contact') },
  { label: 'Copy Email (prathmeshpatiltoi@gmail.com)', hint: 'clipboard', action: () => copyText('prathmeshpatiltoi@gmail.com') },
  { label: 'Open IJSREM Publication Certificate', hint: 'modal', action: () => openModal(pubModal) },
  { label: 'Toggle Theme (Dark / Editorial Light)', hint: 'theme', action: toggleTheme },
  { label: 'Open GitHub (@pratham2025)', hint: 'external', action: () => window.open('https://github.com/pratham2025', '_blank', 'noopener') },
  { label: 'Open LinkedIn Profile', hint: 'external', action: () => window.open('https://www.linkedin.com/in/prathamesh-patil-b70587230/', '_blank', 'noopener') },
  { label: 'Open Iris — Local Email Triage Agent (GitHub)', hint: 'new build', action: () => window.open('https://github.com/pratham2025/Iris-GMail-Agent', '_blank', 'noopener') },
  { label: 'Visit GETNOTIFY (getnotify.in)', hint: 'live app', action: () => window.open('https://getnotify.in', '_blank', 'noopener') }
];

let selectedIndex = 0;
let filteredCmds = [...COMMANDS];

function scrollToSection(hash) {
  const el = document.querySelector(hash);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function renderCommands(query = '') {
  if (!cmdList) return;
  const q = query.trim().toLowerCase();
  filteredCmds = COMMANDS.filter(
    (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
  );
  selectedIndex = 0;

  if (filteredCmds.length === 0) {
    cmdList.innerHTML = '<li class="cmd-item"><span class="muted-note">No matching commands</span></li>';
    return;
  }

  cmdList.innerHTML = filteredCmds
    .map(
      (c, i) => `
      <li>
        <button type="button" class="cmd-item ${i === selectedIndex ? 'selected' : ''}" data-cmd-idx="${i}">
          <span>${c.label}</span>
          <span class="cmd-item-hint">${c.hint}</span>
        </button>
      </li>`
    )
    .join('');

  cmdList.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.cmdIdx);
      closeModal(cmdModal);
      filteredCmds[idx]?.action();
    });
  });
}

function openCmdPalette() {
  if (!cmdModal) return;
  renderCommands('');
  openModal(cmdModal);
  if (cmdInput) {
    cmdInput.value = '';
    setTimeout(() => cmdInput.focus(), 20);
  }
}

if (cmdTrigger) {
  cmdTrigger.addEventListener('click', openCmdPalette);
}

if (cmdModal) {
  cmdModal.addEventListener('click', (e) => {
    if (e.target === cmdModal) closeModal(cmdModal);
  });
}

if (cmdInput) {
  cmdInput.addEventListener('input', () => renderCommands(cmdInput.value));
  cmdInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' && filteredCmds.length > 0) {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % filteredCmds.length;
      updateSelectedCmd();
    } else if (e.key === 'ArrowUp' && filteredCmds.length > 0) {
      e.preventDefault();
      selectedIndex = (selectedIndex - 1 + filteredCmds.length) % filteredCmds.length;
      updateSelectedCmd();
    } else if (e.key === 'Enter' && filteredCmds[selectedIndex]) {
      e.preventDefault();
      closeModal(cmdModal);
      filteredCmds[selectedIndex].action();
    }
  });
}

function updateSelectedCmd() {
  cmdList.querySelectorAll('.cmd-item').forEach((item, idx) => {
    item.classList.toggle('selected', idx === selectedIndex);
  });
}

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdModal && !cmdModal.hidden) {
      closeModal(cmdModal);
    } else {
      openCmdPalette();
    }
  } else if (e.key === 'Escape') {
    closeModal(projectModal);
    closeModal(pubModal);
    closeModal(cmdModal);
  }
});

// ==========================================================================
// CONTACT FORM (MAILTO HANDOFF)
// ==========================================================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get('fullname') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Prathmesh,\n\n${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:prathmeshpatiltoi@gmail.com?subject=${subject}&body=${body}`;
    showToast('opening mail client...');
    contactForm.reset();
  });
}

// ==========================================================================
// SCROLL REVEAL & ACTIVE NAV HIGHLIGHT
// ==========================================================================
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

const sectionIds = ['about', 'projects', 'experience', 'credentials', 'contact'];
const dockLinks = document.querySelectorAll('.dock-link');

if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          dockLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sectionIds.forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) navObserver.observe(sec);
  });
}

// Dynamic footer year
const footerYear = document.getElementById('footerYear');
if (footerYear) {
  footerYear.textContent = String(new Date().getFullYear());
}
