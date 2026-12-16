import React from 'react';
import { useTheme } from '../hooks/useTheme';

interface ThemeSwitchProps {
  theme?: 'light' | 'dark';
  onToggle?: () => void;
}

export const ThemeSwitch: React.FC<ThemeSwitchProps> = ({ theme: propTheme, onToggle }) => {
  // useTheme() { dark, toggle } return karta hai
  const hook = useTheme();
  const currentTheme = propTheme ?? (hook?.dark ? 'dark' : 'light');
  const handleToggle = onToggle ?? hook?.toggle;

  const isDark = currentTheme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      onClick={handleToggle}
      className={`ec-theme-switch ${isDark ? 'is-dark' : 'is-light'}`}
    >
      {/* Background Static Icons (Inactive State) */}
      <span className="ec-track-icon ec-track-sun" aria-hidden="true">
        {/* Outline Sun */}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      </span>

      <span className="ec-track-icon ec-track-moon" aria-hidden="true">
        {/* Outline Moon */}
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      </span>

      {/* Liquid Glass Sliding Thumb */}
      <span className="ec-thumb">
        <span className="ec-thumb-specular" />
        {isDark ? (
          /* Solid Moon in Dark Mode */
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="ec-active-icon">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        ) : (
          /* Solid Sun in Light Mode */
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="ec-active-icon">
            <circle cx="12" cy="12" r="4.5" stroke="none" />
            <path d="M12 2.5v2M12 19.5v2M5.28 5.28l1.42 1.42M17.3 17.3l1.42 1.42M2.5 12h2M19.5 12h2M6.7 17.3l-1.42 1.42M18.72 5.28l-1.42 1.42" />
          </svg>
        )}
      </span>
    </button>
  );
};