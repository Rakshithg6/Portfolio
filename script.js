/* ============================================================
   Rakshith G — Portfolio interactions + data
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- Icon helpers ---------------- */
  function svg(paths, cls) {
    return `<svg class="${cls || 'ico'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" `
         + `stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  }
  const ICON = {
    code:     '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    layers:   '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    server:   '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
    layout:   '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    zap:      '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    cloud:    '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
    tool:     '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    users:    '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    search:   '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    dollar:   '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    message:  '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    github:   '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>'
  };
  const SI = s => `https://cdn.simpleicons.org/${s}`;

  /* ---------------- DATA ---------------- */
  const SKILLS = [
    { head: 'languages', ic: 'code', items: [
      { t: 'Java', slug: 'openjdk/ffffff' }, { t: 'Python', slug: 'python' },
      { t: 'JavaScript', slug: 'javascript' }, { t: 'TypeScript', slug: 'typescript' }
    ]},
    { head: 'data structures & algorithms', ic: 'layers', items: [
      { t: 'Arrays' }, { t: 'Strings' }, { t: 'Linked Lists' }, { t: 'Stacks' }, { t: 'Queues' },
      { t: 'Hashing' }, { t: 'Trees' }, { t: 'Graphs' }, { t: 'Recursion' }, { t: 'Sorting' },
      { t: 'Searching' }, { t: 'Time & Space Complexity' }, { t: 'Problem Solving' }
    ]},
    { head: 'backend & frameworks', ic: 'server', items: [
      { t: 'FastAPI', slug: 'fastapi' }, { t: 'Django', slug: 'django/44B78B' },
      { t: 'Node.js', slug: 'nodedotjs' }, { t: 'Express', slug: 'express/ffffff' }
    ]},
    { head: 'frontend', ic: 'layout', items: [
      { t: 'React', slug: 'react' }, { t: 'HTML5', slug: 'html5' }, { t: 'CSS3', slug: 'css' }
    ]},
    { head: 'databases', ic: 'database', items: [
      { t: 'MySQL', slug: 'mysql' }, { t: 'MongoDB', slug: 'mongodb' }, { t: 'MongoDB Atlas', slug: 'mongodb' }
    ]},
    { head: 'ai / ml', ic: 'zap', items: [
      { t: 'Scikit-learn', slug: 'scikitlearn' }, { t: 'TensorFlow', slug: 'tensorflow' },
      { t: 'OpenCV', slug: 'opencv' }, { t: 'LangChain', slug: 'langchain' }, { t: 'LangGraph', slug: 'langchain' },
      { t: 'NLP' }, { t: 'LLMs' }, { t: 'RAG' }, { t: 'FAISS' }
    ]},
    { head: 'cloud / devops', ic: 'cloud', items: [
      { t: 'Docker', slug: 'docker' }, { t: 'GCP', slug: 'googlecloud' },
      { t: 'Azure', slug: 'microsoftazure' },
      { t: 'Vercel', slug: 'vercel/ffffff' }, { t: 'Render', slug: 'render/ffffff' }
    ]},
    { head: 'tools & os', ic: 'tool', items: [
      { t: 'Git', slug: 'git' }, { t: 'GitHub', slug: 'github/ffffff' },
      { t: 'Arduino', slug: 'arduino' }, { t: 'Linux / Unix', slug: 'linux' }, { t: 'Windows' }
    ]}
  ];

  // domain -> real logo via favicon service; no domain -> monogram tile
  const EXPERIENCE = [
    {
      role: 'Analyst', at: 'EY (FAAS)', date: 'Mar 2026 – Oct 2026',
      meta: 'Full-time · Client-facing', mono: 'EY', logo: 'assets/ey-logo.webp',
      tint: '#ffe600', tint2: '#ffb800',
      points: [
        'Worked on the Doctor Payout POC for a healthcare client, helping build onboarding and payout-related workflows on the Health Care platform.',
        'Contributed to the Jewellery Analyzer engagement, working on data analysis and reporting features for the client.',
        'Picked up hands-on experience with React and Node.js in a live client setting, along with better Git practices.'
      ]
    },
    {
      role: 'Science Communicator', at: 'PARAM Innovation', date: 'Jul 2025 – Apr 2026',
      meta: 'Part-time · Weekends', mono: 'P', logo: 'assets/param-logo.webp',
      tint: '#35d6ff', tint2: '#38f7a5',
      points: [
        'Explained complex scientific and engineering concepts through live demonstrations and innovation exhibits.',
        'Translated technical research into clear, structured insights, strengthening public understanding of applied technology.'
      ]
    },
    {
      role: 'Freelance Software Developer', at: 'Independent', date: 'May 2025 – Aug 2025',
      meta: 'Freelance', mono: 'FS', domain: '',
      tint: '#b48cff', tint2: '#35d6ff',
      points: [
        'Developed and integrated AI-driven tools using Python, JavaScript and modern ML frameworks to automate business workflows.',
        'Designed and managed scalable backend services and databases, ensuring efficient data processing and system reliability.'
      ]
    },
    {
      role: 'Artificial Intelligence Engineer Intern', at: 'Excentrix Ventures Pvt. Ltd.', date: 'Oct 2024 – Jan 2025',
      meta: 'Internship', mono: 'EX', logo: 'assets/excentrix-logo.jpg',
      tint: '#38f7a5', tint2: '#ffcf5c',
      points: [
        'Designed and deployed ML pipelines to automate workflows and improve predictive analytics using Python, Scikit-learn and TensorFlow.',
        'Built LLM-powered backend services using LangChain and database integration, enabling scalable, context-aware responses.',
        'Engineered a conversational AI system with efficient query handling and NLP techniques, improving accuracy.'
      ]
    }
  ];

  const PROJECTS = [
    {
      name: 'JobPilot — Automated Job Discovery & Ranking (n8n)', icon: 'search',
      points: [
        'Built a self-hosted job discovery and ranking platform on n8n, Docker, PostgreSQL and Telegram, aggregating software engineering and AI roles across Europe, Germany, the US and remote markets.',
        'Implemented idempotent job ingestion and deduplication using SHA-256 fingerprints, PostgreSQL unique constraints and ON CONFLICT DO NOTHING, preventing duplicate listings across multiple sources.',
        'Developed an explainable 0–100 scoring system — skills, title relevance, location, remote eligibility, recency and negative signals — with regional rankings, IMAP alert ingestion from LinkedIn, Indeed and Naukri, and automated Telegram notifications with direct application links.'
      ],
      stack: [
        { t: 'n8n', slug: 'n8n' }, { t: 'Docker', slug: 'docker' },
        { t: 'PostgreSQL', slug: 'postgresql' }, { t: 'Telegram', slug: 'telegram' },
        { t: 'IMAP' }, { t: 'TypeScript' }
      ]
    },
    {
      name: 'Job-Hunter Multi-Agent', icon: 'users',
      points: [
        'Designed a 6-agent job-search pipeline in Node.js running on Discord, each agent owning a single responsibility and sharing state via JSON — orchestration instead of one giant prompt.',
        'Integrated 3 job-search APIs (JSearch, SerpAPI, Hunter.io) and verified postings against 3 ATS platforms (Greenhouse, Lever, Ashby) using company-name normalization and cross-source deduplication.',
        'Automated Puppeteer-based resume PDF generation, URL-encoded outreach generation, and atomic-write JSON persistence for zero-corruption application tracking.'
      ],
      stack: [
        { t: 'Node.js', slug: 'nodedotjs' }, { t: 'Discord', slug: 'discord' },
        { t: 'SerpAPI' }, { t: 'Hunter.io' }, { t: 'Greenhouse', slug: 'greenhouse' },
        { t: 'Puppeteer', slug: 'puppeteer' }
      ]
    },
    {
      name: 'AI-Powered Recruitment Platform', icon: 'users',
      points: [
        'Built a scalable end-to-end system automating resume screening, interview scheduling, and candidate shortlisting.',
        'Implemented LLM-based question generation and NLP-driven resume analysis, improving job–candidate matching accuracy.'
      ],
      stack: [
        { t: 'React', slug: 'react' }, { t: 'Node.js', slug: 'nodedotjs' }, { t: 'Express', slug: 'express/ffffff' },
        { t: 'Gemini API', slug: 'googlegemini' }, { t: 'MongoDB', slug: 'mongodb' },
        { t: 'Docker', slug: 'docker' }, { t: 'GCP', slug: 'googlecloud' }
      ]
    },
    {
      name: 'Job Recommendation Agent (RAG)', icon: 'search',
      points: [
        'Developed a Retrieval-Augmented Generation (RAG) engine for personalized job recommendations using semantic search.',
        'Optimized data retrieval and response pipelines for low latency and high relevance.'
      ],
      stack: [
        { t: 'FastAPI', slug: 'fastapi' }, { t: 'Streamlit', slug: 'streamlit' },
        { t: 'LangChain', slug: 'langchain' }, { t: 'Gemini API', slug: 'googlegemini' },
        { t: 'MongoDB', slug: 'mongodb' }, { t: 'Google Search', slug: 'google' }
      ]
    },
    {
      name: 'Personal Finance Analyzer Tool', icon: 'dollar',
      points: [
        'Built a secure full-stack web app for real-time income/expense tracking with smart categorization and interactive charts.',
        'Implemented scalable REST APIs, optimized database queries, plus features like goal setting and downloadable reports.'
      ],
      stack: [
        { t: 'React (Vite)', slug: 'react' }, { t: 'TypeScript', slug: 'typescript' },
        { t: 'Node.js', slug: 'nodedotjs' }, { t: 'FastAPI', slug: 'fastapi' }, { t: 'MongoDB', slug: 'mongodb' }
      ]
    },
    {
      name: 'Heart Failure Detection via Explainable AI', icon: 'activity',
      points: [
        'Built an ML model to detect heart failure from clinical data, presented at ICATECS-2024.',
        'Applied explainability techniques so predictions are interpretable and clinically actionable — not a black box.'
      ],
      stack: [
        { t: 'Python', slug: 'python' }, { t: 'TensorFlow', slug: 'tensorflow' },
        { t: 'Scikit-learn', slug: 'scikitlearn' }, { t: 'OpenCV', slug: 'opencv' }, { t: 'Explainable AI' }
      ]
    },
    {
      name: 'Conversational AI Assistant', icon: 'message',
      points: [
        'Engineered a conversational AI system with LLM-powered backend services and efficient query handling.',
        'Integrated NLP techniques and a database layer to enable scalable, context-aware responses.'
      ],
      stack: [
        { t: 'Python', slug: 'python' }, { t: 'FastAPI', slug: 'fastapi' },
        { t: 'LangChain', slug: 'langchain' }, { t: 'MongoDB', slug: 'mongodb' }, { t: 'NLP' }
      ]
    }
  ];

  // Coding profiles — replace handles/urls with your real ones
  const PROFILES = [
    {
      name: 'GitHub', slug: 'github/ffffff', handle: '@Rakshithg6',
      url: 'https://github.com/Rakshithg6'
    },
    {
      name: 'TUF (takeUforward)',
      icon: 'https://www.google.com/s2/favicons?domain=takeuforward.org&sz=128',
      fb: 'T', handle: '@rakshithg61', url: 'https://takeuforward.org/profile/rakshithg61'
    }
  ];

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }
  const repo = 'https://github.com/Rakshithg6';

  /* ---------------- Cal.com booking ----------------
     Public profile link. Event buttons switch between CAL_DEFAULT_EVENT
     and the slugs declared on the [data-cal-event] buttons. */
  const CAL_URL = 'https://cal.com/rakshith-g-wkofxm';
  const CAL_DEFAULT_EVENT = '30min';

  (function initBooking() {
    const nodes = document.querySelectorAll('[data-cal]');
    if (!nodes.length) return;
    if (!CAL_URL) { nodes.forEach(n => n.remove()); return; }

    const base = CAL_URL.replace(/[?#].*$/, '').replace(/\/+$/, '');
    const calBase = base.replace(/^https?:\/\/[^/]+\/?/i, '') || base;
    const linkFor = slug => calBase + (slug ? '/' + slug : '');
    let activeSlug = CAL_DEFAULT_EVENT;

    const toggle = document.getElementById('calToggle');
    const panel = document.getElementById('calPanel');
    const embed = document.getElementById('calInline');
    const openLink = document.getElementById('calOpen');
    const eventButtons = document.querySelectorAll('[data-cal-event]');
    let started = false;

    if (!toggle || !panel || !embed) return;
    nodes.forEach(n => n.removeAttribute('hidden'));
    if (openLink) openLink.href = base + (activeSlug ? '/' + activeSlug : '');

    const showFallback = () => {
      embed.innerHTML = '<p class="booking__fallback">Calendar could not load. '
        + '<a href="' + base + (activeSlug ? '/' + activeSlug : '') + '" target="_blank" rel="noopener">Open it on Cal.com</a>.</p>';
    };

    function renderCal() {
      if (openLink) openLink.href = base + (activeSlug ? '/' + activeSlug : '');
      embed.innerHTML = '';
      window.Cal('inline', {
        elementOrSelector: '#calInline',
        calLink: linkFor(activeSlug),
        config: { layout: 'month_view', theme: 'dark' }
      });
    }

    function startEmbed() {
      if (started) return;
      started = true;

      // Cal.com embed stub (official snippet, inlined so the script loads lazily).
      (function (C, A, L) {
        const push = (a, ar) => { a.q.push(ar); };
        const doc = C.document;
        C.Cal = C.Cal || function () {
          const cal = C.Cal;
          const ar = arguments;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            doc.head.appendChild(doc.createElement('script')).src = A;
            cal.loaded = true;
          }
          if (ar[0] === L) {
            const api = function () { push(api, arguments); };
            const namespace = ar[1];
            api.q = api.q || [];
            if (typeof namespace === 'string') {
              cal.ns[namespace] = cal.ns[namespace] || api;
              push(cal.ns[namespace], ar);
              push(cal, ['initNamespace', namespace]);
            } else push(cal, ar);
            return;
          }
          push(cal, ar);
        };
      })(window, 'https://app.cal.com/embed/embed.js', 'init');

      try {
        window.Cal('init', { origin: 'https://app.cal.com' });
        window.Cal('ui', {
          theme: 'dark',
          layout: 'month_view',
          hideEventTypeDetails: false,
          cssVarsPerTheme: { dark: { 'cal-brand': '#38f7a5' } }
        });
        renderCal();
      } catch (err) {
        showFallback();
        return;
      }

      const script = document.querySelector('script[src="https://app.cal.com/embed/embed.js"]');
      if (script) script.addEventListener('error', showFallback);
    }

    eventButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const slug = btn.dataset.calEvent;
        if (!slug || slug === activeSlug) return;
        activeSlug = slug;
        eventButtons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        if (started) renderCal();
      });
    });

    const booking = document.getElementById('booking');

    function scrollToBooking() {
      (booking || panel).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function openBooking(scrollToPanel) {
      if (panel.hidden) {
        panel.hidden = false;
        toggle.setAttribute('aria-expanded', 'true');
        toggle.classList.add('is-open');
        startEmbed();
      }
      if (scrollToPanel) setTimeout(scrollToBooking, 60);
    }

    function closeBooking() {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.classList.remove('is-open');
    }

    toggle.addEventListener('click', () => {
      panel.hidden ? openBooking(false) : closeBooking();
    });

    document.querySelectorAll('[data-cal-open]').forEach(el => {
      el.addEventListener('click', e => { e.preventDefault(); openBooking(true); });
    });
  })();



  function tagHTML(item) {
    let iconSrc = item.slug ? SI(item.slug) : '';
    if (item.t === 'Azure') iconSrc = 'https://api.iconify.design/logos/microsoft-azure.svg';
    const ic = iconSrc
      ? `<img class="tag__ic" src="${iconSrc}" alt="" loading="lazy" onerror="this.remove()">`
      : '';
    return `<span class="tag">${ic}${esc(item.t)}</span>`;
  }

  function logoHTML(job) {
    const fail = "this.style.display='none';this.parentElement.classList.add('logo--mono')";
    const src = job.logo
      ? job.logo
      : (job.domain ? `https://www.google.com/s2/favicons?domain=${job.domain}&sz=128` : '');
    if (src) {
      return `<span class="logo" style="--tint:${job.tint};--tint2:${job.tint2}">
        <img class="logo__img" src="${src}" alt="${esc(job.at)} logo" loading="lazy" onerror="${fail}">
        <span class="logo__mono">${esc(job.mono)}</span>
      </span>`;
    }
    return `<span class="logo logo--mono" style="--tint:${job.tint};--tint2:${job.tint2}">
      <span class="logo__mono">${esc(job.mono)}</span>
    </span>`;
  }

  /* ---------------- RENDER ---------------- */

  const skillsGrid = document.getElementById('skillsGrid');
  if (skillsGrid) {
    skillsGrid.innerHTML = SKILLS.map((g, i) => `
      <div class="skill-card reveal" data-reveal style="transition-delay:${i * 35}ms">
        <div class="skill-card__head">${svg(ICON[g.ic], 'ico')} ${esc(g.head)}</div>
        <div class="tags">${g.items.map(tagHTML).join('')}</div>
      </div>`).join('');
  }

  const timeline = document.getElementById('timeline');
  if (timeline) {
    timeline.innerHTML = EXPERIENCE.map((j, i) => `
      <div class="tl-item reveal" data-reveal style="transition-delay:${i * 55}ms">
        <div class="tl-item__head">
          ${logoHTML(j)}
          <div class="tl-item__titles">
            <div class="tl-item__role">${esc(j.role)} <span class="at">@</span> ${esc(j.at)}</div>
            <div class="tl-item__meta">${esc(j.meta)}</div>
          </div>
          <span class="tl-item__date">${esc(j.date)}</span>
        </div>
        <ul>${j.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>`).join('');
  }

  const projectsGrid = document.getElementById('projectsGrid');
  if (projectsGrid) {
    projectsGrid.innerHTML = PROJECTS.map((p, i) => `
      <article class="project reveal" data-reveal style="transition-delay:${i * 55}ms">
        <div class="project__head">
          <span class="project__mark">${svg(ICON[p.icon], 'ico')}</span>
          <span class="project__name">${esc(p.name)}</span>
          <span class="project__num">0${i + 1}</span>
        </div>
        <ul class="project__desc">${p.points.map(pt => `<li>${esc(pt)}</li>`).join('')}</ul>
        <div class="project__stack">${p.stack.map(s => `
          <span class="chip">${s.slug ? `<img class="chip__ic" src="${SI(s.slug)}" alt="" loading="lazy" onerror="this.remove()">` : ''}${esc(s.t)}</span>`).join('')}
        </div>
        <div class="project__foot">
          <a class="project__link" href="${repo}" target="_blank" rel="noopener">${svg(ICON.github, 'ico')} code</a>
          <a class="project__link" href="${repo}" target="_blank" rel="noopener">${svg(ICON.external, 'ico')} details</a>
        </div>
      </article>`).join('');
  }

  const profilesGrid = document.getElementById('profilesGrid');
  if (profilesGrid) {
    profilesGrid.innerHTML = PROFILES.map((p, i) => {
      const fb = p.fb || p.name.charAt(0);
      const src = p.slug ? SI(p.slug) : p.icon;
      return `
      <a class="profile reveal" data-reveal href="${p.url}" target="_blank" rel="noopener" style="transition-delay:${i * 45}ms">
        <span class="profile__ic">
          <img src="${src}" alt="${esc(p.name)}" loading="lazy"
               onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">
          <span class="profile__fb">${esc(fb)}</span>
        </span>
        <span class="profile__body">
          <span class="profile__name">${esc(p.name)}</span>
          <span class="profile__handle">${esc(p.handle)}</span>
        </span>
        <span class="profile__go">${svg(ICON.external, 'ico')}</span>
      </a>`;
    }).join('');
  }

  /* ---------------- Typing effect ---------------- */
  const ROLES = [
    'Software Engineer', 'Full-Stack Developer', 'AI / ML Engineer',
    'LLM & RAG Builder', 'Problem Solver'
  ];
  const typed = document.getElementById('typed');
  if (typed) {
    let r = 0, c = 0, deleting = false;
    (function tick() {
      const word = ROLES[r];
      c += deleting ? -1 : 1;
      typed.textContent = word.slice(0, c);
      let delay = deleting ? 40 : 85;
      if (!deleting && c === word.length) { delay = 1500; deleting = true; }
      else if (deleting && c === 0) { deleting = false; r = (r + 1) % ROLES.length; delay = 350; }
      setTimeout(tick, delay);
    })();
  }

  /* ---------------- Nav ---------------- */
  const nav = document.getElementById('nav');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  /* ---------------- Scroll progress + nav state ---------------- */
  const progress = document.getElementById('scrollProgress');
  function onScroll() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (progress) progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    if (nav) nav.classList.toggle('scrolled', h.scrollTop > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Reveal on scroll ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));

  /* ---------------- Count-up stats ---------------- */
  const counters = document.querySelectorAll('.stat__num[data-count]');
  if (counters.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.count, 10) || 0;
        const start = performance.now();
        (function step(t) {
          const p = Math.min((t - start) / 900, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        })(start);
        cio.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(c => cio.observe(c));
  }

  /* ---------------- Footer year ---------------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
