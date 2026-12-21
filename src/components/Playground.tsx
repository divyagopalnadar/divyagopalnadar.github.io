import { useState } from 'react';
import { demos, segments } from '../content/playground';
import { story } from '../content/profile';
import { Icon } from './Icon';
import { StoryScene } from './StoryScene';
import styles from './Playground.module.css';
import desk from './Workspace.module.css';

const objects = ['books', 'screen', 'keyboard', 'mouse', 'lamp', 'mug', 'sketchbook'] as const;

function DeskDemo() {
  const [object, setObject] = useState<(typeof objects)[number]>(objects[0]);
  const [night, setNight] = useState(false);
  return (
    <>
      <div className={styles.desk}>
        <img src={`/workspace/${night ? 'night' : 'day'}.webp`} alt={`Desk with the ${object} highlighted`} width={1402} height={1122} />
        <span aria-hidden="true" className={`${desk[object]} ${styles.bounds}`} />
      </div>
      <div className={styles.deskTools}>
        <label className={styles.picker}>
          <Icon name={object === 'sketchbook' ? 'book' : object} size={20} />
          <span>Highlight</span>
          <select value={object} onChange={(event) => setObject(objects[event.target.selectedIndex])}>
            {objects.map((name) => <option key={name} value={name}>{name[0].toUpperCase() + name.slice(1)}</option>)}
          </select>
          <Icon name="down" size={17} />
        </label>
        <button type="button" aria-pressed={night} onClick={() => setNight(!night)}>
          <Icon name="moon" size={17} /> Night
        </button>
      </div>
    </>
  );
}

function AnimationDemo() {
  const [chapter, setChapter] = useState('assistant');
  const [replay, setReplay] = useState(0);
  const page = story.find(({ scene }) => scene === chapter)!;
  return (
    <>
      <div className={styles.frame} role="img" aria-label={page.title}>
        <StoryScene key={chapter + replay} scene={page.scene} />
      </div>
      <div className={styles.controls}>
        <select value={chapter} onChange={(event) => setChapter(event.target.value)} aria-label="Story illustration">
          {story.map(({ scene, title }) => <option value={scene} key={scene}>{title}</option>)}
        </select>
        <button type="button" onClick={() => setReplay(replay + 1)}>
          <Icon name="replay" size={16} /> Replay
        </button>
      </div>
    </>
  );
}

function ChartDemo() {
  const [metric, setMetric] = useState(segments[0]);
  return (
    <>
      <div className={styles.chart} aria-live="polite">
        <h4>Share of {metric.label.toLowerCase()}</h4>
        <ul role="list" className={styles.plot}>
          {metric.shares.map((share, i) => (
            <li key={i}>
              <span style={{ height: `${share}%` }}>
                <strong>{share}%</strong>
              </span>
              <small>Group {i + 1}</small>
            </li>
          ))}
        </ul>
        <p>{metric.note}</p>
      </div>
      <div className={styles.controls}>
        {segments.map((item) => (
          <button type="button" key={item.label} aria-pressed={item === metric} onClick={() => setMetric(item)}>
            {item.label}
          </button>
        ))}
      </div>
    </>
  );
}

const previews = { desk: DeskDemo, animation: AnimationDemo, chart: ChartDemo };

export function Playground() {
  const [demo, setDemo] = useState<(typeof demos)[number]>(demos[0]);
  const [step, setStep] = useState(0);
  const lesson = demo.steps[step];
  const Preview = previews[demo.id];

  return (
    <div className={styles.playground}>
      <div className={styles.tabs} role="group" aria-label="Choose a live demo">
        {demos.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => { setDemo(item); setStep(0); }}
            aria-pressed={demo === item}
          >
            <Icon name={item.icon} size={17} />{item.label}
          </button>
        ))}
      </div>
      <div className={styles.layout}>
        <div className={styles.preview}><Preview /></div>
        <div className={styles.inspector}>
          <div className={styles.toolbar}>
            <h3><Icon name="code" />Behind the scenes</h3>
            <div role="group" aria-label="Code walkthrough">
              {demo.steps.map(({ title }, i) => (
                <button
                  type="button"
                  key={title}
                  aria-label={`Step ${i + 1}, ${title}`}
                  aria-pressed={i === step}
                  onClick={() => setStep(i)}
                >{i + 1}</button>
              ))}
            </div>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <h4>{lesson.title}</h4>
            <p>{lesson.text}</p>
          </div>
          <div className={styles.code}>
            <span>{lesson.file}</span>
            <pre><code>{lesson.code}</code></pre>
          </div>
        </div>
      </div>
    </div>
  );
}
