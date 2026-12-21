import { useState, type RefObject } from 'react';
import type { Theme } from '../hooks/useTheme';
import { Icon } from './Icon';
import { StoryScene, type Scene } from './StoryScene';
import styles from './Workspace.module.css';

interface WorkspaceProps {
  monitor: RefObject<HTMLButtonElement | null>;
  theme: Theme;
  onToggleTheme: () => void;
  onSearch: () => void;
  scene?: Scene;
  onScreenClick: () => void;
  screenLabel: string;
}

function Greeting() {
  return (
    <span className={styles.greeting} aria-hidden="true">
      <svg className={styles.robot} viewBox="0 0 44 32" shapeRendering="crispEdges">
        <path fill="#d5c6ff" d="M19 1h4v3h-1v3h-2V4h-1zM10 6h22v2h2v2h2v12h-2v2H8v-2H6V10h2V8h2z" />
        <path fill="#9c79f7" d="M4 12h3v8H4zM35 12h3v8h-3zM8 22h26v2h-2v2H10v-2H8zM12 27h18v2h2v2H10v-2h2z" />
        <path fill="#fff8ed" d="M11 7h19v1H11zM8 10h2v2H8zM13 27h16v2H13z" />
        <rect x="10" y="11" width="22" height="11" rx="3" fill="#231943" />
        <path className={styles.eyes} fill="#8effea" d="M14 14h2v4h-2zM26 14h2v4h-2z" />
        <path fill="#8effea" d="M18 17h1v1h4v-1h1v2h-1v1h-4v-1h-1z" />
        <path fill="#ff99bd" d="M12 18h3v1h-3zM27 18h3v1h-3z" />
        <path fill="#ffca61" d="M19 0h4v4h-4z" />
        <path className={styles.hand} fill="#e9ddff" d="M37 29v-2h-1v-5h2v2h1v-6h2v5h1v-3h2v7h-2v2z" />
      </svg>
      <span className={styles.hello}>Hello, world!</span>
      <span className={styles.play}><Icon name="play" /> Play my story</span>
      <i /><i /><i /><i />
    </span>
  );
}

export function Workspace({ monitor, theme, onToggleTheme, onSearch, scene, onScreenClick, screenLabel }: WorkspaceProps) {
  const [coffee, setCoffee] = useState(0);
  const lampLabel = theme === 'dark' ? 'Bring back daylight' : 'Turn on the desk lamp';

  return (
    <div className={styles.desk}>
      <img
        src="/workspace/day.webp"
        className={styles.day}
        alt="Illustrated desk looking out at the Golden Gate Bridge"
        width={1402}
        height={1122}
        fetchPriority={theme === 'light' ? 'high' : 'low'}
        draggable={false}
      />
      <img
        src="/workspace/night.webp"
        className={styles.night}
        alt=""
        width={1402}
        height={1122}
        fetchPriority={theme === 'dark' ? 'high' : 'low'}
        draggable={false}
      />
      <span className={styles.light} aria-hidden="true" />
      <button
        ref={monitor}
        type="button"
        className={styles.screen}
        aria-label={screenLabel}
        onClick={onScreenClick}
      >
        {scene ? <StoryScene key={scene} scene={scene} /> : <Greeting />}
      </button>
      <button
        type="button"
        className={styles.lamp}
        aria-label={lampLabel}
        title={lampLabel}
        onClick={onToggleTheme}
      >
        <span className={styles.hint} aria-hidden="true">
          Try the lamp
          <svg viewBox="0 0 65 62" fill="none">
            <path d="M12 3Q57 11 35 57m-4-16 4 16 13-10" />
          </svg>
        </span>
      </button>
      <a href="#lab" aria-label="Open desk books to explore the AI/ML Lab" className={styles.books}>
        <span>AI/ML Lab <Icon name="arrowDown" size={14} /></span>
      </a>
      <button type="button" className={styles.keyboard} onClick={onSearch} aria-label="Open command palette from keyboard">
        <span>Search <Icon name="search" size={14} /></span>
      </button>
      <a href="#playground" className={styles.mouse} aria-label="Open UI Playground from mouse">
        <span>Playground <Icon name="arrowDown" size={14} /></span>
      </a>
      <a
        href="#projects"
        aria-label="Open sketchbook to see projects"
        className={styles.sketchbook}
      >
        <span>Projects <Icon name="arrowDown" size={14} /></span>
      </a>
      <button
        type="button"
        className={styles.mug}
        title="Coffee break"
        aria-label="Send a coffee heart"
        onClick={() => setCoffee((count) => count && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : count + 1)}
      >
        <svg className={styles.steam} viewBox="0 0 60 55" aria-hidden="true">
          <path d="M13 52C29 32 1 27 13 9" />
          <path d="M29 51C43 36 14 24 31 2" />
          <path d="M44 52C59 35 36 26 46 11" />
        </svg>
        {coffee > 0 && (
          <svg
            className={styles.heart}
            key={coffee}
            viewBox="0 0 13 12"
            aria-hidden="true"
            onAnimationEnd={() => setCoffee(0)}
          >
            <path fill="#ff719c" stroke="#702348" strokeWidth=".6" d="M1 2h2V1h2v1h1v1h1V2h1V1h2v1h2v4h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
