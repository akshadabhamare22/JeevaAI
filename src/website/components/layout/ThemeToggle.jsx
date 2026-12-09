import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';

// Shares the app's theme: toggles the `dark` class on <html> and stores it under "JeevaAI-theme",
// exactly like the dashboard does, so the website and the app always agree.
export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const toggle = () => {
    const next = !dark;
    const root = document.documentElement;
    root.classList.toggle('dark', next);
    root.style.colorScheme = next ? 'dark' : 'light';
    try { localStorage.setItem('JeevaAI-theme', next ? 'dark' : 'light'); } catch { /* storage unavailable */ }
    setDark(next);
  };
  return (
    <button id="tg" className="btn" onClick={toggle} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
