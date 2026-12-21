import type { story } from '../content/profile';
import styles from './StoryScene.module.css';

export type Scene = (typeof story)[number]['scene'];

const lilac = '#b8a1ff';
const mint = '#74efce';
const yellow = '#ffca72';
const panel = '#292549';

function Responsive() {
  return (
    <>
      {[{ x: 24, y: 30, w: 164, h: 98 }, { x: 154, y: 47, w: 88, h: 85 }, { x: 233, y: 62, w: 50, h: 74 }].map(
        ({ x, y, w, h }, i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <g className={styles.device} style={{ animationDelay: `${i * 750}ms` }}>
              <rect width={w} height={h} rx="7" fill={panel} stroke={lilac} strokeWidth="3" />
              <circle cx="11" cy="10" r="2" fill={yellow} />
              <circle cx="18" cy="10" r="2" fill={mint} />
              <rect x="9" y="19" width={w - 18} height={h * 0.33} rx="3" fill={lilac} />
              <path d={`M13 ${h * 0.33 + 30}h${w * 0.4}`} stroke={mint} strokeWidth="5" />
              <path d={`M13 ${h * 0.33 + 41}h${w * 0.56}`} stroke="#fff" strokeWidth="3" />
            </g>
          </g>
        ),
      )}
    </>
  );
}

function Workflow() {
  return (
    <>
      <path d="M66 67H256" stroke={lilac} strokeWidth="3" strokeDasharray="5 6" className={styles.flow} />
      {[68, 160, 252].map((x, i) => (
        <g key={x} className={styles.device} style={{ animationDelay: `${i * 800}ms` }}>
          <circle cx={x} cy="67" r="30" fill={panel} stroke={[lilac, yellow, mint][i]} strokeWidth="3" />
        </g>
      ))}
      <g fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path className={styles.trace} pathLength="1" d="M57 52H73L80 59V82H57ZM64 65H71M64 73H72" stroke={lilac} />
        <path className={styles.trace} pathLength="1" d="M147 63H173V81H147ZM152 63V59A8 8 0 0 1 168 59V63" stroke={yellow} style={{ animationDelay: '1s' }} />
        <path className={styles.trace} pathLength="1" d="M239 67L249 77L267 57" stroke={mint} style={{ animationDelay: '2s' }} />
      </g>
      <text x="160" y="132" fill={mint} textAnchor="middle" fontWeight="600" fontSize="22" className={styles.result}>90% faster</text>
    </>
  );
}

function Search() {
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(38 ${22 + i * 25})`}>
          <rect width="244" height="19" rx="5" fill={panel} />
          <circle cx="14" cy="9" r="4" fill={i === 2 ? mint : lilac} />
          <path d="M30 9H80M92 9H156M196 9H228" stroke={i === 2 ? mint : '#6b638e'} strokeWidth="4" />
        </g>
      ))}
      <rect className={styles.result} x="38" y="72" width="244" height="19" rx="5" fill="none" stroke={mint} strokeWidth="2" />
      <g className={styles.lens} stroke={yellow} strokeWidth="6" strokeLinecap="round">
        <circle cx="195" cy="80" r="32" fill="#ffca721a" />
        <path d="m218 103 21 21" />
      </g>
    </>
  );
}

function Assistant() {
  return (
    <>
      <g className={styles.device}>
        <path d="M110 21H254Q266 21 266 33V59L253 54H110Q98 54 98 42V33Q98 21 110 21" fill={lilac} />
        <path d="M117 37H176M187 37H244" stroke={panel} strokeWidth="6" strokeLinecap="round" />
      </g>
      <g className={styles.device} style={{ animationDelay: '650ms' }}>
        <path d="M53 74Q65 92 74 92Q60 95 53 112Q48 96 33 92Q47 88 53 74" fill={yellow} />
        <rect x="84" y="67" width="181" height="73" rx="12" fill={panel} />
      </g>
      <path className={styles.stream} d="M104 86H194M206 86H243M104 104H158M170 104H232M104 122H190" pathLength="1" stroke={mint} strokeWidth="6" strokeLinecap="round" />
    </>
  );
}

function Models() {
  const columns = [[48, 81, 114], [30, 64, 98, 132], [48, 81, 114], [64, 98]];
  return (
    <>
      {columns.slice(1).map((column, i) =>
        column.map((y) => columns[i].map((start) => (
          <path
            key={`${i}-${y}-${start}`}
            d={`M${46 + i * 76} ${start}L${122 + i * 76} ${y}`}
            pathLength="1"
            stroke={lilac}
            strokeWidth="2"
            opacity="0.58"
            className={styles.trace}
            style={{ animationDelay: `${i * 700}ms` }}
          />
        ))),
      )}
      {columns.map((column, i) =>
        column.map((y) => (
          <circle
            key={`${i}-${y}`}
            cx={46 + i * 76}
            cy={y}
            r="9"
            fill={i === 0 ? mint : i === 3 ? yellow : lilac}
            className={styles.device}
            style={{ animationDelay: `${i * 700}ms` }}
          />
        )),
      )}
    </>
  );
}

const scenes = { responsive: Responsive, workflow: Workflow, search: Search, assistant: Assistant, models: Models };

export function StoryScene({ scene }: { scene: Scene }) {
  const Illustration = scenes[scene];
  return (
    <svg className={styles.scene} aria-hidden="true" viewBox="0 0 320 162">
      <Illustration />
    </svg>
  );
}
