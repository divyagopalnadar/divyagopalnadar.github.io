import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../content/navigation';
import type { Theme } from '../hooks/useTheme';
import { Icon } from './Icon';
import styles from './SiteHeader.module.css';

interface SiteHeaderProps {
  name: string;
  theme: Theme;
  onToggleTheme: () => void;
  onSearch: () => void;
}

export function SiteHeader({ name, theme, onToggleTheme, onSearch }: SiteHeaderProps) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('top');
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id));
    const update = () => {
      const threshold = (header.current?.offsetHeight ?? 0) + window.innerHeight * 0.15;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const section = sections.findLast((item) => item && item.getBoundingClientRect().top <= threshold);
      setActive(atEnd ? 'contact' : section?.id ?? 'top');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [menuOpen]);

  return (
    <header
      ref={header}
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className={`container ${styles.inner}`}>
        <a
          href="#top"
          className={styles.brand}
          aria-label={`${name} home`}
          onClick={() => setMenuOpen(false)}
        >
          {name.split(' ').map((part) => part[0]).join('')}<span>.</span>
        </a>

        <nav aria-label="Primary" className={styles.nav}>
          <button
            ref={menuButton}
            type="button"
            className={styles.menuButton}
            aria-controls="site-links"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={21} />
          </button>
          <ul id="site-links" role="list" className={styles.links} data-open={menuOpen}>
            {NAV_ITEMS.filter(({ id }) => id !== 'contact').map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={styles.link}
                  aria-current={active === item.id ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className={styles.search}
            onClick={onSearch}
            aria-label="Open command palette"
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+k Control+k"
            title="Search portfolio (⌘ K or Ctrl K)"
          >
            <Icon name="search" size={17} /><kbd>⌘ K</kbd>
          </button>
          <button
            type="button"
            className={styles.themeToggle}
            onClick={onToggleTheme}
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme} theme`}
          >
            <Icon key={theme} name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
          </button>
          <a
            href="#contact"
            className={styles.contact}
            aria-current={active === 'contact' ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Contact <Icon name="arrowUpRight" size={19} />
          </a>
        </nav>
      </div>
    </header>
  );
}
