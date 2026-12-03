(function () {
  'use strict';

  // ---------- Theme ----------
  const THEME_KEY = 'oop-theme';
  const root = document.documentElement;
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    localStorage.setItem(THEME_KEY, t);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = t === 'dark' ? '☀️' : '🌙';
  }
  const saved = localStorage.getItem(THEME_KEY) || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(saved);
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('themeToggle');
    if (btn) btn.addEventListener('click', () => {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });

    // ---------- Mobile sidebar ----------
    const toggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    if (toggle && sidebar) {
      toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
      document.addEventListener('click', (e) => {
        if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target !== toggle) {
          sidebar.classList.remove('open');
        }
      });
    }

    // ---------- Copy buttons ----------
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pre = btn.closest('.code-block').querySelector('pre code');
        navigator.clipboard.writeText(pre.innerText).then(() => {
          const old = btn.textContent;
          btn.textContent = 'Copied!';
          setTimeout(() => (btn.textContent = old), 1500);
        });
      });
    });

    // ---------- MCQ reveal ----------
    document.querySelectorAll('.mcq').forEach((mcq) => {
      const opts = mcq.querySelectorAll('.mcq-opt li');
      const ans = mcq.querySelector('.mcq-answer');
      const btn = mcq.querySelector('.mcq-btn');
      opts.forEach((li) => {
        li.addEventListener('click', () => {
          opts.forEach((o) => o.classList.remove('correct', 'wrong'));
          if (li.dataset.correct === 'true') li.classList.add('correct');
          else li.classList.add('wrong');
          // mark the correct one too
          opts.forEach((o) => { if (o.dataset.correct === 'true') o.classList.add('correct'); });
          if (ans) ans.classList.add('show');
        });
      });
      if (btn && ans) btn.addEventListener('click', () => ans.classList.toggle('show'));
    });

    // ---------- TOC active link ----------
    const tocLinks = document.querySelectorAll('.toc a');
    const sections = [...document.querySelectorAll('h2[id], h3[id]')];
    if (tocLinks.length && sections.length) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            tocLinks.forEach((l) => l.classList.remove('active'));
            const link = document.querySelector(`.toc a[href="#${e.target.id}"]`);
            if (link) link.classList.add('active');
          }
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      sections.forEach((s) => obs.observe(s));
    }
  });
})();
