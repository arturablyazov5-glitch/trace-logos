const paths = {
  upload:'M12 16V3m-5 5 5-5 5 5M3 15v4q0 2 2 2h14q2 0 2-2v-4',
  download:'M12 3v13m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4',
  trash:'M3 6h18M9 6V3h6v3M5 6l1 14q0 1 1 1h10q1 0 1-1l1-14M10 10v7m4-7v7',
  smile:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 14q4 5 8 0M9 9h.1m5.9 0h.1',
  image:'M3 5q0-2 2-2h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2ZM3 17l5-5 4 4 5-6 4 5M10 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  palette:'M12 3a9 9 0 1 0 0 18c4 0-1-6 4-6h2q3 0 3-4c0-4-4-8-9-8ZM7 12h.2M10 8h.2M15 8h.2M17 11h.2',
  settings:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0m7 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  folder:'M2 7V5a2 2 0 0 1 2-2h6l3 3h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 9h20',
  library:'M4 4v16M9 4v16m5-15 6 14',
  chart:'M4 20v-6m8 6V4m8 16V9',
  plus:'M4 12h16M12 4v16',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 6 6',
  home: 'M3 4a1 1 0 0 1 1-1h6v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2',
  card: 'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM2 10h20M6 15h3',
  plug:
    'm14 4 6 6m-2-8-3 3m7 1-3 3m-7-3-1 1a4 4 0 0 0 6 6l1-1M4 14l6 6m-8-2 3-3m1 7 3-3m-3-7 1-1a4 4 0 0 1 6 6l-1 1',
  logout: 'M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5m5-4 5-5-5-5m5 5H9',
  plans: 'm12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  help: 'M21 11a9 9 0 0 1-13 8l-5 2 1.5-5a9 9 0 1 1 16.5-5ZM8 11h.1M12 11h.1M16 11h.1',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  next: 'm9 6 6 6-6 6',
  back: 'M20 12H4m6-6-6 6 6 6',
  external: 'M6 18 18 6M6 6h12v12',
  check: 'm5 12 4 4 10-10',
  cross: 'm6 6 12 12M6 18 18 6',
  copy:
    'M9 10a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2zM5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2',
  history: 'M3 5v5h5m-5 0a9 9 0 1 1 1.6 7M12 7v5l3 2',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
  mail: 'M3 7q0-2 2-2h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2zM3 7l9 6 9-6',
  lock: 'M7 10V7a5 5 0 0 1 10 0v3M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2ZM12 14v3',
  telegram: 'M21 4 2 11l7 3 3 7 9-17ZM9 14 21 4',
  calendar: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18',
};
export const icon = (key) =>
  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${
    paths[key]
  }"/></svg>`;
