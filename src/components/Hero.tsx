import { useEffect, useRef, useState } from 'react';
import { story } from '../content/profile';
import type { Metric, Profile } from '../content/types';
import type { Theme } from '../hooks/useTheme';
import { Icon } from './Icon';
import { Workspace } from './Workspace';
import styles from './Hero.module.css';

interface HeroProps {
  profile: Profile;
  metrics: Metric[];
  theme: Theme;
  onToggleTheme: () => void;
  onSearch: () => void;
  onAsk: () => void;
}

function Introduction({ profile, onAsk }: Pick<HeroProps, 'profile' | 'onAsk'>) {
  return (
    <div className={styles.bio}>
      <p className={styles.status}>
        {profile.availability && (
          <span className={styles.availability}>{profile.availability}</span>
        )}
        <span className={styles.location}>
          <Icon name="pin" size={16} /> {profile.location}
        </span>
      </p>

      <h1 id="hero-heading" className={styles.title}>
        {profile.name}<span aria-hidden="true">.</span>
        <svg aria-hidden="true" viewBox="0 0 50 46" className={styles.rays}>
          <path d="M4 22Q7 11 7 4M16 29Q25 16 34 10M23 40Q34 36 46 37" />
        </svg>
      </h1>
      <p className={styles.role}>{profile.role}</p>
      <p className={styles.summary}>{profile.summary}</p>

      <div className={styles.actions}>
        <a className={`${styles.button} ${styles.primary}`} href="#work">
          View my work <Icon name="arrowDown" size={18} />
        </a>
        <a className={styles.button} href={`mailto:${profile.email}`}>
          <Icon name="mail" size={18} /> Get in touch
        </a>
        {profile.resumeUrl && (
          <a className={styles.button} href={profile.resumeUrl} download>
            <Icon name="download" /> Résumé
          </a>
        )}
      </div>
      <div className={styles.social}>
        <a href={profile.github} target="_blank" rel="noreferrer">
          <Icon name="github" size={21} /> GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <Icon name="linkedin" size={17} /> LinkedIn
        </a>
        <button type="button" onClick={onAsk} aria-haspopup="dialog">
          <Icon name="chat" size={18} /> Ask Divya
        </button>
      </div>
    </div>
  );
}

const motionQuery = '(prefers-reduced-motion: reduce)';

export function Hero({ profile, metrics, theme, onToggleTheme, onAsk, onSearch }: HeroProps) {
  const [index, setIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia(motionQuery).matches);
  const layout = useRef<HTMLDivElement>(null);
  const monitor = useRef<HTMLButtonElement>(null);
  const page = story[index];
  const last = index === story.length - 1;

  useEffect(() => {
    const query = window.matchMedia(motionQuery);
    const sync = () => {
      setReduced(query.matches);
      if (query.matches) setPlaying(false);
    };
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const element = layout.current;
    if (!element || !playing || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [playing]);

  function select(next: number, autoplay = false) {
    setIndex(next);
    setPlaying(autoplay && !reduced && next >= 0 && next < story.length - 1);
    if (next === -1) monitor.current?.focus({ preventScroll: true });
  }

  function start() {
    select(0, true);
    layout.current?.scrollIntoView?.({ block: 'nearest' });
  }

  return (
    <section id="top" className={styles.hero} aria-labelledby={page ? 'chapter-title' : 'hero-heading'}>
      <div className="container">
        <div
          ref={layout}
          className={styles.layout}
          data-story={!!page}
          onKeyDown={(event) => {
            if (!page) return;
            if (event.key === 'Escape') select(-1);
            if (event.key === 'ArrowLeft') select(index - 1);
            if (event.key === 'ArrowRight' && !last) select(index + 1);
          }}
        >
          <Introduction profile={profile} onAsk={onAsk} />
          {page && (
            <div className={styles.story}>
              <button className={styles.exit} type="button" onClick={() => select(-1)}>
                <Icon name="arrowLeft" size={17} /> Back to intro
              </button>
              <div className={styles.track} data-playing={playing}>
                {story.map((item, i) => (
                  <button
                    key={item.scene}
                    type="button"
                    aria-label={`Chapter ${i + 1}, ${item.title}`}
                    aria-current={i === index ? 'step' : undefined}
                    data-read={i < index || (i === index && (last || reduced))}
                    onClick={() => select(i)}
                    onAnimationEnd={() => {
                      if (playing && i === index) select(index + 1, true);
                    }}
                  />
                ))}
              </div>
              <div aria-live="polite" aria-atomic="true">
                <div className={styles.chapter} key={page.scene}>
                  <p>{page.chapter}</p>
                  <h1 id="chapter-title">{page.title}<span>.</span></h1>
                  <p className={styles.summary}>{page.text}</p>
                </div>
              </div>
              <div className={styles.controls}>
                <button
                  className={styles.button}
                  type="button"
                  aria-label="Previous chapter"
                  disabled={!index}
                  onClick={() => select(index - 1)}
                >
                  <Icon name="arrowLeft" />
                </button>
                {!last && !reduced && (
                  <button
                    type="button"
                    className={styles.button}
                    onClick={() => setPlaying(!playing)}
                    aria-label={playing ? 'Pause story' : 'Resume story'}
                  >
                    <Icon name={playing ? 'pause' : 'play'} />
                  </button>
                )}
                <button
                  type="button"
                  className={`${styles.button} ${styles.primary}`}
                  onClick={last ? start : () => select(index + 1)}
                >
                  {last ? 'Replay' : 'Next chapter'} <Icon name={last ? 'replay' : 'arrowRight'} />
                </button>
                {last && <a className={styles.projects} href="#projects">View projects</a>}
              </div>
            </div>
          )}
          <Workspace
            monitor={monitor}
            onSearch={onSearch}
            theme={theme}
            onToggleTheme={onToggleTheme}
            scene={page?.scene}
            onScreenClick={!page || last ? start : () => select(index + 1)}
            screenLabel={!page ? 'Play my story' : last ? 'Replay story' : 'Advance story'}
          />
        </div>

        <dl className={styles.metrics}>
          {metrics.map((metric) => (
            <div key={metric.label} className={styles.metric}>
              <dt className={styles.metricLabel}>{metric.label}</dt>
              <dd className={styles.metricValue}>
                {metric.value}<span>{metric.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
