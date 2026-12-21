import { useRef, useState } from 'react';
import type { Project } from '../content/types';
import { Icon } from './Icon';
import { Tags } from './Tags';
import styles from './Projects.module.css';

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className={styles.links}>
      {project.links.map((link) => (
        <a key={link.href} href={link.href} className={styles.link} target="_blank" rel="noreferrer">
          <Icon name={link.label === 'Source' ? 'github' : 'arrowUpRight'} size={17} />
          {link.label}
          <span className="visually-hidden"> for {project.title} (opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}

export function Projects({ items }: { items: Project[] }) {
  const gallery = useRef<HTMLDialogElement>(null);
  const previews = items.filter(({ image }) => image);
  const [current, setCurrent] = useState(0);
  const active = previews[current];

  function move(direction: number) {
    setCurrent((index) => (index + direction + previews.length) % previews.length);
  }

  return (
    <>
      <ul role="list" className={styles.list}>
        {items.map((project) => (
          <li key={project.id}>
            <article
              id={`project-${project.id}`}
              className={`${styles.card} ${project.image ? '' : styles.compact}`}
              aria-labelledby={`${project.id}-title`}
            >
              {project.image && (
                <button
                  type="button"
                  className={styles.media}
                  aria-label={`Enlarge ${project.title} preview`}
                  aria-haspopup="dialog"
                  onClick={() => {
                    setCurrent(previews.indexOf(project));
                    gallery.current?.showModal();
                  }}
                >
                  <img
                    src={project.image.src}
                    alt={project.image.alt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                  />
                  <span><Icon name="expand" size={21} /></span>
                </button>
              )}
              <div className={styles.body}>
                <p className={styles.year}>{project.year}{project.context && ` · ${project.context}`}</p>
                <h3 id={`${project.id}-title`} className={styles.title}>{project.title}</h3>
                <p className={styles.summary}>{project.summary}</p>
                <Tags items={project.stack} label={`${project.title} tech stack`} />
                <details className={styles.notes}>
                  <summary>
                    <Icon name="code" /> Engineering notes
                    <span className="visually-hidden"> for {project.title}</span>
                    <Icon name="down" size={16} />
                  </summary>
                  <ul className={styles.highlights}>
                    {project.highlights.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </details>
                <ProjectLinks project={project} />
              </div>
            </article>
          </li>
        ))}
      </ul>
      <dialog
        className={styles.gallery}
        ref={gallery}
        aria-label="Project gallery"
        onClick={(event) => { if (event.target === gallery.current) gallery.current.close(); }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') move(1);
          if (event.key === 'ArrowLeft') move(-1);
        }}
      >
        {active?.image && (
          <div className={styles.viewer}>
            <div className={styles.top}>
              <p aria-live="polite">{active.title} <span>{current + 1} / {previews.length}</span></p>
              <button type="button" aria-label="Close preview" onClick={() => gallery.current?.close()}><Icon name="close" /></button>
            </div>
            <img src={active.image.src} alt={active.image.alt} width={1200} height={750} />
            <div className={styles.bottom}>
              <ProjectLinks project={active} />
              <div>
                <button type="button" aria-label="Previous project" onClick={() => move(-1)}><Icon name="arrowLeft" /></button>
                <button type="button" aria-label="Next project" onClick={() => move(1)}><Icon name="arrowRight" /></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
