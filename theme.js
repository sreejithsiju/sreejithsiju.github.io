(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const key = 'siju-theme';
  let mode = 'system';
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') mode = saved;
  } catch {}
  function apply() {
    root.dataset.theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode;
    const button = document.querySelector('#theme-toggle');
    if (button) {
      const dark = root.dataset.theme === 'dark';
      const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.firstElementChild.textContent = dark ? '☀' : '☾';
      button.setAttribute('aria-label', label);
      button.title = label;
    }
    const reset = document.querySelector('#theme-reset');
    if (reset) reset.hidden = mode === 'system';
  }
  function choose(value) {
    mode = value;
    try { localStorage.setItem(key, value); } catch {}
    apply();
  }
  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('#theme-toggle').onclick = () => choose(root.dataset.theme === 'dark' ? 'light' : 'dark');
    document.querySelector('#theme-reset').onclick = () => choose('system');
    apply();
  });
})();
