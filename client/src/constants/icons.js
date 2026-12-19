// Fluent-style SVG icons, kept as strings so any component can render them via <Icon name="…" />.
const tile = (bg, inner) =>
  `<svg viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="9" fill="${bg}"/>${inner}</svg>`;

export const ICONS = {
  start: `<svg viewBox="0 0 24 24"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#52d0ff"/><stop offset="1" stop-color="#0a6ad6"/></linearGradient></defs><rect x="2" y="2" width="9.5" height="9.5" rx="1" fill="url(#sg)"/><rect x="12.5" y="2" width="9.5" height="9.5" rx="1" fill="url(#sg)"/><rect x="2" y="12.5" width="9.5" height="9.5" rx="1" fill="url(#sg)"/><rect x="12.5" y="12.5" width="9.5" height="9.5" rx="1" fill="url(#sg)"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>`,
  explorer: `<svg viewBox="0 0 48 48"><path d="M4 11a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v3H4z" fill="#d89b12"/><rect x="4" y="15" width="40" height="26" rx="3" fill="#ffc83d"/><rect x="4" y="30" width="40" height="11" rx="2" fill="#3aa0ff"/><rect x="4" y="30" width="40" height="3" fill="#69c0ff"/></svg>`,
  folder: `<svg viewBox="0 0 48 48"><path d="M4 11a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v3H4z" fill="#d89b12"/><rect x="4" y="15" width="40" height="26" rx="3" fill="#ffc83d"/></svg>`,
  folderFuture: `<svg viewBox="0 0 48 48"><path d="M4 11a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v3H4z" fill="#7a4fbf"/><rect x="4" y="15" width="40" height="26" rx="3" fill="#a682f0"/><path d="M24 20l1.8 4.2 4.2 1.8-4.2 1.8L24 32l-1.8-4.2-4.2-1.8 4.2-1.8z" fill="#fff"/></svg>`,
  edge: `<svg viewBox="0 0 48 48"><defs><linearGradient id="eg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#36e0a0"/><stop offset=".5" stop-color="#0c9ad6"/><stop offset="1" stop-color="#0b55b5"/></linearGradient></defs><circle cx="24" cy="24" r="19" fill="url(#eg)"/><path d="M11 27c3-10 22-12 26-1-2 7-9 9-13 8 4-1 6-4 5-7-3-5-14-4-18 0z" fill="#e8fbff" opacity=".95"/></svg>`,
  terminal: `<svg viewBox="0 0 48 48"><rect x="4" y="7" width="40" height="34" rx="5" fill="#2d2d2d" stroke="#5a5a5a"/><path d="m12 18 8 6-8 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 31h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
  photos: `<svg viewBox="0 0 48 48"><rect x="4" y="8" width="40" height="32" rx="5" fill="#0f6cbd"/><circle cx="33" cy="17" r="4" fill="#ffd966"/><path d="M4 33 17 21l11 11 5-4 11 9v1a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#7fd1ff"/></svg>`,
  mail: `<svg viewBox="0 0 48 48"><rect x="4" y="10" width="40" height="28" rx="4" fill="#0f6cbd"/><path d="m6 13 18 13 18-13" fill="none" stroke="#e7f3ff" stroke-width="3"/></svg>`,
  pdf: `<svg viewBox="0 0 48 48"><path d="M10 4h20l10 10v30H10z" fill="#f5f5f5"/><path d="M30 4v10h10" fill="#ccc"/><rect x="6" y="24" width="28" height="12" rx="2" fill="#d13438"/><text x="20" y="33" font-size="8" font-weight="700" fill="#fff" text-anchor="middle" font-family="Inter,sans-serif">PDF</text></svg>`,
  trophy: `<svg viewBox="0 0 48 48"><path d="M15 6h18v12a9 9 0 0 1-18 0z" fill="#ffb900"/><path d="M15 9H8a7 7 0 0 0 7 9M33 9h7a7 7 0 0 1-7 9" fill="none" stroke="#e5a500" stroke-width="3"/><rect x="21" y="27" width="6" height="8" fill="#d29200"/><rect x="14" y="35" width="20" height="6" rx="2" fill="#8a6100"/></svg>`,
  user: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#0f6cbd"/><circle cx="24" cy="19" r="7" fill="#e7f3ff"/><path d="M11 37c3-6 8-8 13-8s10 2 13 8" fill="#e7f3ff"/></svg>`,
  settings: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="#5c5c5c"/><circle cx="24" cy="24" r="17" fill="none" stroke="#8a8a8a" stroke-width="6" stroke-dasharray="6 5"/><circle cx="24" cy="24" r="6" fill="#4cc2ff"/></svg>`,
  bin: `<svg viewBox="0 0 48 48"><path d="M11 14h26l-3 28H14z" fill="#cfe8ff" opacity=".9"/><path d="M9 14h30" stroke="#9ccaf0" stroke-width="3" stroke-linecap="round"/><path d="m19 22 5 8 5-8" stroke="#3aa0ff" stroke-width="2.5" fill="none"/></svg>`,
  briefcase: `<svg viewBox="0 0 32 32"><rect x="3" y="9" width="26" height="18" rx="3" fill="#c19c00"/><path d="M11 9V6h10v3" fill="none" stroke="#ffd966" stroke-width="2"/><rect x="3" y="15" width="26" height="3" fill="#8a6d00"/></svg>`,
  github: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#0a66c2"/><path fill="#fff" d="M5 9h3v10H5zM6.5 4.5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM10 9h2.9v1.4c.4-.8 1.4-1.6 3-1.6 3.1 0 3.6 2 3.6 4.7V19h-3v-4.8c0-1.2 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5V19H10z"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19"/></svg>`,
  // project icons (white glyphs, sit on the project's gradient)
  code: `<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="m17 15-9 9 9 9M31 15l9 9-9 9M27 11l-6 26"/></svg>`,
  mic: `<svg viewBox="0 0 48 48"><rect x="19" y="8" width="10" height="20" rx="5" fill="#fff"/><path d="M13 23a11 11 0 0 0 22 0M24 34v6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
  chart: `<svg viewBox="0 0 48 48" fill="#fff"><rect x="10" y="26" width="7" height="14" rx="1.5"/><rect x="20.5" y="17" width="7" height="23" rx="1.5"/><rect x="31" y="8" width="7" height="32" rx="1.5"/></svg>`,
  db: `<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3"><ellipse cx="24" cy="12" rx="13" ry="5" fill="#fff"/><path d="M11 12v24c0 2.8 5.8 5 13 5s13-2.2 13-5V12M11 24c0 2.8 5.8 5 13 5s13-2.2 13-5"/></svg>`,
  drone: `<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="2.6"><path d="M14 14l20 20M34 14 14 34" stroke-width="3.5"/><circle cx="13" cy="13" r="6"/><circle cx="35" cy="13" r="6"/><circle cx="13" cy="35" r="6"/><circle cx="35" cy="35" r="6"/><rect x="19" y="19" width="10" height="10" rx="2.5" fill="#fff"/></svg>`,
  chip: `<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="2.6"><rect x="14" y="14" width="20" height="20" rx="3" stroke-width="3.2"/><rect x="20" y="20" width="8" height="8" fill="#fff"/><path d="M19 7v7M24 7v7M29 7v7M19 34v7M24 34v7M29 34v7M7 19h7M7 24h7M7 29h7M34 19h7M34 24h7M34 29h7"/></svg>`,
  brain: `<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M24 10v28M24 14a7 7 0 0 0-12 3 6 6 0 0 0-2 10 7 7 0 0 0 7 9 5 5 0 0 0 7 2M24 14a7 7 0 0 1 12 3 6 6 0 0 1 2 10 7 7 0 0 1-7 9 5 5 0 0 1-7 2"/></svg>`,
  eye: `<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3"><path d="M4 24s7-13 20-13 20 13 20 13-7 13-20 13S4 24 4 24z"/><circle cx="24" cy="24" r="6" fill="#fff"/></svg>`,
  // UI glyphs
  trash: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4M6.5 6.5v5M9.5 6.5v5"/></svg>`,
  lock: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>`,
  power: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 1.5v6"/><path d="M4.2 4a5.5 5.5 0 1 0 7.6 0"/></svg>`,
  wifi: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M1 6a10 10 0 0 1 14 0M3.5 8.5a6.5 6.5 0 0 1 9 0M6 11a3 3 0 0 1 4 0"/></svg>`,
  volume: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 6h3l4-3v10l-4-3H2z"/><path d="M11 6a3 3 0 0 1 0 4M12.5 4a6 6 0 0 1 0 8"/></svg>`,
  battery: `<svg viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="1" y="4" width="15" height="8" rx="2"/><rect x="3" y="6" width="9" height="4" fill="currentColor"/><path d="M17.5 7v2"/></svg>`,
  bell: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 7a4 4 0 0 1 8 0v3l1.5 2h-11L4 10z"/><path d="M6.5 13.5a1.5 1.5 0 0 0 3 0"/></svg>`,
  bluetooth: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m4 4 8 8-4 3V1l4 3-8 8"/></svg>`,
  moon: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M13 10A6 6 0 0 1 6 3a6 6 0 1 0 7 7z"/></svg>`,
  focus: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6"/><path d="M8 5v3l2 2"/></svg>`,
  plane: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 1.5c.8 0 1.2.8 1.2 1.6v3.3l5 3v1.4l-5-1.5v3l1.5 1.2v1l-2.7-.8-2.7.8v-1l1.5-1.2v-3l-5 1.5V9.4l5-3V3.1c0-.8.4-1.6 1.2-1.6z"/></svg>`,
  sun: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="3"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M3 13l1.4-1.4M11.6 4.4 13 3"/></svg>`,
  chevron: `<svg viewBox="0 0 10 10"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`,
};

export const tileIcon = (name, bg) => tile(bg, ICONS[name] || "");
