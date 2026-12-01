export const themeStorageKey = 'mohan-glass-theme';

export const initializeTheme = `document.documentElement.classList.add('m-enter');
try {
  if (localStorage.getItem('${themeStorageKey}') === 'light') document.documentElement.dataset.theme = 'light';
} catch {}`;
