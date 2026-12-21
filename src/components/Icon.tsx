import type { SVGProps } from 'react';

const paths = {
  cloud: <path d="M6 19a5 5 0 0 1-.7-9.95A7 7 0 0 1 19 10.5 4.3 4.3 0 0 1 18 19Z" />,
  pulse: <path d="M2 12h5l3.5-9 4 18 3-9H22" />,
  devices: <><path d="M12 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2M9 17v4M5 21h7" /><rect x="15" y="10" width="7" height="11" rx="1.5" /></>,
  books: <path d="M4 4h4v16H4zM8 6h4v14H8zM13 5l4-1 4 15-4 1z" />,
  screen: <><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M12 17v4M7 21h10" /></>,
  keyboard: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8" /></>,
  mouse: <><rect x="5" y="2" width="14" height="20" rx="7" /><path d="M12 6v4"/></>,
  lamp: <path d="M6 21h12M12 21v-8M8 3h8l4 10H4L8 3Zm9 10v4" />,
  mug: <path d="M3 8h14v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 9h2a3 3 0 0 1 0 6h-2M7 2v2m5-2v2" />,
  down: <path d="m6 9 6 6 6-6" />,
  expand: <path d="M9 4H4v5M15 4h5v5M4 15v5h5m6 0h5v-5" />,
  book: <path d="M12 6C9 3 5 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2ZM12 6v15" />,
  search: <><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" /></>,
  chat: <><path d="M8 19H5l-3 3V8a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H8Z" /><path d="M7 11.5h.1m4.9 0h.1m4.9 0h.1" strokeWidth="2.8" /></>,
  code: <path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16" />,
  chart: <path d="M3 20h18M5 16v-6m7 6V4m7 12V8" />,
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      stroke="none"
      d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"
    />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.7" />
    </>
  ),
  menu: <path d="M3 7h18M3 17h18" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
  arrowDown: <path d="M12 3v17m-7-7 7 7 7-7" />,
  arrowLeft: <path d="M21 12H4m7-7-7 7 7 7" />,
  arrowRight: <path d="M3 12h17m-7-7 7 7-7 7" />,
  arrowUp: <path d="M12 21V4m-7 7 7-7 7 7" />,
  pause: <path d="M8.5 5v14M15.5 5v14" strokeWidth="3" />,
  play: <path d="M6.5 4 19 12 6.5 20Z" fill="currentColor" />,
  replay: <path d="M3 11a9 9 0 1 1 2.4 7M3 5v6h6" />,
  plus: <path d="M4 12h16M12 4v16" />,
  layers: <path d="m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5" />,
  spark: (
    <path d="M10 4c.8 6.8 2.2 8.2 9 9-6.8.8-8.2 2.2-9 9-.8-6.8-2.2-8.2-9-9 6.8-.8 8.2-2.2 9-9Zm9-3v6m-3-3h6" />
  ),
  workflow: (
    <>
      <rect x="2" y="2" width="7.5" height="7.5" rx="2" />
      <rect x="14.5" y="14.5" width="7.5" height="7.5" rx="2" />
      <path d="M6 10v5a3 3 0 0 0 3 3h5M14 6h5v5" />
    </>
  ),
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  download: <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </>
  ),
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />,
} as const;

export type IconName = keyof typeof paths;

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

/** Decorative inline icon. Pair it with visible text or an aria-label on the parent. */
export function Icon({ name, size = 18, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
