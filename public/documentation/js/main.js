document.addEventListener('DOMContentLoaded', () => {
  const mobileNavBtn = document.getElementById('mobileNavBtn');
  const mobileNavPanel = document.getElementById('mobileNavPanel');
  const topNavLinks = Array.from(document.querySelectorAll('.top-nav-link'));
  const mainSections = Array.from(document.querySelectorAll('section[id]')).filter(
    (section) => section.id !== 'top'
  );
  const tocLinks = Array.from(document.querySelectorAll('.docs-toc-link'));
  const docCards = Array.from(document.querySelectorAll('[data-doc-card]'));
  const docSearch = document.getElementById('docSearch');

  // Footer copyright year
  const footerYear = document.getElementById('footerYear');
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  if (mobileNavBtn && mobileNavPanel) {
    mobileNavBtn.addEventListener('click', () => {
      const open = !mobileNavPanel.classList.contains('open');
      mobileNavPanel.classList.toggle('open', open);
      mobileNavBtn.setAttribute('aria-expanded', String(open));
    });

    mobileNavPanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNavPanel.classList.remove('open');
        mobileNavBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Top nav active underline on scroll / click (preserve static active on separate docs page)
  const hashNavLinks = topNavLinks.filter((link) => (link.getAttribute('href') || '').startsWith('#'));

  const setTopNavActive = (id) => {
    if (hashNavLinks.length === 0) return;
    const matchesAny = hashNavLinks.some((link) => link.getAttribute('href') === `#${id}`);
    if (!matchesAny) return;
    topNavLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  };

  hashNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = (link.getAttribute('href') || '').slice(1);
      if (targetId) setTopNavActive(targetId);
    });
  });

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setTopNavActive(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    mainSections.forEach((section) => sectionObserver.observe(section));

    // Documentation TOC scroll-spy
    const docObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const activeId = visible[0].target.id;
          tocLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
          });
        }
      },
      { rootMargin: '-96px 0px -60% 0px', threshold: [0.1, 0.35] }
    );

    docCards.forEach((card) => docObserver.observe(card));
  }

  // Filter documentation articles
  const docEmptyState = document.getElementById('docEmptyState');
  if (docSearch) {
    docSearch.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      let visibleCount = 0;
      docCards.forEach((card) => {
        const matches = !q || card.textContent.toLowerCase().includes(q);
        card.classList.toggle('is-hidden', !matches);
        if (matches) visibleCount += 1;
      });
      if (docEmptyState) {
        docEmptyState.classList.toggle('visible', visibleCount === 0);
      }
    });
  }

  // Copy code buttons
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const box = btn.closest('.code-box');
      const code = box ? box.querySelector('code') : null;
      if (!code) return;

      try {
        await navigator.clipboard.writeText(code.textContent || '');
        btn.classList.add('copied');
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.textContent = 'Copy';
        }, 1500);
      } catch {
        btn.textContent = 'Error';
        setTimeout(() => {
          btn.textContent = 'Copy';
        }, 1500);
      }
    });
  });
});
