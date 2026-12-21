// AIT 506, K-Means grocery customer segmentation. Percentages are rounded as reported.
export const segments = [
  { label: 'Customers', shares: [32.7, 26, 22.3, 19], note: 'The largest group contains 732 of the 2,237 customers.' },
  { label: 'Spending', shares: [67.6, 27.2, 3, 2.2], note: 'The same 732 customers account for more than two-thirds of spending.' },
];

export const demos = [
  {
    id: 'desk',
    label: 'Desk controls',
    icon: 'layers',
    steps: [
      {
        title: 'Place a button on the illustration',
        text: 'I measured each object on the original 1402 × 1122 canvas. Percentages keep the click target over the books as the desk resizes. Choose another object to see its bounds.',
        file: 'Workspace.module.css',
        code: `.books {
  top: 72%;
  left: 8%;
  width: 18%;
  height: 10%;
}`,
      },
      {
        title: 'Keep the controls in place at night',
        text: 'The lamp changes one attribute on the page. Two images share the same coordinates and crossfade under a single set of links and buttons.',
        file: 'Workspace.module.css',
        code: `.night,
:global([data-theme='dark']) .day {
  opacity: 0;
}

:global([data-theme='dark']) .night {
  opacity: 1;
}`,
      },
    ],
  },
  {
    id: 'animation',
    label: 'Story animation',
    icon: 'play',
    steps: [
      {
        title: 'Draw the answer as it arrives',
        text: 'I drew the answer as an SVG path and set its path length to one. A dash covers the line, then moves in 26 steps to mimic the rhythm of a streaming answer.',
        file: 'StoryScene.module.css',
        code: `.stream {
  animation: trace 3.2s 1.1s steps(26) backwards;
}

@keyframes trace {
  from { stroke-dashoffset: 1; }
}`,
      },
      {
        title: 'Make the story work without motion',
        text: 'Each scene is drawn in its final state. With reduced motion enabled, visitors can read the finished illustration immediately and step through the chapters manually.',
        file: 'global.css',
        code: `@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
  }
}`,
      },
    ],
  },
  {
    id: 'chart',
    label: 'Data visualization',
    icon: 'chart',
    steps: [
      {
        title: 'Compare the same four groups',
        text: 'For AIT 506, I grouped grocery customers with K-Means. I kept each group in a fixed position and changed only the share it represents, so you can follow the group across both views.',
        file: 'Playground.tsx',
        code: `{metric.shares.map((share, i) => (
  <li key={i}>
    <span style={{ height: \`\${share}%\` }}>
      <strong>{share}%</strong>
    </span>
    <small>Group {i + 1}</small>
  </li>
))}`,
      },
      {
        title: 'Keep the scale consistent',
        text: 'Each bar uses the full 0–100% range. I animate its height and keep the number attached to the top. A text summary explains what changed for readers who can’t see the bars.',
        file: 'Playground.module.css',
        code: `.plot li span {
  position: relative;
  width: 64%;
  background: var(--bar);
  border-radius: 8px 8px 0 0;
  transition: height 480ms var(--ease);
}`,
      },
    ],
  },
] as const;
