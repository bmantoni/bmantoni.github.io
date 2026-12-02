(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'blog-theme';

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
  } catch {
    // The toggle still works for this page when storage is unavailable.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    const isDark = () => (root.dataset.theme ?? (system.matches ? 'dark' : 'light')) === 'dark';
    const syncToggle = () => toggle.setAttribute('aria-pressed', String(isDark()));

    syncToggle();
    toggle.hidden = false;
    system.addEventListener('change', syncToggle);

    toggle.addEventListener('click', () => {
      root.dataset.theme = isDark() ? 'light' : 'dark';
      syncToggle();
      try {
        localStorage.setItem(storageKey, root.dataset.theme);
      } catch {
        // Keep applying the chosen theme to the current page.
      }
    });
  });
})();
