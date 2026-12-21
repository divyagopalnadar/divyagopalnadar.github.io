import { useState } from 'react';
import type { CaseStudy } from '../content/types';
import { Icon } from './Icon';
import { Tags } from './Tags';
import styles from './CaseStudies.module.css';

function Study({ study }: { study: CaseStudy }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const titleId = `${study.id}-title`;
  return (
    <article id={`work-${study.id}`} className={styles.study} aria-labelledby={titleId}>
      <div className={styles.row}>
        <span className={styles.symbol}><Icon name={study.icon} size={27} /></span>
        <div>
          <p className={styles.org}>{study.org}</p>
          <h3 id={titleId} className={styles.title}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={study.id}
              onClick={() => setOpen(!open)}
            >
              {study.title}
            </button>
          </h3>
        </div>
        <p className={styles.outcome}>{study.outcome}</p>
        <span className={styles.indicator}><Icon name="plus" size={20} /></span>
      </div>
      <div id={study.id} className={styles.details} hidden={!open}>
        <div>
          <div className={styles.diagram}>
            <ol role="list" aria-label={`${study.title} walkthrough`}>
              {study.flow.map(({ label }, i) => (
                <li key={label}>
                  {i > 0 && <span className={styles.path} aria-hidden="true" />}
                  <button type="button" aria-pressed={step === i} onClick={() => setStep(i)}>
                    <span aria-hidden="true">0{i + 1}</span> {label}
                  </button>
                </li>
              ))}
            </ol>
            <p aria-live="polite" key={step}>{study.flow[step].detail}</p>
          </div>
          <div className={styles.content}>
            <div>
              {study.context && <p className={styles.context}>{study.context}</p>}
              <p className={styles.summary}>{study.summary}</p>
              <Tags items={study.stack} label={`${study.title} tech stack`} />
            </div>
            <ul className={styles.highlights}>
              {study.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CaseStudies({ items }: { items: CaseStudy[] }) {
  return (
    <ul role="list" className={styles.list}>
      {items.map((study) => (
        <li key={study.id}><Study study={study} /></li>
      ))}
    </ul>
  );
}
