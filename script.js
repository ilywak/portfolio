document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Progress Bar
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress-container';
  progressBar.innerHTML = '<div class="scroll-progress-bar" id="scrollProgressBar"></div>';
  document.body.prepend(progressBar);

  const scrollProgressBar = document.getElementById('scrollProgressBar');
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    if (scrollProgressBar) {
      scrollProgressBar.style.width = progress + '%';
    }
  });

  // 2. Dark Mode Toggle
  const themeToggleBtn = document.getElementById('themeToggle');
  const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

  // Initialize theme
  const currentTheme = localStorage.getItem('theme') || (prefersDarkScheme.matches ? 'dark' : 'light');
  if (currentTheme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
  }

  // Toggle theme on click
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      let theme = 'light';
      if (document.body.getAttribute('data-theme') !== 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        theme = 'dark';
      } else {
        document.body.removeAttribute('data-theme');
      }
      localStorage.setItem('theme', theme);
    });
  }

  // 3. Intersection Observer for Scroll Animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Add 'fade-up' class to elements we want to animate
  const elementsToAnimate = document.querySelectorAll('.hero-grid > div, .section-head, .stat-item, .skill-card, .tl-item, .project-card, .mini-card, .lang-card, .contact-box');
  elementsToAnimate.forEach(el => {
    el.classList.add('fade-up');
    observer.observe(el);
  });

  // 4. Typewriter Terminal Effect (Original Logic)
  const lines = [
    { p: '$ whoami', o: 'ilyas_wakrim — étudiant en développement digital' },
    { p: '$ cat competences.txt', o: 'Frontend → HTML5 · CSS3 · JS · React\\nBackend  → PHP · Laravel · Python · MySQL' },
    { p: '$ echo $STATUS', o: "à la recherche d'un stage 🔍" }
  ];

  const termBody = document.getElementById('termBody');
  if (termBody) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function renderStatic() {
      termBody.innerHTML = lines.map(l =>
        `<p class="term-line"><span class="prompt">${l.p}</span></p><p class="term-line"><span class="out">${l.o.replace(/\\n/g, '<br>')}</span></p>`
      ).join('');
    }

    async function typeLine(el, text, speed) {
      for (let i = 0; i <= text.length; i++) {
        el.innerHTML = text.slice(0, i).replace(/\\n/g, '<br>') + '<span class="caret"></span>';
        await new Promise(r => setTimeout(r, speed));
      }
      el.innerHTML = text.replace(/\\n/g, '<br>');
    }

    async function runTerminal() {
      termBody.innerHTML = '';
      for (const line of lines) {
        const pEl = document.createElement('p');
        pEl.className = 'term-line';
        const promptSpan = document.createElement('span');
        promptSpan.className = 'prompt';
        pEl.appendChild(promptSpan);
        termBody.appendChild(pEl);
        await typeLine(promptSpan, line.p, 35);
        await new Promise(r => setTimeout(r, 200));

        const oEl = document.createElement('p');
        oEl.className = 'term-line';
        const outSpan = document.createElement('span');
        outSpan.className = 'out';
        oEl.appendChild(outSpan);
        termBody.appendChild(oEl);
        await typeLine(outSpan, line.o.replace(/\\n/g, '\n'), 14);
        await new Promise(r => setTimeout(r, 500));
      }
    }

    if (reduceMotion) {
      renderStatic();
    } else {
      runTerminal();
    }
  }
});
