import { useState } from 'react';
import { courses, experiments, fieldNotes } from '../content/lab';
import { Icon } from './Icon';
import styles from './Lab.module.css';

// Counts only. Each dot represents one sample, with no invented PCA coordinates.
function IrisCounts({ counts }: { counts: number[] }) {
  return (
    <div className={styles.iris}>
      <div className={styles.samples} aria-hidden="true">
        {Array.from({ length: counts[0] + counts[1] }, (_, i) => (
          <span key={i} data-noise={i >= counts[0]} />
        ))}
      </div>
      <dl>
        <div><dt>Clustered</dt><dd>{counts[0]}</dd></div>
        <div><dt>Noise</dt><dd>{counts[1]}</dd></div>
      </dl>
    </div>
  );
}

function Encoder() {
  return (
    <svg className={styles.encoder} viewBox="0 0 360 105" role="img" aria-label="Encoder reduces 784 pixels to 16 latent values. Decoder reconstructs 784 pixels.">
      <defs>
        <pattern id="pixels" width="2.5" height="2.5" patternUnits="userSpaceOnUse">
          <rect width="1.8" height="1.8" rx=".4" fill="#bfa3ff" />
        </pattern>
        <pattern id="latent" width="8" height="8" patternUnits="userSpaceOnUse" x="4" y="0">
          <rect width="6" height="6" rx="1.5" fill="#81e6cd" />
        </pattern>
      </defs>
      <rect x="5" y="5" width="70" height="70" fill="url(#pixels)" />
      <rect x="164" y="24" width="32" height="32" fill="url(#latent)" />
      <rect x="285" y="5" width="70" height="70" fill="url(#pixels)" />
      <path d="M83 7 L155 24 V56 L83 73 Z M205 24 L277 7 V73 L205 56 Z" fill="#bfa3ff1a" />
      <path d="M89 40H148m-6-6 6 6-6 6 M211 40H270m-6-6 6 6-6 6" fill="none" stroke="#ffce77" strokeWidth="2" />
      <g fill="currentColor" textAnchor="middle" fontSize="13">
        <text x="40" y="96">784 pixels</text>
        <text x="180" y="96">16 values</text>
        <text x="320" y="96">784 pixels</text>
      </g>
    </svg>
  );
}

function Results({ experiment }: { experiment: (typeof experiments)[number] }) {
  const [selection, setSelection] = useState(0);
  const run = experiment.options[selection];
  const labels = run.labels ?? experiment.labels;

  return (
    <article className={styles.page} aria-labelledby="experiment-title">
      <p className={styles.course}>{experiment.course} · {courses[experiment.course]}</p>
      <h3 id="experiment-title">{experiment.question}</h3>
      <p className={styles.method}>{experiment.method}</p>
      <div className={styles.chart}>
        {experiment.id === 'digits' && <Encoder />}
        <div className={styles.choices} role="group" aria-label="Compare experiment results">
          {experiment.options.map(({ label }, i) => (
            <button key={label} type="button" aria-pressed={i === selection} onClick={() => setSelection(i)}>
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <p className={styles.measure}>{experiment.measure}</p>
          {experiment.id === 'iris' ? <IrisCounts counts={run.values} /> : <dl className={styles.bars}>
            {run.values.map((value, i) => (
              <div key={labels[i]}>
                <dt>{labels[i]}</dt>
                <dd>
                  <span className={styles.track} aria-hidden="true">
                    <span style={{ width: `${value / experiment.max * 100}%` }} />
                  </span>
                  {value.toFixed(experiment.decimals)}{experiment.unit}
                </dd>
              </div>
            ))}
          </dl>}
          <p className={styles.finding}><Icon name="spark" size={19} />{run.finding}</p>
        </div>
      </div>
      {experiment.id === 'delivery' && (
        <a href="#project-cerop" className={styles.more}>See the risk console <Icon name="arrowDown" size={16} /></a>
      )}
    </article>
  );
}

export function Lab() {
  const [experiment, setExperiment] = useState(experiments[0]);

  return (
    <>
      <div className={styles.notebook}>
        <div className={styles.index}>
          <p className={styles.school}><Icon name="book" size={22} />Westcliff University</p>
          <div className={styles.experiments} role="group" aria-label="Choose an experiment">
            {experiments.map((item, i) => (
              <button
                type="button"
                key={item.id}
                id={`experiment-${item.id}`}
                aria-pressed={item === experiment}
                onClick={() => setExperiment(item)}
              >
                <span aria-hidden="true">0{i + 1}</span>
                {item.title}
                <Icon name="arrowRight" size={17} />
              </button>
            ))}
          </div>
          <a className={styles.more} href="#curriculum" onClick={() => document.querySelector('details#curriculum')?.setAttribute('open', '')}>
            View curriculum <Icon name="arrowDown" size={16} />
          </a>
        </div>
        <Results key={experiment.id} experiment={experiment} />
      </div>
      <details className={styles.notes}>
        <summary>More from my coursework <Icon name="plus" /></summary>
        <div>
          {fieldNotes.map((note, index) => (
            <article key={note.title} id={`note-${index}`}>
              <p className={styles.course}>{note.course}</p>
              <h3>{note.title}</h3>
              <p>{note.text}</p>
            </article>
          ))}
        </div>
      </details>
    </>
  );
}
