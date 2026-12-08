(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  const form = document.getElementById('cf');
  const fstatus = document.getElementById('fstatus');

  // 1. Theme toggle (persists choice, otherwise follows OS preference)
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const current = root.getAttribute('data-theme') || (prefersDark ? 'dark' : 'light');
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  // 2. Mobile hamburger menu
  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    menu.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => {
        if (menu.classList.contains('open')) {
          menu.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
          burger.setAttribute('aria-label', 'Open menu');
        }
      });
    });
  }

  // 3. More projects toggle
  const cardsGrid = document.getElementById('cards');
  const moreBtn = document.getElementById('moreBtn');
  const extraProjects = document.querySelectorAll('.extra-project');

  if (moreBtn && cardsGrid && extraProjects.length > 0) {
    moreBtn.addEventListener('click', () => {
      const expanded = moreBtn.getAttribute('aria-expanded') === 'true';
      const nextExpanded = !expanded;

      extraProjects.forEach((card) => {
        card.hidden = !nextExpanded;
      });
      cardsGrid.classList.toggle('expanded', nextExpanded);
      moreBtn.setAttribute('aria-expanded', String(nextExpanded));
      moreBtn.textContent = nextExpanded ? 'View fewer projects' : 'More Projects';
    });
  }

  // 4. Resume summary modal
  const resumeModal = document.getElementById('resumeModal');
  const rmClose = document.getElementById('rmClose');
  const printBtn = document.getElementById('printPortfolioBtn');

  ['openResumeNav', 'openResumeHero'].forEach((id) => {
    const trigger = document.getElementById(id);
    if (trigger && resumeModal) {
      trigger.addEventListener('click', () => resumeModal.showModal());
    }
  });

  if (rmClose && resumeModal) {
    rmClose.addEventListener('click', () => resumeModal.close());
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) resumeModal.close();
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      if (resumeModal && resumeModal.open) resumeModal.close();
      window.print();
    });
  }

  // 4. Contact form validation + mailto composer
  if (form && fstatus) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cn').value.trim();
      const email = document.getElementById('ce').value.trim();
      const message = document.getElementById('cm').value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailValid || !message) {
        fstatus.classList.add('error');
        fstatus.textContent = 'Please fill in your name, a valid email, and a message.';
        return;
      }

      fstatus.classList.remove('error');
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      fstatus.textContent = 'Opening your email app with this message ready to send to Varun.';
      window.location.href = `mailto:varunsaiupputuri@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
