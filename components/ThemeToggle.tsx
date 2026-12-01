'use client';

import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { themeStorageKey } from './theme';

export default function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === 'light');
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    setLight(next === 'light');
    try { localStorage.setItem(themeStorageKey, next); } catch { /* The theme still applies for this page. */ }
  }

  return <button type="button" className="theme-toggle" aria-label="Light theme" aria-pressed={light}
    title={light ? 'Switch to dark theme' : 'Switch to light theme'} onClick={toggleTheme}>
    <Sun className="theme-sun" size={19} strokeWidth={1.55} aria-hidden="true" />
    <Moon className="theme-moon" size={19} strokeWidth={1.55} aria-hidden="true" />
  </button>;
}
