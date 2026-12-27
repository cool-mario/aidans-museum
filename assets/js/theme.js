// Apply before first paint. The missing exhibit page follows the archive theme.
(() => {
  const key = 'aidans-museum-theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  // Preview links start in a chosen mode without changing the stored preference.
  const preview = new URLSearchParams(location.search).get('theme');
  const reviewing = preview === 'light' || preview === 'dark';
  if (reviewing) choice = preview;
  if (choice !== 'light' && choice !== 'dark') choice = null;

  function apply() {
    const theme = choice || (system.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    document.querySelector('#theme')?.setAttribute('aria-checked', String(theme === 'dark'));
  }
  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.querySelector('#theme')?.addEventListener('click', () => {
      choice = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      apply();
      if (reviewing) return;
      try { localStorage.setItem(key, choice); } catch {}
    });
  });
})();
