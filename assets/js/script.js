'use strict';

/**
 * Digitalmedia — Interactive Agency Studio
 * Copyright (c) 2026 Poornitha Yasas
 */

(function () {
  const STORAGE_KEY = 'digitalmedia_inquiries_v1';

  /* -----------------------------------
     DATA: PROCESS PHASES
  ----------------------------------- */
  const PROCESS_STEPS = {
    ideation: {
      step: 'STEP 01 · WEEK 1',
      metric: '94% Alignment Score',
      title: 'Ideation & Brand Positioning',
      desc: 'Deep audience research, competitor teardowns, and creative territory mapping that give your brand an unmistakable point of view.',
      deliverables: [
        'Market & Audience Dossier',
        'Messaging & Positioning Matrix',
        'Creative Direction Moodboards',
      ],
    },
    budget: {
      step: 'STEP 02 · WEEK 2',
      metric: '28% Lower CAC Waste',
      title: 'Smart Budget Architecture',
      desc: 'We model channel mix, creative production spend, and conversion milestones up front so every dollar is tied to measurable pipeline.',
      deliverables: [
        'Channel Allocation Model',
        '90-Day KPI Forecast',
        'Milestone Sprint Roadmap',
      ],
    },
    performance: {
      step: 'STEP 03 · WEEKS 3–6',
      metric: '3.8x Avg. ROAS',
      title: 'Performance & CRO Loops',
      desc: 'Weekly multivariate creative tests, funnel telemetry, and landing page iterations that compound conversion rates over time.',
      deliverables: [
        'Live Attribution Dashboard',
        'A/B Creative Testing Matrix',
        'Weekly Optimization Reports',
      ],
    },
    speed: {
      step: 'STEP 04 · CONTINUOUS',
      metric: '48h Creative Turnaround',
      title: 'High-Velocity Execution',
      desc: 'Embedded senior designers and front-end engineers ship production campaigns, design systems, and landing experiences without agency bottlenecks.',
      deliverables: [
        'Production-Ready Components',
        'Async Slack Sprint Pod',
        'Zero-Handoff QA Releases',
      ],
    },
  };

  /* -----------------------------------
     DATA: CASE STUDIES
  ----------------------------------- */
  const CASE_STUDIES = {
    'kova-commerce': {
      category: 'Product Design · Brand Growth',
      title: 'Reimagining Frictionless D2C Checkout',
      client: 'Kova Commerce',
      timeline: '6 Weeks · 2025',
      service: 'Product Design',
      image: './assets/images/work-1.jpg',
      url: 'kova.digitalmedia.studio',
      highlightBadge: 'Checkout Engine v3',
      highlightText: 'One-tap express cart + dynamic bundle upsells',
      kpis: [
        { value: '+68%', label: 'Checkout Conversion Lift' },
        { value: '-41%', label: 'Cart Abandonment Rate' },
        { value: '0.9s', label: 'Mobile First Paint' },
      ],
      challenge:
        'Kova Commerce had strong paid social acquisition, but 71% of mobile shoppers abandoned during a fragmented four-step checkout flow.',
      solution:
        'We redesigned the storefront around a tactile visual design system, unified slide-over cart, and instant wallet checkout with smart bundle triggers.',
      deliverables: [
        'Modular Design System',
        'One-Tap Checkout UX',
        'Conversion Copywriting',
        'Performance Ad Kit',
      ],
    },
    'pulsepay-app': {
      category: 'App Development · Brand Growth',
      title: 'Zero-Friction Mobile Banking Overhaul',
      client: 'PulsePay Mobile',
      timeline: '10 Weeks · 2025',
      service: 'App Development',
      image: './assets/images/work-2.jpg',
      url: 'pulsepay.digitalmedia.studio',
      highlightBadge: 'Resilient FinTech Core',
      highlightText: 'Graceful offline recovery + biometric instant transfers',
      kpis: [
        { value: '99.98%', label: 'Crash-Free Sessions' },
        { value: '-54%', label: 'Support Error Tickets' },
        { value: '4.9★', label: 'App Store Rating' },
      ],
      challenge:
        'Frequent timeout errors and opaque failure states during peak transfer windows eroded user trust and triggered high churn among new signups.',
      solution:
        'Our product engineering pod rebuilt the core mobile state machine with optimistic UI, clear recovery cues, and sub-second biometric authentication.',
      deliverables: [
        'Cross-Platform Mobile UI',
        'Error-Recovery Architecture',
        'Interactive Prototype Suite',
        'Telemetry & Funnel Analytics',
      ],
    },
    'aether-vr': {
      category: 'Immersive & VR',
      title: 'Interactive Spatial Flagship Showroom',
      client: 'Aether Spatial',
      timeline: '8 Weeks · 2026',
      service: 'Virtual Reality / 3D',
      image: './assets/images/work-3.jpg',
      url: 'aether-xr.digitalmedia.studio',
      highlightBadge: 'WebXR + Spatial Audio',
      highlightText: '60fps interactive showroom across headsets & desktop',
      kpis: [
        { value: '4.6x', label: 'Avg. Session Duration' },
        { value: '120k+', label: 'Launch Week Visitors' },
        { value: '+310%', label: 'Press & Social Shares' },
      ],
      challenge:
        'Aether needed a global flagship product reveal that felt genuinely tactile without requiring attendees to travel to a physical venue.',
      solution:
        'We directed and engineered a spatial showroom with real-time lighting, guided audio storytelling, and seamless fallback for mobile and desktop browsers.',
      deliverables: [
        'WebXR Spatial Experience',
        '3D Art Direction & Lighting',
        'Interactive Launch Microsite',
        'Social Teaser Motion Pack',
      ],
    },
  };

  /* -----------------------------------
     UTILITIES
  ----------------------------------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showToast(message) {
    const region = document.querySelector('[data-toast-region]');
    if (!region) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    region.appendChild(toast);
    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 220ms ease, transform 220ms ease';
      window.setTimeout(() => toast.remove(), 240);
    }, 3600);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
  }

  function loadInquiries() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveInquiries(list) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota / private mode failures cleanly
    }
  }

  /* -----------------------------------
     HEADER & MOBILE NAVIGATION
  ----------------------------------- */
  const header = document.querySelector('[data-header]');
  const navbar = document.querySelector('[data-navbar]');
  const navToggleBtn = document.querySelector('[data-nav-toggle-btn]');
  const overlay = document.querySelector('[data-overlay]');
  const navLinks = document.querySelectorAll('[data-nav-link]');

  function setNavOpen(open) {
    if (!navbar || !navToggleBtn || !overlay) return;
    navbar.classList.toggle('active', open);
    navToggleBtn.classList.toggle('active', open);
    navToggleBtn.setAttribute('aria-expanded', String(open));
    overlay.classList.toggle('active', open);
    document.body.classList.toggle('nav-active', open);
  }

  if (navToggleBtn) {
    navToggleBtn.addEventListener('click', () => {
      const isOpen = navbar.classList.contains('active');
      setNavOpen(!isOpen);
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => setNavOpen(false));
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setNavOpen(false));
  });

  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* -----------------------------------
     SMOOTH MOUSE PARALLAX
  ----------------------------------- */
  const parallaxElements = document.querySelectorAll('[data-parallax]');

  if (!prefersReducedMotion && parallaxElements.length > 0) {
    let pointerX = 0;
    let pointerY = 0;
    let rafId = null;

    const updateParallax = () => {
      rafId = null;
      const normX = (pointerX / window.innerWidth - 0.5) * 2;
      const normY = (pointerY / window.innerHeight - 0.5) * 2;

      parallaxElements.forEach((el) => {
        const speed = Number(el.dataset.parallaxSpeed) || 12;
        const tx = (normX * speed).toFixed(2);
        const ty = (normY * speed).toFixed(2);
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      });
    };

    window.addEventListener(
      'mousemove',
      (event) => {
        if (window.innerWidth < 768) return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!rafId) {
          rafId = window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
  }

  /* -----------------------------------
     SCROLL REVEAL & METRIC COUNTERS
  ----------------------------------- */
  const revealItems = document.querySelectorAll('.reveal');
  const counterItems = document.querySelectorAll('[data-counter]');

  function animateCounter(el) {
    if (el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const target = Number(el.dataset.target) || 0;
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const decimals = Number(el.dataset.decimals) || 0;

    if (prefersReducedMotion) {
      el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counterItems.forEach((counter) => counterObserver.observe(counter));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    counterItems.forEach(animateCounter);
  }

  /* -----------------------------------
     INTERACTIVE PROCESS TABS
  ----------------------------------- */
  const processTabs = document.querySelectorAll('[data-process-tab]');
  const spotlightStep = document.querySelector('[data-spotlight-step]');
  const spotlightMetric = document.querySelector('[data-spotlight-metric]');
  const spotlightTitle = document.querySelector('[data-spotlight-title]');
  const spotlightDesc = document.querySelector('[data-spotlight-desc]');
  const spotlightDeliverables = document.querySelector('[data-spotlight-deliverables]');

  function selectProcessStep(key) {
    const data = PROCESS_STEPS[key];
    if (!data) return;

    processTabs.forEach((tab) => {
      const active = tab.dataset.processTab === key;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (spotlightStep) spotlightStep.textContent = data.step;
    if (spotlightMetric) spotlightMetric.textContent = data.metric;
    if (spotlightTitle) spotlightTitle.textContent = data.title;
    if (spotlightDesc) spotlightDesc.textContent = data.desc;

    if (spotlightDeliverables) {
      spotlightDeliverables.innerHTML = '';
      data.deliverables.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        spotlightDeliverables.appendChild(li);
      });
    }
  }

  processTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectProcessStep(tab.dataset.processTab));
  });

  /* -----------------------------------
     WORK / CASE STUDY FILTERING
  ----------------------------------- */
  const filterPills = document.querySelectorAll('[data-filter]');
  const workItems = document.querySelectorAll('.work-item');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const selected = pill.dataset.filter;
      filterPills.forEach((btn) => btn.classList.toggle('active', btn === pill));

      workItems.forEach((item) => {
        const categories = (item.dataset.categories || '').split(/\s+/);
        const matches = selected === 'all' || categories.includes(selected);
        item.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* -----------------------------------
     PRICING BILLING TOGGLE
  ----------------------------------- */
  const billingBtns = document.querySelectorAll('[data-billing]');
  const priceAmounts = document.querySelectorAll('[data-price-sprint]');
  const pricePeriods = document.querySelectorAll('[data-period-sprint]');

  billingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.billing;
      billingBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      priceAmounts.forEach((el) => {
        el.textContent = mode === 'retainer' ? el.dataset.priceRetainer : el.dataset.priceSprint;
      });
      pricePeriods.forEach((el) => {
        el.textContent = mode === 'retainer' ? el.dataset.periodRetainer : el.dataset.periodSprint;
      });
    });
  });

  /* -----------------------------------
     MODAL MANAGEMENT
  ----------------------------------- */
  const caseModal = document.getElementById('case-study-modal');
  const inquiryModal = document.getElementById('inquiry-modal');
  let activeCaseService = null;

  function openModal(modal) {
    if (!modal) return;
    setNavOpen(false);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    const closeBtn = modal.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus();
  }

  function closeAllModals() {
    [caseModal, inquiryModal].forEach((modal) => {
      if (modal) modal.hidden = true;
    });
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [caseModal, inquiryModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeAllModals();
      setNavOpen(false);
    }
  });

  /* -----------------------------------
     CASE STUDY DETAIL MODAL
  ----------------------------------- */
  const previewFrame = document.querySelector('[data-preview-frame]');
  const previewModeBtns = document.querySelectorAll('[data-preview-mode]');

  function setPreviewMode(mode) {
    if (!previewFrame) return;
    previewFrame.classList.toggle('is-mobile', mode === 'mobile');
    previewModeBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.previewMode === mode);
    });
  }

  previewModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => setPreviewMode(btn.dataset.previewMode));
  });

  function openCaseStudy(caseId) {
    const study = CASE_STUDIES[caseId];
    if (!study || !caseModal) return;

    activeCaseService = study.service;

    const setText = (selector, text) => {
      const el = caseModal.querySelector(selector);
      if (el) el.textContent = text;
    };

    setText('[data-case-category]', study.category);
    setText('[data-case-title]', study.title);
    setText('[data-case-client]', study.client);
    setText('[data-case-timeline]', study.timeline);
    setText('[data-case-service]', study.service);
    setText('[data-case-challenge]', study.challenge);
    setText('[data-case-solution]', study.solution);
    setText('[data-case-url]', study.url);
    setText('[data-case-highlight-badge]', study.highlightBadge);
    setText('[data-case-highlight-text]', study.highlightText);

    const imgEl = caseModal.querySelector('[data-case-img]');
    if (imgEl) {
      imgEl.src = study.image;
      imgEl.alt = `${study.client} — ${study.title}`;
    }

    const kpiGrid = caseModal.querySelector('[data-case-kpis]');
    if (kpiGrid) {
      kpiGrid.innerHTML = '';
      study.kpis.forEach((kpi) => {
        const card = document.createElement('div');
        card.className = 'case-kpi-card';
        const strong = document.createElement('strong');
        strong.textContent = kpi.value;
        const span = document.createElement('span');
        span.textContent = kpi.label;
        card.append(strong, span);
        kpiGrid.appendChild(card);
      });
    }

    const deliverablesEl = caseModal.querySelector('[data-case-deliverables]');
    if (deliverablesEl) {
      deliverablesEl.innerHTML = '';
      study.deliverables.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        deliverablesEl.appendChild(li);
      });
    }

    setPreviewMode('desktop');
    openModal(caseModal);
  }

  document.querySelectorAll('[data-open-case]').forEach((card) => {
    card.addEventListener('click', () => openCaseStudy(card.dataset.openCase));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCaseStudy(card.dataset.openCase);
      }
    });
  });

  const startSimilarBtn = document.querySelector('[data-start-similar]');
  if (startSimilarBtn) {
    startSimilarBtn.addEventListener('click', () => {
      closeAllModals();
      openInquiryStudio({ service: activeCaseService });
    });
  }

  /* -----------------------------------
     PROJECT INQUIRY MODAL & PERSISTENCE
  ----------------------------------- */
  const inquiryForm = document.querySelector('[data-inquiry-form]');
  const savedView = document.querySelector('[data-saved-view]');
  const savedListEl = document.querySelector('[data-saved-list]');
  const inquiryTabs = document.querySelectorAll('[data-inquiry-tab]');
  const serviceChips = document.querySelectorAll('[data-service]');
  const budgetChips = document.querySelectorAll('[data-budget]');
  const headerSavedBtn = document.querySelector('[data-open-saved-inquiries]');
  const headerSavedCount = document.querySelector('[data-saved-count]');
  const modalSavedCount = document.querySelector('[data-modal-saved-count]');

  let selectedServices = new Set();
  let selectedBudget = '';

  function syncChipUI() {
    serviceChips.forEach((chip) => {
      chip.classList.toggle('selected', selectedServices.has(chip.dataset.service));
    });
    budgetChips.forEach((chip) => {
      chip.classList.toggle('selected', selectedBudget === chip.dataset.budget);
    });
  }

  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const value = chip.dataset.service;
      if (selectedServices.has(value)) {
        selectedServices.delete(value);
      } else {
        selectedServices.add(value);
      }
      syncChipUI();
      clearFieldError('services');
    });
  });

  budgetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedBudget = chip.dataset.budget;
      syncChipUI();
      clearFieldError('budget');
    });
  });

  function setInquiryTab(tabName) {
    inquiryTabs.forEach((tab) => {
      const active = tab.dataset.inquiryTab === tabName;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    if (inquiryForm) inquiryForm.hidden = tabName !== 'new';
    if (savedView) savedView.hidden = tabName !== 'saved';
    if (tabName === 'saved') renderSavedInquiries();
  }

  inquiryTabs.forEach((tab) => {
    tab.addEventListener('click', () => setInquiryTab(tab.dataset.inquiryTab));
  });

  function clearFieldError(field) {
    const el = document.querySelector(`[data-error="${field}"]`);
    if (el) el.textContent = '';
  }

  function setFieldError(field, message) {
    const el = document.querySelector(`[data-error="${field}"]`);
    if (el) el.textContent = message;
  }

  function updateSavedCounters() {
    const list = loadInquiries();
    if (headerSavedCount) headerSavedCount.textContent = String(list.length);
    if (modalSavedCount) modalSavedCount.textContent = String(list.length);
    if (headerSavedBtn) headerSavedBtn.hidden = list.length === 0;
  }

  function renderSavedInquiries() {
    if (!savedListEl) return;
    const list = loadInquiries();
    savedListEl.innerHTML = '';

    if (list.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'saved-empty';
      empty.textContent = 'No project briefs submitted yet. Switch to "New Project Brief" to start one.';
      savedListEl.appendChild(empty);
      return;
    }

    list.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'saved-card';

      const head = document.createElement('div');
      head.className = 'saved-card-head';

      const titleWrap = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = item.company ? `${item.name} · ${item.company}` : item.name;
      const emailLine = document.createElement('div');
      emailLine.className = 'saved-card-date';
      emailLine.textContent = item.email;
      titleWrap.append(strong, emailLine);

      const dateEl = document.createElement('span');
      dateEl.className = 'saved-card-date';
      dateEl.textContent = item.createdAt;
      head.append(titleWrap, dateEl);

      const tags = document.createElement('div');
      tags.className = 'saved-card-tags';
      [...item.services, item.budget].forEach((tagText) => {
        const span = document.createElement('span');
        span.textContent = tagText;
        tags.appendChild(span);
      });

      const briefEl = document.createElement('p');
      briefEl.className = 'saved-card-brief';
      briefEl.textContent = item.brief;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'saved-delete-btn';
      delBtn.textContent = 'Remove brief';
      delBtn.addEventListener('click', () => {
        const next = loadInquiries().filter((entry) => entry.id !== item.id);
        saveInquiries(next);
        updateSavedCounters();
        renderSavedInquiries();
        showToast('Saved project brief removed.');
      });

      card.append(head, tags, briefEl, delBtn);
      savedListEl.appendChild(card);
    });
  }

  function openInquiryStudio(options = {}) {
    if (options.email && inquiryForm) {
      inquiryForm.elements.email.value = options.email;
    }
    if (options.service) {
      selectedServices.add(options.service);
    }
    if (options.budget) {
      selectedBudget = options.budget;
    }
    if (options.plan && inquiryForm && !inquiryForm.elements.brief.value.trim()) {
      inquiryForm.elements.brief.value = `Interested in the ${options.plan} engagement. Looking to kick off within the next 2–4 weeks.`;
    }
    syncChipUI();
    setInquiryTab(options.tab === 'saved' ? 'saved' : 'new');
    openModal(inquiryModal);
  }

  document.querySelectorAll('[data-open-inquiry]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openInquiryStudio({
        service: trigger.dataset.selectService || '',
      });
    });
  });

  document.querySelectorAll('[data-select-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openInquiryStudio({
        plan: btn.dataset.selectPlan,
        budget: btn.dataset.selectBudget,
        service: btn.dataset.selectService,
      });
    });
  });

  document.querySelectorAll('[data-open-saved-inquiries]').forEach((btn) => {
    btn.addEventListener('click', () => openInquiryStudio({ tab: 'saved' }));
  });

  if (inquiryForm) {
    ['name', 'email', 'brief'].forEach((field) => {
      const input = inquiryForm.elements[field];
      if (input) {
        input.addEventListener('input', () => clearFieldError(field));
      }
    });

    inquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();

      let valid = true;
      const name = inquiryForm.elements.name.value.trim();
      const email = inquiryForm.elements.email.value.trim();
      const company = inquiryForm.elements.company.value.trim();
      const brief = inquiryForm.elements.brief.value.trim();

      if (selectedServices.size === 0) {
        setFieldError('services', 'Please select at least one service.');
        valid = false;
      }
      if (!selectedBudget) {
        setFieldError('budget', 'Please choose an estimated budget range.');
        valid = false;
      }
      if (name.length < 2) {
        setFieldError('name', 'Please enter your name.');
        valid = false;
      }
      if (!isValidEmail(email)) {
        setFieldError('email', 'Please enter a valid work email address.');
        valid = false;
      }
      if (brief.length < 15) {
        setFieldError('brief', 'Please share a brief overview (at least 15 characters).');
        valid = false;
      }

      if (!valid) return;

      const record = {
        id: `dm-${Date.now()}`,
        name,
        email,
        company,
        brief,
        services: Array.from(selectedServices),
        budget: selectedBudget,
        createdAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      };

      const existing = loadInquiries();
      existing.unshift(record);
      saveInquiries(existing);

      inquiryForm.reset();
      selectedServices.clear();
      selectedBudget = '';
      syncChipUI();
      updateSavedCounters();
      setInquiryTab('saved');
      showToast('Project brief saved! Our team will reach out within 4 hours.');
    });
  }

  /* -----------------------------------
     HERO QUICK EMAIL HANDOFF
  ----------------------------------- */
  const heroForm = document.querySelector('[data-hero-form]');
  const heroFeedback = document.querySelector('[data-hero-feedback]');

  if (heroForm) {
    heroForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const emailInput = heroForm.elements.email_address;
      const email = emailInput ? emailInput.value.trim() : '';

      if (!isValidEmail(email)) {
        if (heroFeedback) {
          heroFeedback.textContent = 'Please enter a valid work email to start your brief.';
          heroFeedback.className = 'form-hint is-error';
        }
        if (emailInput) emailInput.focus();
        return;
      }

      if (heroFeedback) {
        heroFeedback.textContent = 'Email captured — finish your project brief in the studio modal.';
        heroFeedback.className = 'form-hint is-success';
      }
      heroForm.reset();
      openInquiryStudio({ email });
    });
  }

  // Initialize saved briefs indicator on load
  updateSavedCounters();
})();
