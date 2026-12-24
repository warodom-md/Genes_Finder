const { useState, useEffect, useMemo, useRef } = React;

// --- Native SVG Icons (Bedside UI style) ---
const Search = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>);
const LayoutGrid = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>);
const TableIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="4" width="18" height="16" rx="2" /><line x1="3" y1="10" x2="21" y2="10" /><line x1="3" y1="15" x2="21" y2="15" /><line x1="9" y1="4" x2="9" y2="20" /></svg>);
const ListIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>);
const SortIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="15" y1="18" x2="15" y2="6" /><polyline points="11 10 15 6 19 10" /><line x1="9" y1="6" x2="9" y2="18" /><polyline points="5 14 9 18 13 14" /></svg>);
const Check = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12" /></svg>);
const X = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>);
const SunIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>);
const MoonIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>);
const CompareIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="8" height="14" x="3" y="5" rx="2" /><rect width="8" height="14" x="13" y="5" rx="2" /><line x1="11" x2="13" y1="12" y2="12" /></svg>);
const BookOpen = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>);
const AlertTriangle = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>);
const Sparkles = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /></svg>);
const ShieldPlus = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M8 11h8" /><path d="M12 7v8" /></svg>);
const DnaIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 15c6.667-6 13.333 0 20-6" /><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" /><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" /><path d="m17 6-2.5-2.5" /><path d="m14 8-1-1" /><path d="m7 18 2.5 2.5" /><path d="m3.5 14.5.5.5" /><path d="m20 9 .5.5" /><path d="m6.5 12.5 1 1" /><path d="m16.5 10.5 1 1" /><path d="m10 16 1.5 1.5" /></svg>);
const NetworkIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="3" /><circle cx="4.5" cy="6" r="2.2" /><circle cx="19.5" cy="6" r="2.2" /><circle cx="4.5" cy="18" r="2.2" /><circle cx="19.5" cy="18" r="2.2" /><line x1="6.4" y1="7.4" x2="9.7" y2="10" /><line x1="17.6" y1="7.4" x2="14.3" y2="10" /><line x1="6.4" y1="16.6" x2="9.7" y2="14" /><line x1="17.6" y1="16.6" x2="14.3" y2="14" /></svg>);
const PedigreeIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="3" width="6" height="6" rx="1" /><circle cx="18" cy="6" r="3" /><line x1="9" y1="6" x2="15" y2="6" /><line x1="12" y1="6" x2="12" y2="13" /><line x1="6" y1="13" x2="18" y2="13" /><line x1="6" y1="13" x2="6" y2="16" /><line x1="18" y1="13" x2="18" y2="16" /><circle cx="6" cy="19" r="2.5" /><rect x="15.5" y="16.5" width="5" height="5" rx="0.8" /></svg>);
const PanelsIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="M12 6v6l4 2" /></svg>);
const ChrGridIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="4" y="3" width="4" height="18" rx="2" /><line x1="4" y1="9" x2="8" y2="9" /><rect x="10" y="5" width="4" height="16" rx="2" /><line x1="10" y1="11" x2="14" y2="11" /><rect x="16" y="7" width="4" height="14" rx="2" /><line x1="16" y1="13" x2="20" y2="13" /></svg>);
const TestTubeIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5h0c-1.4 0-2.5-1.1-2.5-2.5V2" /><path d="M8.5 2h7" /><path d="M14.5 16h-5" /></svg>);
const ArrowLeft = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>);
const ExternalLink = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>);
const GlobeIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>);

// --- Bedside UI Dark Theme Layer (identical architecture to Bronchodilator Guide) ---
(() => {
  const tints = {
    amber: ['252,211,77', '251,191,36', '245,158,11'], blue: ['147,197,253', '96,165,250', '59,130,246'],
    cyan: ['103,232,249', '34,211,238', '6,182,212'], emerald: ['110,231,183', '52,211,153', '16,185,129'],
    fuchsia: ['240,171,252', '232,121,249', '217,70,239'], green: ['134,239,172', '74,222,128', '34,197,94'],
    indigo: ['165,180,252', '129,140,248', '99,102,241'], lime: ['190,242,100', '163,230,53', '132,204,22'],
    orange: ['253,186,116', '251,146,60', '249,115,22'], pink: ['249,168,212', '244,114,182', '236,72,153'],
    purple: ['216,180,254', '192,132,252', '168,85,247'], red: ['252,165,165', '248,113,113', '239,68,68'],
    rose: ['253,164,175', '251,113,133', '244,63,94'], sky: ['125,211,252', '56,189,248', '14,165,233'],
    stone: ['214,211,209', '168,162,158', '120,113,108'], teal: ['94,234,212', '45,212,191', '20,184,166'],
    violet: ['196,181,253', '167,139,250', '139,92,246'], yellow: ['253,224,71', '250,204,21', '234,179,8'],
  };
  const neutrals = {
    'bg-white': 'background-color:#151f32', 'bg-slate-50': 'background-color:#101a2b',
    'bg-slate-50/50': 'background-color:rgba(16,26,43,.5)', 'bg-slate-100': 'background-color:#0b1220',
    'bg-slate-100/95': 'background-color:rgba(11,18,32,.95)', 'bg-slate-200': 'background-color:#24324a',
    'text-slate-900': 'color:#f1f5f9', 'text-slate-800': 'color:#e2e8f0', 'text-slate-700': 'color:#cbd5e1',
    'text-slate-600': 'color:#a8b4c6', 'text-slate-500': 'color:#94a3b8', 'text-slate-400': 'color:#7d8ba1',
    'text-slate-300': 'color:#4a5a73', 'text-slate-200': 'color:#33425a',
    'border-slate-100': 'border-color:#1d2940', 'border-slate-200': 'border-color:#263449',
    'border-slate-200/50': 'border-color:rgba(38,52,73,.5)', 'border-slate-300': 'border-color:#33435c',
  };
  const hoverNeutrals = {
    'hover:bg-white': 'background-color:#1b2740', 'hover:bg-slate-50': 'background-color:#1b2740',
    'hover:bg-slate-100': 'background-color:#1f2c45', 'hover:bg-slate-300': 'background-color:#2f3e58',
    'hover:text-slate-600': 'color:#cbd5e1', 'hover:text-slate-700': 'color:#e2e8f0',
    'hover:text-slate-900': 'color:#f8fafc',
  };
  const esc = (c) => c.replace(/[:/]/g, (m) => '\\' + m);
  const rules = [];
  const add = (cls, decl, hover) => rules.push(`html.dark .${esc(cls)}${hover ? ':hover' : ''}:not(.light-lock *){${decl}}`);
  Object.entries(neutrals).forEach(([c, d]) => add(c, d));
  Object.entries(hoverNeutrals).forEach(([c, d]) => add(c, d, true));
  Object.entries(tints).forEach(([f, [c300, c400, c500]]) => {
    [['50', 0.12], ['100', 0.2]].forEach(([shade, a]) => {
      add(`bg-${f}-${shade}`, `background-color:rgba(${c500},${a})`);
      [10, 50, 80].forEach((o) => add(`bg-${f}-${shade}/${o}`, `background-color:rgba(${c500},${(a * o / 100).toFixed(3)})`));
      add(`hover:bg-${f}-${shade}`, `background-color:rgba(${c500},${a + 0.06})`, true);
    });
    ['500', '600'].forEach((s) => add(`text-${f}-${s}`, `color:rgb(${c400})`));
    ['700', '800', '900'].forEach((s) => add(`text-${f}-${s}`, `color:rgb(${c300})`));
    ['500', '600'].forEach((s) => add(`hover:text-${f}-${s}`, `color:rgb(${c300})`, true));
    [['100', 0.28], ['200', 0.35], ['300', 0.45]].forEach(([s, a]) => {
      add(`border-${f}-${s}`, `border-color:rgba(${c500},${a})`);
      add(`hover:border-${f}-${s}`, `border-color:rgba(${c500},.6)`, true);
    });
  });
  const style = document.createElement('style');
  style.id = 'dark-theme-layer';
  style.textContent = rules.join('\n');
  document.head.appendChild(style);
})();

// --- Custom Domain SVGs (Bedside UI signature graphic badges) ---
const SYSTEM_HEX = {
  onc: '#e11d48', cardio: '#dc2626', neuro: '#7c3aed', heme: '#ea580c',
  metab: '#d97706', pulm: '#0284c7', renal: '#0891b2', skeletal: '#0d9488',
  endo: '#059669', immuno: '#65a30d', rheum: '#4f46e5', ophth: '#2563eb', derm: '#db2777', pgx: '#c026d3',
};

const ChromosomeBadgeIcon = ({ chr, locus, primarySystem, className = 'w-10 h-10' }) => {
  const accent = SYSTEM_HEX[primarySystem] || '#4f46e5';
  if (chr === 'MT') {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none">
        <circle cx="32" cy="32" r="22" stroke="#cbd5e1" strokeWidth="7" />
        <circle cx="32" cy="32" r="22" stroke="#f59e0b" strokeWidth="7" strokeDasharray="34 110" strokeLinecap="round" />
        <circle cx="32" cy="32" r="14" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="32" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill={accent} fontFamily="IBM Plex Sans, sans-serif">MT</text>
      </svg>
    );
  }
  const meta = CHROMOSOMES.find(c => c.id === chr) || { cen: 0.35 };
  const cenY = 10 + meta.cen * 44;
  const isP = /\d+p|^Xp|^Yp/i.test(locus || '');
  const bandY = isP ? 10 + (cenY - 10) * 0.52 : cenY + (54 - cenY) * 0.45;
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none">
      {/* Chromosome p-arm */}
      <rect x="21" y="7" width="14" height={Math.max(8, cenY - 9)} rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.4" />
      {/* Chromosome q-arm */}
      <rect x="21" y={cenY + 2} width="14" height={Math.max(12, 57 - cenY - 2)} rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.4" />
      {/* Centromere */}
      <ellipse cx="28" cy={cenY} rx="5.5" ry="2.6" fill="#94a3b8" />
      {/* Subtle G-bands */}
      <rect x="22" y={Math.min(50, cenY + 7)} width="12" height="3.2" fill="#cbd5e1" />
      <rect x="22" y={Math.min(50, cenY + 17)} width="12" height="3.2" fill="#cbd5e1" />
      {/* Highlighted gene locus band */}
      <rect x="20.5" y={bandY - 2.5} width="15" height="5" rx="1.5" fill={accent} />
      <line x1="36.5" y1={bandY} x2="46" y2={bandY} stroke={accent} strokeWidth="2" strokeLinecap="round" />
      <circle cx="48" cy={bandY} r="3" fill={accent} />
      {/* Chromosome number pill */}
      <text x="50" y="55" textAnchor="middle" fontSize="11" fontWeight="800" fill="#64748b" fontFamily="IBM Plex Sans, sans-serif">{chr}</text>
    </svg>
  );
};

const DiseaseEmblemIcon = ({ primarySystem, className = 'w-10 h-10' }) => {
  const c = SYSTEM_HEX[primarySystem] || '#4f46e5';
  const paths = {
    onc: <><circle cx="32" cy="32" r="18" fill={c} fillOpacity="0.14" stroke={c} strokeWidth="2.4" /><path d="M24 22c5 4 11 4 16 0M24 42c5-4 11-4 16 0M26 26l12 12M38 26L26 38" stroke={c} strokeWidth="2.4" strokeLinecap="round" /></>,
    cardio: <><path d="M32 49s-16-9.5-16-21a9 9 0 0 1 16-5.5A9 9 0 0 1 48 28c0 11.5-16 21-16 21z" fill={c} fillOpacity="0.14" stroke={c} strokeWidth="2.4" strokeLinejoin="round" /><polyline points="20,31 27,31 30,24 34,37 37,31 44,31" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></>,
    neuro: <><circle cx="32" cy="30" r="15" fill={c} fillOpacity="0.14" stroke={c} strokeWidth="2.4" /><path d="M24 27c2-4 7-4 8 0 1-4 6-4 8 0M25 35c3 3 11 3 14 0M32 45v6" stroke={c} strokeWidth="2.3" strokeLinecap="round" /></>,
    heme: <><path d="M32 13C32 13 18 28 18 38a14 14 0 0 0 28 0C46 28 32 13 32 13z" fill={c} fillOpacity="0.15" stroke={c} strokeWidth="2.5" strokeLinejoin="round" /><path d="M25 39a7 7 0 0 0 7 7" stroke={c} strokeWidth="2.2" strokeLinecap="round" /></>,
    metab: <><polygon points="32,14 48,23 48,41 32,50 16,41 16,23" fill={c} fillOpacity="0.14" stroke={c} strokeWidth="2.4" strokeLinejoin="round" /><circle cx="32" cy="32" r="5" fill={c} /><line x1="32" y1="14" x2="32" y2="27" stroke={c} strokeWidth="2" /><line x1="48" y1="41" x2="36" y2="35" stroke={c} strokeWidth="2" /><line x1="16" y1="41" x2="28" y2="35" stroke={c} strokeWidth="2" /></>,
    pulm: <><path d="M32 14v22M28 22c-7 1-12 7-12 16 0 5 3 8 8 8 4 0 6-3 6-7V25M36 22c7 1 12 7 12 16 0 5-3 8-8 8-4 0-6-3-6-7V25" fill={c} fillOpacity="0.14" stroke={c} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></>,
    renal: <><path d="M27 18c-8 0-12 6-12 14s4 14 12 14c4 0 7-3 7-7 0-3-2-4-2-7s2-4 2-7c0-4-3-7-7-7zM37 18c8 0 12 6 12 14s-4 14-12 14c-4 0-7-3-7-7 0-3 2-4 2-7s-2-4-2-7c0-4 3-7 7-7z" fill={c} fillOpacity="0.14" stroke={c} strokeWidth="2.2" /></>,
    skeletal: <><path d="M21 19a4 4 0 1 1 5.6 5.6L38.4 36.4a4 4 0 1 1 5.6 5.6 4 4 0 1 1-5.6 5.6 4 4 0 0 1-5.6-5.6L21 30.2a4 4 0 1 1-5.6-5.6A4 4 0 0 1 21 19z" fill={c} fillOpacity="0.14" stroke={c} strokeWidth="2.2" /></>,
    endo: <><circle cx="32" cy="32" r="16" fill={c} fillOpacity="0.14" stroke={c} strokeWidth="2.3" /><circle cx="32" cy="32" r="6" stroke={c} strokeWidth="2.3" /><circle cx="32" cy="21" r="2.2" fill={c} /><circle cx="42" cy="37" r="2.2" fill={c} /><circle cx="22" cy="37" r="2.2" fill={c} /></>,
    immuno: <><path d="M32 13l16 6v12c0 10-6.8 18-16 21-9.2-3-16-11-16-21V19l16-6z" fill={c} fillOpacity="0.14" stroke={c} strokeWidth="2.4" strokeLinejoin="round" /><path d="M26 32h12M32 26v12" stroke={c} strokeWidth="2.6" strokeLinecap="round" /></>,
    rheum: <><circle cx="32" cy="32" r="14" fill={c} fillOpacity="0.14" stroke={c} strokeWidth="2.2" strokeDasharray="4 3" /><path d="M25 14v9c0 3 3 5 7 5s7-2 7-5v-9M25 50v-9c0-3 3-5 7-5s7 2 7 5v9" stroke={c} strokeWidth="2.4" strokeLinecap="round" /><circle cx="32" cy="32" r="3" fill={c} /></>,
    ophth: <><path d="M12 32s8-13 20-13 20 13 20 13-8 13-20 13-20-13-20-13z" fill={c} fillOpacity="0.14" stroke={c} strokeWidth="2.4" /><circle cx="32" cy="32" r="6.5" stroke={c} strokeWidth="2.4" /><circle cx="32" cy="32" r="2.5" fill={c} /></>,
    derm: <><rect x="14" y="18" width="36" height="9" rx="3" fill={c} fillOpacity="0.2" stroke={c} strokeWidth="2.1" /><rect x="14" y="30" width="36" height="9" rx="3" fill={c} fillOpacity="0.12" stroke={c} strokeWidth="2.1" /><path d="M16 45h32" stroke={c} strokeWidth="2.3" strokeLinecap="round" strokeDasharray="4 4" /></>,
    pgx: <><rect x="17" y="24" width="30" height="16" rx="8" transform="rotate(-35 32 32)" fill={c} fillOpacity="0.15" stroke={c} strokeWidth="2.4" /><line x1="27" y1="25" x2="37" y2="39" stroke={c} strokeWidth="2.2" /></>,
  };
  return <svg viewBox="0 0 64 64" className={className} fill="none">{paths[primarySystem] || paths.onc}</svg>;
};

// --- Bilingual Copy (EN / ไทย) ---
const COPY = {
  en: {
    isTh: false,
    title: 'Genes Finder',
    subtitle: 'Bidirectional database of human genes, chromosomal loci, inheritance patterns, and genetic diseases',
    creditLine: `${STATS.genes} Curated Genes · ${STATS.diseases} Genetic Diseases · ${STATS.links} Links`,
    discLink: 'Clinical reference only — read disclaimer',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    guides: {
      inherit: 'Inheritance Guide',
      map: 'Relation Map',
      acmg: 'ACMG SF v3.3',
      panels: 'Disease Groups',
      chr: 'Chromosomes',
      testing: 'Testing Guide',
    },
    guideShort: {
      inherit: 'Inherit',
      map: 'Map',
      acmg: 'ACMG',
      panels: 'Groups',
      chr: 'Chr',
      testing: 'Tests',
    },
    searchPlaceholder: 'Search gene (FLT3, BRCA1, HBB), disease (AML, Marfan), group (Oncology, Neurology, Hematology)...',
    searchPlaceholderShort: 'Gene, AML, Oncology, HBB...',
    searchOpen: 'Open search',
    searchClose: 'Clear search',
    sortLabel: 'Sort order',
    sortRelevance: 'Sort: Relevance',
    sortNameAsc: 'Name / Symbol (A–Z)',
    sortNameDesc: 'Name / Symbol (Z–A)',
    sortLinksDesc: 'Most Connected First',
    sortChrAsc: 'Chromosome Order (1–22, X, Y, MT)',
    gridView: 'Cards',
    listView: 'List',
    tableView: 'Table',
    filtersBtn: 'Filters',
    scopeLabel: 'Type',
    scopeAll: 'All',
    scopeGenes: 'Genes',
    scopeDiseases: 'Diseases',
    inheritLabel: 'Inheritance',
    flagsLabel: 'Highlights',
    flagAcmg: 'ACMG SF v3.3',
    flagThai: 'Thailand / SEA',
    flagTx: 'Targeted / Gene Tx',
    flagRepeat: 'Repeat Expansion',
    systemsLabel: 'Disease Group',
    diseaseGroupLabel: 'Disease Group',
    diseaseGroupShort: 'Group',
    filterByGroup: 'Filter by group',
    chrLabel: 'Chr',
    chrAll: 'All Chr',
    clearFilters: 'Clear all filters',
    clearShort: 'Clear',
    legendBtn: 'Key',
    legendTitle: 'Key to Symbols & Colours',
    legendSub: 'One colour carries one meaning throughout Genes Finder',
    countShowing: 'Showing',
    countOf: 'of',
    countEntries: 'entries',
    select: 'Compare',
    selected: 'Selected',
    detailBtn: 'Details',
    detailClose: 'Close',
    backTo: 'Back to',
    geneTag: 'GENE',
    diseaseTag: 'DISEASE',
    acmgBadge: 'ACMG',
    thaiBadge: 'TH / SEA',
    txBadge: 'Targeted / Gene Tx',
    repeatBadge: 'Repeat Exp.',
    linkedDiseases: 'Associated Genetic Diseases',
    causativeGenes: 'Causative / Associated Genes',
    relatedGenes: 'Related / Differential Genes',
    relatedDiseases: 'Related / Overlapping Diseases',
    noDirectMatches: 'No curated entries match the current search and filters.',
    trySearching: 'Quick search:',
    relationPanelTitle: 'Bidirectional Gene ↔ Disease Connections',
    relationMatchedGenes: 'Matched Genes',
    relationMatchedDiseases: 'Matched Diseases',
    relationLinkedDiseases: 'Related Diseases',
    relationLinkedGenes: 'Related / Causative Genes',
    relationDiffGenes: 'Differential Genes (Same Disease)',
    openInMap: 'Visual Map',
    proteinLabel: 'Protein / Function',
    mechLabel: 'Mechanism',
    testingLabel: 'Genetic Testing',
    pearlLabel: 'Clinical Pearl',
    prevalenceLabel: 'Prevalence',
    onsetLabel: 'Typical Onset',
    hallmarksLabel: 'Key Clinical Hallmarks',
    mgmtLabel: 'Management & Precision Therapy',
    aliasesLabel: 'Aliases / Synonyms',
    locusLabel: 'Locus',
    omimLabel: 'OMIM',
    srcShow: 'Show external sources',
    srcHide: 'Hide external sources',
    srcLabel: 'External Databases',
    refsLabel: 'Sources Checked',
    compareTitle: 'Side-by-Side Comparison',
    compareBtn: 'Compare (2)',
    compareNeedTwo: 'Select 1 more gene or disease to compare',
    sharedConnections: 'Shared Connections',
    noShared: 'No direct shared gene/disease overlap',
    liveTitle: 'Need a gene or rare disease outside the curated offline set?',
    liveSub: 'Search ~20,000+ human genes & 7,000+ genetic disorders live via NCBI / MyGene.info or open authoritative databases directly:',
    liveBtn: 'Search Live NCBI / MyGene',
    liveSearching: 'Querying live biomedical APIs...',
    liveOfflineNote: 'Live API lookup is unavailable in offline or restricted preview mode. Use the direct OMIM / NCBI Gene / MedlinePlus links below when connected.',
    liveResultsTitle: 'Live Online Genome Results',
    liveNoHit: 'No live API hits found for this term.',
    tableHint: 'Scroll horizontally to inspect all columns; click any row or linked chip to open details.',
    colName: 'Gene / Disease',
    colType: 'Type',
    colLocus: 'Locus / OMIM',
    colInherit: 'Inheritance',
    colSystems: 'Disease Group',
    colLinks: 'Related Genes / Diseases',
    colTesting: 'Testing Strategy',
    discTitle: 'Clinical Reference Disclaimer',
    discPoints: [
      'Genes Finder is an educational and bedside clinical reference tool for healthcare professionals and students. It does not replace formal medical genetics consultation, laboratory variant classification (ACMG/AMP guidelines), or clinical judgement.',
      'The built-in offline dataset contains high-yield curated genes and genetic disorders; absence of a gene or variant from this reference does not exclude a genetic etiology. Confirm specific variant pathogenicity using ClinVar, OMIM, GeneReviews, and accredited clinical laboratories.',
      'Pharmacogenomic and surveillance recommendations (e.g., ACMG SF v3.3, NCCN, CPIC, Thailand MOPH) evolve over time — verify current guidelines before initiating surgical prophylaxis, chemotherapy adjustments, or targeted therapies.',
    ],
    discReviewed: `Curated dataset: ${STATS.genes} genes · ${STATS.diseases} genetic diseases · ${STATS.links} bidirectional links · Updated Dec 2026`,
    refTitle: 'References & Authoritative Databases',
    changelogTitle: 'Version History',
  },
  th: {
    isTh: true,
    title: 'Genes Finder — ค้นหายีนและโรคทางพันธุกรรม',
    subtitle: 'ฐานข้อมูลเชื่อมโยงสองทิศทางระหว่างยีนมนุษย์ ตำแหน่งโครโมโซม รูปแบบการถ่ายทอด และโรคทางพันธุกรรม',
    creditLine: `${STATS.genes} ยีนคัดสรร · ${STATS.diseases} โรคทางพันธุกรรม · ${STATS.links} ความเชื่อมโยง`,
    discLink: 'ข้อมูลอ้างอิงทางคลินิก — อ่านคำชี้แจง',
    themeToDark: 'สลับเป็นโหมดมืด',
    themeToLight: 'สลับเป็นโหมดสว่าง',
    guides: {
      inherit: 'การถ่ายทอด',
      map: 'แผนผังเชื่อมโยง',
      acmg: 'ACMG SF v3.3',
      panels: 'กลุ่มโรค',
      chr: 'โครโมโซม',
      testing: 'การเลือกการตรวจ',
    },
    guideShort: {
      inherit: 'ถ่ายทอด',
      map: 'แผนผัง',
      acmg: 'ACMG',
      panels: 'กลุ่มโรค',
      chr: 'โครโมฯ',
      testing: 'ตรวจ',
    },
    searchPlaceholder: 'ค้นหายีน (FLT3, BRCA1, HBB), โรค (AML, ธาลัสซีเมีย), หรือกลุ่มโรค (โลหิตวิทยา, มะเร็ง, ระบบประสาท)...',
    searchPlaceholderShort: 'ค้นหายีน AML กลุ่มโรค อาการ...',
    searchOpen: 'เปิดช่องค้นหา',
    searchClose: 'ล้างคำค้นหา',
    sortLabel: 'เรียงลำดับ',
    sortRelevance: 'เรียงตามความเกี่ยวข้อง',
    sortNameAsc: 'ชื่อ / สัญลักษณ์ (A–Z)',
    sortNameDesc: 'ชื่อ / สัญลักษณ์ (Z–A)',
    sortLinksDesc: 'ความเชื่อมโยงมากที่สุด',
    sortChrAsc: 'ลำดับโครโมโซม (1–22, X, Y, MT)',
    gridView: 'การ์ด',
    listView: 'รายการ',
    tableView: 'ตาราง',
    filtersBtn: 'ตัวกรอง',
    scopeLabel: 'ประเภท',
    scopeAll: 'ทั้งหมด',
    scopeGenes: 'ยีน',
    scopeDiseases: 'โรค',
    inheritLabel: 'การถ่ายทอด',
    flagsLabel: 'จุดเด่น',
    flagAcmg: 'ACMG SF v3.3',
    flagThai: 'พบบ่อยในไทย/เอเชีย',
    flagTx: 'มียามุ่งเป้า/ยีนบำบัด',
    flagRepeat: 'ชุดเบสซ้ำ (Repeat)',
    systemsLabel: 'กลุ่มโรค',
    diseaseGroupLabel: 'กลุ่มโรค',
    diseaseGroupShort: 'กลุ่ม',
    filterByGroup: 'กรองตามกลุ่มโรค',
    chrLabel: 'โครโมโซม',
    chrAll: 'ทุกโครโมโซม',
    clearFilters: 'ล้างตัวกรองทั้งหมด',
    clearShort: 'ล้าง',
    legendBtn: 'สัญลักษณ์',
    legendTitle: 'คำอธิบายสัญลักษณ์และสี',
    legendSub: 'แต่ละสีใช้แทนความหมายเดียวอย่างสม่ำเสมอทั้งแอป',
    countShowing: 'แสดง',
    countOf: 'จาก',
    countEntries: 'รายการ',
    select: 'เทียบ',
    selected: 'เลือกแล้ว',
    detailBtn: 'รายละเอียด',
    detailClose: 'ปิด',
    backTo: 'กลับไปที่',
    geneTag: 'ยีน (GENE)',
    diseaseTag: 'โรคพันธุกรรม',
    acmgBadge: 'ACMG',
    thaiBadge: 'ไทย / SEA',
    txBadge: 'ยามุ่งเป้า/ยีนบำบัด',
    repeatBadge: 'ชุดเบสซ้ำ',
    linkedDiseases: 'โรคทางพันธุกรรมที่เกี่ยวข้อง',
    causativeGenes: 'ยีนสาเหตุ / ยีนที่เกี่ยวข้อง',
    relatedGenes: 'ยีนที่เกี่ยวข้อง (โรคเดียวกัน)',
    relatedDiseases: 'โรคที่มีความเชื่อมโยงกัน',
    noDirectMatches: 'ไม่พบข้อมูลที่ตรงกับคำค้นหาและตัวกรองปัจจุบัน',
    trySearching: 'ลองค้นหา:',
    relationPanelTitle: 'ความเชื่อมโยงสองทิศทาง ยีน ↔ โรค',
    relationMatchedGenes: 'ยีนที่ตรงคำค้นหา',
    relationMatchedDiseases: 'โรคที่ตรงคำค้นหา',
    relationLinkedDiseases: 'โรคที่เกี่ยวข้อง',
    relationLinkedGenes: 'ยีนสาเหตุ / ยีนที่เกี่ยวข้อง',
    relationDiffGenes: 'ยีนอื่นที่ทำให้เกิดโรคเดียวกัน',
    openInMap: 'ดูแผนผัง',
    proteinLabel: 'โปรตีน / หน้าที่',
    mechLabel: 'กลไกการเกิดโรค',
    testingLabel: 'การตรวจทางพันธุศาสตร์',
    pearlLabel: 'จุดสำคัญทางคลินิก',
    prevalenceLabel: 'ความชุก',
    onsetLabel: 'อายุที่เริ่มมีอาการ',
    hallmarksLabel: 'อาการและลักษณะเด่น',
    mgmtLabel: 'การดูแลรักษาและยามุ่งเป้า',
    aliasesLabel: 'ชื่อพ้อง / ชื่ออื่น',
    locusLabel: 'ตำแหน่งบนโครโมโซม',
    omimLabel: 'รหัส OMIM',
    srcShow: 'แสดงแหล่งข้อมูลภายนอก',
    srcHide: 'ซ่อนแหล่งข้อมูลภายนอก',
    srcLabel: 'ฐานข้อมูลอ้างอิง',
    refsLabel: 'แหล่งอ้างอิงที่ตรวจสอบแล้ว',
    compareTitle: 'เปรียบเทียบเคียงข้าง',
    compareBtn: 'เปรียบเทียบ (2)',
    compareNeedTwo: 'เลือกเพิ่มอีก 1 ยีนหรือโรคเพื่อเปรียบเทียบ',
    sharedConnections: 'ความเชื่อมโยงที่พบร่วมกัน',
    noShared: 'ไม่มีการเชื่อมโยงยีน/โรคโดยตรงร่วมกัน',
    liveTitle: 'ต้องการค้นหายีนหรือโรคหายากเพิ่มเติมจากฐานข้อมูลออนไลน์?',
    liveSub: 'ค้นหายีนมนุษย์กว่า 20,000+ ยีน และโรคหายากกว่า 7,000+ โรคผ่าน NCBI / MyGene.info หรือเปิดฐานข้อมูลหลักโดยตรง:',
    liveBtn: 'ค้นหาออนไลน์ NCBI / MyGene',
    liveSearching: 'กำลังค้นหาจากฐานข้อมูลออนไลน์...',
    liveOfflineNote: 'ไม่สามารถเชื่อมต่อ API ออนไลน์ได้ในโหมดออฟไลน์หรือกรอบแสดงผลจำกัด สามารถใช้ลิงก์ OMIM / NCBI Gene / MedlinePlus ด้านล่างได้เมื่อเชื่อมต่ออินเทอร์เน็ต',
    liveResultsTitle: 'ผลการค้นหาจากฐานข้อมูลออนไลน์',
    liveNoHit: 'ไม่พบผลลัพธ์ออนไลน์สำหรับคำนี้',
    tableHint: 'เลื่อนซ้าย-ขวาเพื่อดูคอลัมน์ทั้งหมด คลิกแถวหรือป้ายยีน/โรคเพื่อเปิดรายละเอียด',
    colName: 'ยีน / โรคทางพันธุกรรม',
    colType: 'ประเภท',
    colLocus: 'ตำแหน่ง / OMIM',
    colInherit: 'การถ่ายทอด',
    colSystems: 'กลุ่มโรค',
    colLinks: 'ยีน / โรคที่เกี่ยวข้อง',
    colTesting: 'แนวทางการตรวจ',
    discTitle: 'คำชี้แจงการใช้งานทางคลินิก',
    discPoints: [
      'Genes Finder เป็นเครื่องมืออ้างอิงเพื่อการศึกษาและการดูแลผู้ป่วยเบื้องต้นสำหรับบุคลากรทางการแพทย์และนักศึกษา ไม่สามารถใช้แทนการปรึกษาแพทย์เวชพันธุศาสตร์ การแปลผลการกลายพันธุ์ตามเกณฑ์ ACMG/AMP หรือดุลยพินิจทางคลินิกได้',
      'ฐานข้อมูลออฟไลน์รวบรวมยีนและโรคทางพันธุกรรมที่สำคัญทางคลินิก การไม่พบยีนในฐานข้อมูลไม่ได้ตัดโอกาสการเกิดโรคทางพันธุกรรม ควรตรวจสอบเพิ่มเติมจาก ClinVar, OMIM, GeneReviews และห้องปฏิบัติการที่ได้มาตรฐาน',
      'แนวทางการตรวจคัดกรอง เภสัชพันธุศาสตร์ และการรักษามุ่งเป้า (ACMG SF v3.3, CPIC, กรมวิทยาศาสตร์การแพทย์) มีการปรับปรุงอย่างต่อเนื่อง โปรดตรวจสอบแนวทางล่าสุดก่อนตัดสินใจรักษา',
    ],
    discReviewed: `ฐานข้อมูลคัดสรร: ${STATS.genes} ยีน · ${STATS.diseases} โรค · ${STATS.links} ความเชื่อมโยง · อัปเดต ธ.ค. 2026`,
    refTitle: 'เอกสารอ้างอิงและฐานข้อมูลหลัก',
    changelogTitle: 'ประวัติการอัปเดต',
  },
};

const QUICK_EXAMPLES = ['AML', 'BRCA1', 'HBB', 'ธาลัสซีเมีย', 'Rheumatology', 'SLE', 'Oncology', 'Neurology', 'Hematology', 'HLA-B*15:02'];

const chrRank = (chr) => {
  if (!chr) return 99;
  const n = parseInt(chr, 10);
  if (!Number.isNaN(n)) return n;
  if (chr === 'X') return 23;
  if (chr === 'Y') return 24;
  if (chr === 'MT') return 25;
  return 98;
};

// --- Small Reusable Chips ---
const InheritanceChip = ({ code, isTh, compact = false }) => {
  const m = INHERITANCE_META[code];
  if (!m) return null;
  return (
    <span title={isTh ? m.th : m.en} className={`text-[10px] font-bold rounded border ${compact ? 'px-1 py-px' : 'px-1.5 py-0.5'} leading-none whitespace-nowrap ${m.chip}`}>
      {isTh ? m.shortTh : m.shortEn}
    </span>
  );
};

const SystemChip = ({ code, isTh, onSelect = null, compact = false }) => {
  const s = SYSTEM_META[code];
  if (!s) return null;
  const label = isTh ? s.th : s.en;
  const dot = <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: SYSTEM_HEX[code] || '#4f46e5' }} aria-hidden="true" />;
  const cls = `inline-flex items-center gap-1 text-[10px] font-bold rounded-full border ${compact ? 'px-1.5 py-px' : 'px-2 py-0.5'} leading-none whitespace-nowrap ${s.badge}`;
  if (onSelect) {
    return (
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onSelect(code); }}
        title={isTh ? `กรองกลุ่มโรค: ${label}` : `Filter by Disease Group: ${label}`}
        className={`${cls} hover:ring-1 hover:ring-indigo-400 active:scale-95 transition-all cursor-pointer`}
      >
        {dot}<span>{label}</span>
      </button>
    );
  }
  return (
    <span className={cls}>
      {dot}<span>{label}</span>
    </span>
  );
};

const FlagBadges = ({ item, t }) => (
  <>
    {item.acmg && <span className="text-[10px] font-bold rounded border px-1.5 py-0.5 leading-none whitespace-nowrap border-rose-200 bg-rose-50 text-rose-700">{t.acmgBadge}</span>}
    {item.thaiHighlight && <span className="text-[10px] font-bold rounded border px-1.5 py-0.5 leading-none whitespace-nowrap border-emerald-200 bg-emerald-50 text-emerald-700">{t.thaiBadge}</span>}
    {item.targetedTx && <span className="text-[10px] font-bold rounded border px-1.5 py-0.5 leading-none whitespace-nowrap border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700 inline-flex items-center gap-0.5"><Sparkles className="w-2.5 h-2.5" /> {t.txBadge}</span>}
    {item.repeatExpansion && <span className="text-[10px] font-bold rounded border px-1.5 py-0.5 leading-none whitespace-nowrap border-amber-200 bg-amber-50 text-amber-800">{t.repeatBadge}</span>}
  </>
);

// --- Bidirectional Relation Highlight Panel (appears when searching) ---
const RelationDiscoveryBanner = ({ query, directGenes, directDiseases, onOpenItem, onOpenMap, t }) => {
  if (!query.trim()) return null;

  // Compute connected diseases from direct genes & connected genes from direct diseases
  const linkedDiseaseMap = new Map();
  const diffGeneMap = new Map();
  directGenes.forEach(g => {
    g.diseaseIds.forEach(did => {
      if (DISEASE_MAP[did]) linkedDiseaseMap.set(did, DISEASE_MAP[did]);
    });
    g.relatedGeneIds.forEach(otherGid => {
      if (!directGenes.some(dg => dg.id === otherGid) && GENE_MAP[otherGid]) {
        diffGeneMap.set(otherGid, GENE_MAP[otherGid]);
      }
    });
  });

  const causativeGeneMap = new Map();
  const overlapDiseaseMap = new Map();
  directDiseases.forEach(d => {
    d.geneIds.forEach(gid => {
      if (GENE_MAP[gid]) causativeGeneMap.set(gid, GENE_MAP[gid]);
    });
    d.relatedDiseaseIds.forEach(otherDid => {
      if (!directDiseases.some(dd => dd.id === otherDid) && DISEASE_MAP[otherDid]) {
        overlapDiseaseMap.set(otherDid, DISEASE_MAP[otherDid]);
      }
    });
  });

  const allRelatedDiseases = Array.from(new Map([...linkedDiseaseMap, ...overlapDiseaseMap]).values());
  const allRelatedGenes = Array.from(new Map([...causativeGeneMap, ...diffGeneMap]).values());

  if (directGenes.length === 0 && directDiseases.length === 0) return null;

  const anchorItem = directGenes[0] || directDiseases[0];

  return (
    <section className="mb-4 rounded-xl md:rounded-2xl border border-indigo-200 bg-indigo-50 p-3.5 md:p-4 shadow-sm animate-in fade-in slide-in-from-top-2" data-relation-banner>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <NetworkIcon className="w-4 h-4 text-indigo-600 shrink-0" />
          <h2 className="text-xs md:text-sm font-extrabold text-indigo-900 tracking-tight break-words">
            {t.relationPanelTitle} — “{query.trim()}”
          </h2>
        </div>
        {anchorItem && (
          <button
            onClick={() => onOpenMap(anchorItem)}
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold shadow-sm transition-colors"
          >
            <NetworkIcon className="w-3.5 h-3.5" /> {t.openInMap}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {/* Related / Causative Genes Column */}
        <div className="bg-white rounded-xl border border-slate-200 p-2.5 md:p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center justify-between">
            <span>{directDiseases.length > 0 && directGenes.length === 0 ? t.relationLinkedGenes : t.relationDiffGenes}</span>
            <span className="tabular-nums text-indigo-600">{(directGenes.length + allRelatedGenes.filter(g => !directGenes.some(x => x.id === g.id)).length)}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {directGenes.slice(0, 8).map(g => (
              <button key={g.id} onClick={() => onOpenItem(g)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-indigo-300 bg-indigo-600 text-white text-[11px] font-bold shadow-sm hover:bg-indigo-500 transition-colors">
                <span>{g.symbol}</span>
                <span className="text-[10px] opacity-80 font-medium">{g.locus}</span>
              </button>
            ))}
            {allRelatedGenes.filter(g => !directGenes.some(x => x.id === g.id)).slice(0, 14).map(g => (
              <button key={g.id} onClick={() => onOpenItem(g)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100 text-[11px] font-bold transition-colors">
                <span>{g.symbol}</span>
                <span className="text-[10px] text-slate-500 font-medium">{g.locus}</span>
              </button>
            ))}
            {directGenes.length === 0 && allRelatedGenes.length === 0 && (
              <span className="text-[11px] text-slate-500 italic">—</span>
            )}
          </div>
        </div>

        {/* Related / Linked Diseases Column */}
        <div className="bg-white rounded-xl border border-slate-200 p-2.5 md:p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center justify-between">
            <span>{t.relationLinkedDiseases}</span>
            <span className="tabular-nums text-emerald-700">{(directDiseases.length + allRelatedDiseases.filter(d => !directDiseases.some(x => x.id === d.id)).length)}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {directDiseases.slice(0, 6).map(d => (
              <button key={d.id} onClick={() => onOpenItem(d)}
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md border border-emerald-600 bg-emerald-600 text-white text-[11px] font-bold shadow-sm hover:bg-emerald-500 transition-colors text-left">
                <span>{t.isTh && d.thName ? d.thName : d.name}</span>
                {d.systems[0] && SYSTEM_META[d.systems[0]] && (
                  <span className="text-[9px] font-bold px-1 py-px rounded bg-white/20 text-white whitespace-nowrap">
                    {t.isTh ? SYSTEM_META[d.systems[0]].th : SYSTEM_META[d.systems[0]].en}
                  </span>
                )}
              </button>
            ))}
            {allRelatedDiseases.filter(d => !directDiseases.some(x => x.id === d.id)).slice(0, 10).map(d => (
              <button key={d.id} onClick={() => onOpenItem(d)}
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-[11px] font-bold transition-colors text-left">
                {d.systems[0] && <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: SYSTEM_HEX[d.systems[0]] || '#059669' }} aria-hidden="true" />}
                <span>{t.isTh && d.thName ? d.thName : d.name}</span>
              </button>
            ))}
            {directDiseases.length === 0 && allRelatedDiseases.length === 0 && (
              <span className="text-[11px] text-slate-500 italic">—</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Detail Modal (Gene or Disease with Bidirectional Cross-Jump & History) ---
const DetailModal = ({ item, history, onBack, onJump, onClose, isSelected, onToggleSelect, onOpenMap, onSelectSystem, t }) => {
  const [showSrc, setShowSrc] = useState(() => { try { return localStorage.getItem('gf-show-sources') === '1'; } catch (e) { return false; } });
  const toggleSrc = () => setShowSrc(v => { try { localStorage.setItem('gf-show-sources', v ? '0' : '1'); } catch (e) {} return !v; });

  const isGene = item.kind === 'gene';
  const primarySys = item.systems[0] || 'onc';
  const titleText = isGene ? item.symbol : (t.isTh && item.thName ? item.thName : item.name);
  const subtitleText = isGene ? item.name : (t.isTh && item.thName ? item.name : (item.thName || item.synonyms.join(' · ')));

  const linkedDiseases = isGene ? item.diseaseIds.map(id => DISEASE_MAP[id]).filter(Boolean) : [];
  const relatedGenes = isGene ? item.relatedGeneIds.map(id => GENE_MAP[id]).filter(Boolean) : [];
  const causativeGenes = !isGene ? item.geneIds.map(id => GENE_MAP[id]).filter(Boolean) : [];
  const relatedDiseases = !isGene ? item.relatedDiseaseIds.map(id => DISEASE_MAP[id]).filter(Boolean) : [];

  const qEnc = encodeURIComponent(isGene ? item.symbol : item.name);
  const validOmim = /^\d{6}$/.test(String(item.omim || ''));
  const externalLinks = [
    validOmim
      ? { label: `OMIM #${item.omim}`, url: `https://omim.org/entry/${item.omim}` }
      : { label: 'OMIM Search', url: `https://omim.org/search?search=${qEnc}` },
    isGene
      ? { label: `NCBI Gene (${item.symbol})`, url: `https://www.ncbi.nlm.nih.gov/gene/?term=${qEnc}%5BGene+Name%5D+AND+human%5BOrganism%5D` }
      : { label: 'MedlinePlus Genetics', url: `https://medlineplus.gov/genetics/condition/?query=${qEnc}` },
    { label: 'ClinGen', url: `https://search.clinicalgenome.org/kb/gene-validity?search=${qEnc}` },
    { label: 'GeneReviews', url: `https://www.ncbi.nlm.nih.gov/books/NBK1116/?term=${qEnc}` },
    { label: 'Orphanet', url: `https://www.orpha.net/en/disease/search?query=${qEnc}` },
  ];

  const section = (title, children) => (
    <section className="bg-slate-50 rounded-xl border border-slate-200 p-3 sm:p-4">
      <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">{title}</h3>
      {children}
    </section>
  );

  const row = (label, value) => (
    <div className="py-1.5 border-b border-slate-200 last:border-b-0 text-xs flex justify-between items-start gap-3 min-w-0">
      <span className="text-slate-500 font-medium break-words min-w-0">{label}</span>
      <span className="font-bold text-slate-800 text-right break-words shrink-0 max-w-[65%]">{value}</span>
    </div>
  );

  return (
    <div role="dialog" aria-modal="true" className="gf-modal-backdrop bg-white" data-detail-modal>
      <div className="gf-modal-sheet bg-white animate-in fade-in duration-150">
        {/* Modal Header */}
        <div className="border-b border-slate-200 bg-slate-50 shrink-0 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="max-w-4xl mx-auto w-full flex flex-col gap-2">
          {history.length > 0 && (
            <button onClick={onBack} className="self-start inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 hover:underline">
              <ArrowLeft className="w-3.5 h-3.5" /> {t.backTo} {history[history.length - 1].kind === 'gene' ? history[history.length - 1].symbol : history[history.length - 1].name}
            </button>
          )}
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-white border border-slate-200 shrink-0">
              {isGene
                ? <ChromosomeBadgeIcon chr={item.chr} locus={item.locus} primarySystem={primarySys} className="w-11 h-11 sm:w-14 sm:h-14" />
                : <DiseaseEmblemIcon primarySystem={primarySys} className="w-11 h-11 sm:w-14 sm:h-14" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${isGene ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white'}`}>
                  {isGene ? t.geneTag : t.diseaseTag}
                </span>
                {isGene && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-mono">{item.locus}</span>}
                {validOmim && <span className="text-[10px] font-bold text-slate-500">OMIM #{item.omim}</span>}
                <FlagBadges item={item} t={t} />
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-800 leading-tight break-words">{titleText}</h2>
              {subtitleText && <p className="text-xs sm:text-sm font-medium text-slate-600 mt-0.5 break-words">{subtitleText}</p>}
            </div>
            <button onClick={onClose} className="p-2 -m-1 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full transition-colors shrink-0" aria-label={t.detailClose}><X className="w-5 h-5" /></button>
          </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="gf-modal-body bg-white px-4 py-4 sm:px-6 sm:py-5">
          <div className="max-w-4xl mx-auto w-full flex flex-col gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{t.diseaseGroupLabel}:</span>
              {item.systems.map(s => <SystemChip key={s} code={s} isTh={t.isTh} onSelect={onSelectSystem} />)}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{t.inheritLabel}:</span>
              {item.inheritance.map(c => <InheritanceChip key={c} code={c} isTh={t.isTh} />)}
            </div>
          </div>

          {isGene ? (
            <>
              {/* Linked Genetic Diseases — Primary Bidirectional Bridge */}
              {section(`${t.linkedDiseases} (${linkedDiseases.length})`, (
                <div className="flex flex-col gap-2">
                  {linkedDiseases.map(d => (
                    <button key={d.id} onClick={() => onJump(d)}
                      className="w-full text-left p-2.5 rounded-lg border border-emerald-200 bg-white hover:bg-emerald-50 transition-colors flex items-center justify-between gap-2 group">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs sm:text-sm font-extrabold text-slate-800 group-hover:text-emerald-800">{t.isTh && d.thName ? d.thName : d.name}</span>
                          {d.inheritance.map(c => <InheritanceChip key={c} code={c} isTh={t.isTh} compact />)}
                          {d.systems.map(s => <SystemChip key={s} code={s} isTh={t.isTh} compact />)}
                        </div>
                        {t.isTh && d.thName && <p className="text-[11px] text-slate-500 mt-0.5">{d.name}</p>}
                        <p className="text-[11px] text-slate-600 mt-0.5 leading-snug break-words">{d.hallmarks[0]}</p>
                      </div>
                      <span className="text-xs font-bold text-emerald-700 shrink-0">›</span>
                    </button>
                  ))}
                </div>
              ))}

              {/* Related / Differential Genes */}
              {relatedGenes.length > 0 && section(`${t.relatedGenes} (${relatedGenes.length})`, (
                <div className="flex flex-wrap gap-1.5">
                  {relatedGenes.map(rg => (
                    <button key={rg.id} onClick={() => onJump(rg)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-indigo-200 bg-white hover:bg-indigo-50 text-indigo-700 text-xs font-bold transition-colors">
                      <span>{rg.symbol}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{rg.locus}</span>
                    </button>
                  ))}
                </div>
              ))}

              {/* Molecular & Clinical Facts */}
              {section(t.proteinLabel, (
                <div>
                  {row(t.locusLabel, `Chr ${item.chr} (${item.locus})`)}
                  {item.aliases.length > 0 && row(t.aliasesLabel, item.aliases.join(', '))}
                  {row(t.proteinLabel, item.protein)}
                  {row(t.mechLabel, item.mechanism)}
                  {row(t.testingLabel, item.testing)}
                </div>
              ))}

              <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3.5 text-xs text-indigo-900 leading-relaxed">
                <span className="font-extrabold uppercase tracking-wider text-[10px] block text-indigo-700 mb-1">{t.pearlLabel}</span>
                {item.clinicalNote}
              </div>
            </>
          ) : (
            <>
              {/* Causative / Associated Genes — Primary Bidirectional Bridge */}
              {section(`${t.causativeGenes} (${causativeGenes.length})`, (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {causativeGenes.map(g => (
                    <button key={g.id} onClick={() => onJump(g)}
                      className="text-left p-2.5 rounded-lg border border-indigo-200 bg-white hover:bg-indigo-50 transition-colors flex items-center justify-between gap-2 group">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-sm font-extrabold text-indigo-700 group-hover:text-indigo-900">{g.symbol}</span>
                          <span className="text-[10px] font-bold font-mono text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">{g.locus}</span>
                          {g.acmg && <span className="text-[10px] font-bold px-1 py-px rounded border border-rose-200 bg-rose-50 text-rose-700">ACMG</span>}
                        </div>
                        <p className="text-[11px] text-slate-600 mt-0.5 leading-snug break-words">{g.name}</p>
                      </div>
                      <span className="text-xs font-bold text-indigo-600 shrink-0">›</span>
                    </button>
                  ))}
                </div>
              ))}

              {/* Related / Overlapping Diseases */}
              {relatedDiseases.length > 0 && section(`${t.relatedDiseases} (${relatedDiseases.length})`, (
                <div className="flex flex-wrap gap-1.5">
                  {relatedDiseases.map(rd => (
                    <button key={rd.id} onClick={() => onJump(rd)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-emerald-200 bg-white hover:bg-emerald-50 text-emerald-800 text-xs font-bold transition-colors text-left">
                      {rd.systems[0] && <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: SYSTEM_HEX[rd.systems[0]] || '#059669' }} aria-hidden="true" />}
                      <span>{t.isTh && rd.thName ? rd.thName : rd.name}</span>
                    </button>
                  ))}
                </div>
              ))}

              {/* Key Clinical Hallmarks */}
              {section(t.hallmarksLabel, (
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 leading-relaxed">
                  {item.hallmarks.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              ))}

              {/* Epidemiology & Testing */}
              {section(t.testingLabel, (
                <div>
                  {row(t.prevalenceLabel, item.prevalence)}
                  {row(t.onsetLabel, item.onset)}
                  {item.synonyms.length > 0 && row(t.aliasesLabel, item.synonyms.join(', '))}
                  {row(t.testingLabel, item.testing)}
                </div>
              ))}

              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900 leading-relaxed">
                <span className="font-extrabold uppercase tracking-wider text-[10px] block text-emerald-700 mb-1">{t.mgmtLabel}</span>
                {item.management}
              </div>
            </>
          )}

          {/* Sources this entry was checked against */}
          {item.refs && section(t.refsLabel, (
            <ul className="flex flex-col text-xs text-slate-600 leading-relaxed">
              {item.refs.map(k => SOURCES[k]).map(r => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="block py-1.5 text-indigo-600 hover:underline break-words">{r.cite} <ExternalLink className="w-3 h-3 inline" /></a>
                </li>
              ))}
            </ul>
          ))}

          {/* External Sources (folded behind Show sources toggle, Bedside UI pattern) */}
          {showSrc && (
            <section className="bg-slate-50 rounded-xl border border-slate-200 p-3">
              <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">{t.srcLabel}</h3>
              <div className="flex flex-wrap gap-1.5">
                {externalLinks.map(l => (
                  <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 bg-white hover:border-indigo-300 text-indigo-600 text-[11px] font-bold">
                    {l.label} <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </section>
          )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="border-t border-slate-200 bg-slate-50 shrink-0 px-4 py-3 sm:px-6">
          <div className="max-w-4xl mx-auto w-full flex flex-wrap items-center justify-end gap-2">
          <button onClick={toggleSrc} aria-pressed={showSrc}
            className={`mr-auto flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-bold border transition-colors ${showSrc ? 'bg-slate-100 text-slate-800 border-slate-300' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'}`}>
            <BookOpen className="w-3.5 h-3.5" /> {showSrc ? t.srcHide : t.srcShow}
          </button>
          <button onClick={() => onOpenMap(item)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100 transition-colors">
            <NetworkIcon className="w-3.5 h-3.5" /> {t.openInMap}
          </button>
          <button onClick={onToggleSelect}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border transition-colors ${isSelected ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'}`}>
            {isSelected ? <Check className="w-3.5 h-3.5" /> : <CompareIcon className="w-3.5 h-3.5" />} {isSelected ? t.selected : t.select}
          </button>
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700 transition-colors">{t.detailClose}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Guide Modal 1: Inheritance Patterns ---
const InheritanceGuideModal = ({ t, onClose, onApplyFilter }) => (
  <div role="dialog" aria-modal="true" className="gf-modal-backdrop bg-white">
    <div className="gf-modal-sheet bg-white animate-in fade-in duration-150">
      <div className="border-b border-slate-200 bg-slate-50 shrink-0 px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="max-w-4xl mx-auto w-full flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-800">{t.guides.inherit}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.isTh ? 'รูปแบบการถ่ายทอด ความเสี่ยงเกิดซ้ำ และลักษณะเด่นในพงศาวลี — คลิกเพื่อกรองฐานข้อมูล' : 'Recurrence risks and pedigree clues — click any pattern to filter the database'}</p>
        </div>
        <button onClick={onClose} className="p-2 -m-1 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full shrink-0" aria-label={t.detailClose}><X className="w-5 h-5" /></button>
        </div>
      </div>
      <div className="gf-modal-body bg-white px-4 py-4 sm:px-6 sm:py-5">
        <div className="max-w-4xl mx-auto w-full flex flex-col gap-2.5">
        {Object.values(INHERITANCE_META).map(m => {
          const gCount = GENES.filter(g => g.inheritance.includes(m.code)).length;
          const dCount = DISEASES.filter(d => d.inheritance.includes(m.code)).length;
          return (
            <div key={m.code} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <InheritanceChip code={m.code} isTh={t.isTh} />
                  <span className="text-sm font-extrabold text-slate-800">{t.isTh ? m.th : m.en}</span>
                </div>
                <button onClick={() => { onApplyFilter(m.code); onClose(); }}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-md border border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-50">
                  {gCount} {t.scopeGenes} · {dCount} {t.scopeDiseases} ›
                </button>
              </div>
              <p className="text-xs text-slate-700"><span className="font-bold text-slate-500">{t.isTh ? 'ความเสี่ยงเกิดซ้ำ:' : 'Recurrence:'}</span> {t.isTh ? m.riskTh : m.riskEn}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{t.isTh ? m.clueTh : m.clueEn}</p>
            </div>
          );
        })}
        </div>
      </div>
      <div className="border-t border-slate-200 bg-slate-50 shrink-0 px-4 py-3 sm:px-6">
        <div className="max-w-4xl mx-auto w-full flex justify-end">
        <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700">{t.detailClose}</button>
        </div>
      </div>
    </div>
  </div>
);

// --- Guide Modal 2: Interactive Gene <-> Disease Relationship Map ---
const RelationshipMapModal = ({ initialItem, t, onClose, onOpenDetail }) => {
  const [center, setCenter] = useState(initialItem || GENE_MAP['g-brca1']);
  const [pickQuery, setPickQuery] = useState('');

  const quickPicks = useMemo(() => {
    const q = pickQuery.trim().toLowerCase();
    if (!q) return [GENE_MAP['g-brca1'], GENE_MAP['g-hbb'], GENE_MAP['g-scn5a'], GENE_MAP['g-lmna'], DISEASE_MAP['d-hboc'], DISEASE_MAP['d-lynch'], DISEASE_MAP['d-hcm'], DISEASE_MAP['d-lqts']];
    return [...GENES, ...DISEASES].filter(x => x.searchBlob.includes(q)).slice(0, 10);
  }, [pickQuery]);

  const isGene = center.kind === 'gene';
  const primaryNodes = isGene
    ? center.diseaseIds.map(id => DISEASE_MAP[id]).filter(Boolean)
    : center.geneIds.map(id => GENE_MAP[id]).filter(Boolean);
  const secondaryNodes = isGene
    ? center.relatedGeneIds.map(id => GENE_MAP[id]).filter(Boolean)
    : center.relatedDiseaseIds.map(id => DISEASE_MAP[id]).filter(Boolean);

  // Compute radial hub-and-spoke coordinates for SVG
  const svgW = 560, svgH = 290, cx = svgW / 2, cy = svgH / 2;
  const maxPrimary = primaryNodes.slice(0, 8);
  const nodePositions = maxPrimary.map((n, i) => {
    const angle = (i / Math.max(1, maxPrimary.length)) * Math.PI * 2 - Math.PI / 2;
    const rx = maxPrimary.length > 4 ? 195 : 175;
    const ry = maxPrimary.length > 4 ? 105 : 95;
    return { node: n, x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry };
  });

  return (
    <div role="dialog" aria-modal="true" className="gf-modal-backdrop bg-white">
      <div className="gf-modal-sheet bg-white animate-in fade-in duration-150">
        <div className="border-b border-slate-200 bg-slate-50 shrink-0 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="max-w-4xl mx-auto w-full flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-800">{t.guides.map}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.isTh ? 'คลิกโหนดใดก็ได้เพื่อย้ายศูนย์กลางและสำรวจความเชื่อมโยงระหว่างยีนและโรค' : 'Click any node to pivot the network and explore Gene ↔ Disease relationships'}</p>
          </div>
          <button onClick={onClose} className="p-2 -m-1 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full shrink-0" aria-label={t.detailClose}><X className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="gf-modal-body bg-white px-4 py-4 sm:px-6 sm:py-5">
          <div className="max-w-4xl mx-auto w-full flex flex-col gap-3">
          {/* Quick switcher */}
          <div className="flex flex-col gap-2">
            <input type="text" value={pickQuery} onChange={e => setPickQuery(e.target.value)}
              placeholder={t.isTh ? 'พิมพ์ชื่อยีนหรือโรคเพื่อสลับศูนย์กลางแผนผัง...' : 'Type any gene or disease to pivot map...'}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <div className="flex flex-wrap gap-1.5">
              {quickPicks.map(item => (
                <button key={item.id} onClick={() => setCenter(item)}
                  className={`px-2 py-1 rounded-md text-[11px] font-bold border transition-colors ${center.id === item.id ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}>
                  {item.kind === 'gene' ? item.symbol : (t.isTh && item.thName ? item.thName : item.name)}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive SVG Network Diagram */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2 overflow-x-auto">
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full min-w-[460px] h-auto">
              {/* Edges */}
              {nodePositions.map(({ node, x, y }) => (
                <line key={'e-' + node.id} x1={cx} y1={cy} x2={x} y2={y} stroke={isGene ? '#10b981' : '#6366f1'} strokeWidth="2" strokeDasharray="4 3" opacity="0.6" />
              ))}
              {/* Outer Linked Nodes */}
              {nodePositions.map(({ node, x, y }) => {
                const label = node.kind === 'gene' ? node.symbol : (node.name.length > 22 ? node.name.slice(0, 21) + '…' : node.name);
                const w = Math.max(82, Math.min(168, label.length * 6.8 + 20));
                return (
                  <g key={node.id} onClick={() => setCenter(node)} style={{ cursor: 'pointer' }}>
                    <rect x={x - w / 2} y={y - 16} width={w} height="32" rx="9" fill={node.kind === 'gene' ? '#eef2ff' : '#ecfdf5'} stroke={node.kind === 'gene' ? '#6366f1' : '#10b981'} strokeWidth="1.6" />
                    <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={node.kind === 'gene' ? '#3730a3' : '#065f46'} fontFamily="IBM Plex Sans, sans-serif">{label}</text>
                  </g>
                );
              })}
              {/* Center Hub Node */}
              <g onClick={() => { onOpenDetail(center); onClose(); }} style={{ cursor: 'pointer' }}>
                <rect x={cx - 86} y={cy - 24} width="172" height="48" rx="12" fill={isGene ? '#4f46e5' : '#059669'} />
                <text x={cx} y={cy - 2} textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff" fontFamily="IBM Plex Sans, sans-serif">
                  {isGene ? center.symbol : (center.name.length > 20 ? center.name.slice(0, 19) + '…' : center.name)}
                </text>
                <text x={cx} y={cy + 14} textAnchor="middle" fontSize="10" fontWeight="600" fill="#e0e7ff" fontFamily="IBM Plex Sans, sans-serif">
                  {isGene ? `${center.locus} · ${primaryNodes.length} disease(s)` : `${primaryNodes.length} causative gene(s)`}
                </text>
              </g>
            </svg>
          </div>

          {/* 2nd-hop Related Connections */}
          {secondaryNodes.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                {isGene ? t.relatedGenes : t.relatedDiseases} ({secondaryNodes.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {secondaryNodes.map(sn => (
                  <button key={sn.id} onClick={() => setCenter(sn)}
                    className="px-2 py-1 rounded-md border border-slate-200 bg-white hover:border-indigo-300 text-xs font-bold text-slate-700 hover:text-indigo-700">
                    {sn.kind === 'gene' ? `${sn.symbol} (${sn.locus})` : (t.isTh && sn.thName ? sn.thName : sn.name)}
                  </button>
                ))}
              </div>
            </div>
          )}
          </div>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 shrink-0 px-4 py-3 sm:px-6">
          <div className="max-w-4xl mx-auto w-full flex justify-between items-center gap-2">
          <button onClick={() => { onOpenDetail(center); onClose(); }} className="px-3.5 py-2 rounded-lg text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500">
            {t.detailBtn}: {isGene ? center.symbol : center.name} ›
          </button>
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700">{t.detailClose}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Guide Modal 3: ACMG SF v3.3 Actionable Genes ---
const ACMG_CANCER = new Set(['APC','BMPR1A','BRCA1','BRCA2','MAX','MEN1','MLH1','MSH2','MSH6','MUTYH','NF2','PALB2','PMS2','PTEN','RB1','RET','SDHAF2','SDHB','SDHC','SDHD','SMAD4','STK11','TMEM127','TP53','TSC1','TSC2','VHL','WT1']);
const ACMG_CARDIO = new Set(['ACTA2','ACTC1','APOB','BAG3','CALM1','CALM2','CALM3','CASQ2','COL3A1','DES','DSC2','DSG2','DSP','FBN1','FLNC','KCNH2','KCNQ1','LDLR','LMNA','MYBPC3','MYH11','MYH7','MYL2','MYL3','PCSK9','PKP2','PLN','PRKAG2','RBM20','RYR2','SCN5A','SMAD3','TGFBR1','TGFBR2','TMEM43','TNNC1','TNNI3','TNNT2','TPM1','TRDN','TTN']);
const ACMG_METAB  = new Set(['ABCD1','BTD','CYP27A1','GAA','GLA','OTC']);

const AcmgModal = ({ t, onClose, onOpenDetail, onFilterAcmg }) => {
  const acmgGenes = useMemo(() => GENES.filter(g => g.acmg), []);
  const groups = [
    { id: 'onc', label: t.isTh ? 'กลุ่มโรคมะเร็งและเนื้องอกพันธุกรรม' : 'Cancer & Tumor Predisposition', list: acmgGenes.filter(g => ACMG_CANCER.has(g.symbol)) },
    { id: 'cardio', label: t.isTh ? 'กลุ่มโรคหัวใจ หลอดเลือด และไขมัน' : 'Cardiovascular, Aortopathy & Lipids', list: acmgGenes.filter(g => ACMG_CARDIO.has(g.symbol)) },
    { id: 'metab', label: t.isTh ? 'โรคเมแทบอลิซึมแต่กำเนิด (IEM)' : 'Inborn Errors of Metabolism', list: acmgGenes.filter(g => ACMG_METAB.has(g.symbol)) },
    { id: 'other', label: t.isTh ? 'กลุ่มโรคสำคัญอื่น ๆ (HHT, เหล็ก/ทองแดง, ดมยาสลบ, MODY, ตา, hATTR)' : 'Miscellaneous Actionable (HHT, Iron/Copper, Anesthesia, MODY, Ocular, hATTR)', list: acmgGenes.filter(g => !ACMG_CANCER.has(g.symbol) && !ACMG_CARDIO.has(g.symbol) && !ACMG_METAB.has(g.symbol)) },
  ];
  return (
    <div role="dialog" aria-modal="true" className="gf-modal-backdrop bg-white">
      <div className="gf-modal-sheet bg-white animate-in fade-in duration-150">
        <div className="border-b border-slate-200 bg-slate-50 shrink-0 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="max-w-4xl mx-auto w-full flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-800">ACMG SF v3.3 — {t.isTh ? 'ยีนที่มีแนวทางป้องกันและรักษาชัดเจน' : 'Clinically Actionable Secondary Findings'}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.isTh ? `ครบทั้ง ${acmgGenes.length} ยีนตามเกณฑ์ ACMG SF v3.3 อย่างเป็นทางการที่แนะนำให้รายงานผลเมื่อตรวจ WES/WGS` : `Complete official ${acmgGenes.length}-gene ACMG SF v3.3 list recommended for reporting on clinical exome/genome sequencing`}</p>
          </div>
          <button onClick={onClose} className="p-2 -m-1 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full shrink-0" aria-label={t.detailClose}><X className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="gf-modal-body bg-white px-4 py-4 sm:px-6 sm:py-5">
          <div className="max-w-4xl mx-auto w-full flex flex-col gap-3">
          {groups.map(gr => (
            <section key={gr.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-rose-700 mb-2">{gr.label} ({gr.list.length})</h3>
              <div className="flex flex-wrap gap-1.5">
                {gr.list.map(g => (
                  <button key={g.id} onClick={() => { onOpenDetail(g); onClose(); }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-xs font-extrabold text-slate-800 transition-colors">
                    <span className="text-rose-700">{g.symbol}</span>
                    <span className="text-[10px] font-medium text-slate-500">· {DISEASE_MAP[g.diseaseIds[0]]?.name.split('(')[0].trim()}</span>
                  </button>
                ))}
              </div>
            </section>
          ))}
          </div>
        </div>
        <div className="border-t border-slate-200 bg-slate-50 shrink-0 px-4 py-3 sm:px-6">
          <div className="max-w-4xl mx-auto w-full flex justify-between items-center gap-2">
          <button onClick={() => { onFilterAcmg(); onClose(); }} className="px-3.5 py-2 rounded-lg text-xs font-bold bg-rose-600 text-white hover:bg-rose-500">
            {t.isTh ? 'กรองแสดงเฉพาะ ACMG ในหน้าหลัก' : 'Filter Main List to ACMG SF v3.3'}
          </button>
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700">{t.detailClose}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Guide Modal 4: Disease Group Panels ---
const PanelsModal = ({ t, onClose, onApplySystem }) => (
  <div role="dialog" aria-modal="true" className="gf-modal-backdrop bg-white">
    <div className="gf-modal-sheet bg-white animate-in fade-in duration-150">
      <div className="border-b border-slate-200 bg-slate-50 shrink-0 px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="max-w-4xl mx-auto w-full flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-800">{t.guides.panels}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.isTh ? 'เลือกชุดยีนตามสาขาเฉพาะทางเพื่อกรองยีนและโรคที่เกี่ยวข้องทันที' : 'Browse clinical specialty gene panels and jump straight to filtered results'}</p>
        </div>
        <button onClick={onClose} className="p-2 -m-1 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full shrink-0" aria-label={t.detailClose}><X className="w-5 h-5" /></button>
        </div>
      </div>
      <div className="gf-modal-body bg-white px-4 py-4 sm:px-6 sm:py-5">
        <div className="max-w-4xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {Object.values(SYSTEM_META).map(s => {
          const gList = GENES.filter(g => g.systems.includes(s.code));
          const dList = DISEASES.filter(d => d.systems.includes(s.code));
          return (
            <button key={s.code} onClick={() => { onApplySystem(s.code); onClose(); }}
              className="text-left rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 p-3 transition-colors flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs font-extrabold ${s.text}`}>{t.isTh ? s.th : s.en}</span>
                <span className="text-[10px] font-bold text-slate-500 tabular-nums">{gList.length}G · {dList.length}D</span>
              </div>
              <p className="text-[11px] text-slate-600 line-clamp-2 font-mono">{gList.slice(0, 7).map(g => g.symbol).join(', ')}{gList.length > 7 ? '…' : ''}</p>
            </button>
          );
        })}
        </div>
      </div>
      <div className="border-t border-slate-200 bg-slate-50 shrink-0 px-4 py-3 sm:px-6">
        <div className="max-w-4xl mx-auto w-full flex justify-end">
        <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700">{t.detailClose}</button>
        </div>
      </div>
    </div>
  </div>
);

// --- Guide Modal 5: Human Chromosome Browser ---
const ChromosomeBrowserModal = ({ t, selectedChr, onSelectChr, onClose }) => {
  const counts = useMemo(() => {
    const map = {};
    GENES.forEach(g => { map[g.chr] = (map[g.chr] || 0) + 1; });
    return map;
  }, []);
  return (
    <div role="dialog" aria-modal="true" className="gf-modal-backdrop bg-white">
      <div className="gf-modal-sheet bg-white animate-in fade-in duration-150">
        <div className="border-b border-slate-200 bg-slate-50 shrink-0 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="max-w-4xl mx-auto w-full flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-800">{t.guides.chr}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.isTh ? 'คลิกโครโมโซมเพื่อดูยีนและโรคที่อยู่บนโครโมโซมนั้น' : 'Click any chromosome (1–22, X, Y, or mtDNA) to filter genes and associated diseases'}</p>
          </div>
          <button onClick={onClose} className="p-2 -m-1 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full shrink-0" aria-label={t.detailClose}><X className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="gf-modal-body bg-white px-4 py-4 sm:px-6 sm:py-5">
          <div className="max-w-4xl mx-auto w-full grid grid-cols-5 sm:grid-cols-7 gap-2">
            {CHROMOSOMES.map(c => {
              const n = counts[c.id] || 0;
              const active = selectedChr === c.id;
              const barH = Math.max(18, Math.round((c.mb / 249) * 44));
              return (
                <button key={c.id} disabled={n === 0} onClick={() => { onSelectChr(active ? '' : c.id); onClose(); }}
                  className={`rounded-xl border p-2 flex flex-col items-center justify-between gap-1 transition-all ${active ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' : n > 0 ? 'bg-slate-50 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 text-slate-800' : 'bg-slate-50 border-slate-100 text-slate-400 opacity-50 cursor-not-allowed'}`}>
                  <span className="text-[11px] font-extrabold">{c.id === 'MT' ? 'mtDNA' : `Chr ${c.id}`}</span>
                  {c.id === 'MT' ? (
                    <div className="h-[46px] flex items-center justify-center">
                      <span className={`w-6 h-6 rounded-full border-4 ${active ? 'border-white' : 'border-amber-500'}`} />
                    </div>
                  ) : (
                    <div className="h-[46px] flex items-end justify-center">
                      <div className={`w-3 rounded-full relative ${active ? 'bg-white/90' : n > 0 ? 'bg-indigo-400' : 'bg-slate-300'}`} style={{ height: barH + 'px' }}>
                        <span className={`block w-full h-1 absolute left-0 ${active ? 'bg-indigo-600' : 'bg-white'}`} style={{ top: Math.round(c.cen * barH) + 'px' }} />
                      </div>
                    </div>
                  )}
                  <span className={`text-[10px] font-bold tabular-nums ${active ? 'text-indigo-100' : 'text-slate-500'}`}>{n} {t.isTh ? 'ยีน' : 'genes'}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="border-t border-slate-200 bg-slate-50 shrink-0 px-4 py-3 sm:px-6">
          <div className="max-w-4xl mx-auto w-full flex justify-between items-center">
          {selectedChr && (
            <button onClick={() => { onSelectChr(''); onClose(); }} className="px-3 py-2 rounded-lg text-xs font-bold border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100">{t.chrAll}</button>
          )}
          <button onClick={onClose} className="ml-auto px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700">{t.detailClose}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Guide Modal 6: Genetic Testing Selection Guide ---
const TONE_TEXT = {
  rose: 'text-rose-700', amber: 'text-amber-700', indigo: 'text-indigo-700',
  sky: 'text-sky-700', emerald: 'text-emerald-700', violet: 'text-violet-700',
};
const TestingGuideModal = ({ t, onClose }) => (
  <div role="dialog" aria-modal="true" className="gf-modal-backdrop bg-white">
    <div className="gf-modal-sheet bg-white animate-in fade-in duration-150">
      <div className="border-b border-slate-200 bg-slate-50 shrink-0 px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="max-w-4xl mx-auto w-full flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-800">{t.guides.testing}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.isTh ? 'การเลือกวิธีตรวจทางพันธุศาสตร์ให้ตรงกับกลไกการกลายพันธุ์ (หลีกเลี่ยงผลลบลวง)' : 'Choose the right molecular assay for the suspected mutation type (avoid false negatives!)'}</p>
        </div>
        <button onClick={onClose} className="p-2 -m-1 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full shrink-0" aria-label={t.detailClose}><X className="w-5 h-5" /></button>
        </div>
      </div>
      <div className="gf-modal-body bg-white px-4 py-4 sm:px-6 sm:py-5">
        <div className="max-w-4xl mx-auto w-full flex flex-col gap-2.5">
        {TESTING_METHODS.map(m => (
          <div key={m.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1">
            <h3 className={`text-sm font-extrabold ${TONE_TEXT[m.tone] || 'text-indigo-700'}`}>{t.isTh ? m.nameTh : m.nameEn}</h3>
            <p className="text-xs text-slate-700"><span className="font-bold text-emerald-700">{t.isTh ? 'ตรวจพบ:' : 'Detects:'}</span> {t.isTh ? m.detectsTh : m.detectsEn}</p>
            <p className="text-xs text-slate-600"><span className="font-bold text-rose-700">{t.isTh ? 'ข้อจำกัด:' : 'Misses:'}</span> {t.isTh ? m.missesTh : m.missesEn}</p>
            <p className="text-xs text-slate-700"><span className="font-bold text-indigo-700">{t.isTh ? 'เหมาะสำหรับ:' : 'Best for:'}</span> {t.isTh ? m.bestForTh : m.bestForEn}</p>
          </div>
        ))}
        </div>
      </div>
      <div className="border-t border-slate-200 bg-slate-50 shrink-0 px-4 py-3 sm:px-6">
        <div className="max-w-4xl mx-auto w-full flex justify-end">
        <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700">{t.detailClose}</button>
        </div>
      </div>
    </div>
  </div>
);

// --- Side-by-Side Compare Modal ---
const CompareModal = ({ pair, t, onClose, onJump }) => {
  const [a, b] = pair;
  const shared = useMemo(() => {
    if (a.kind === 'gene' && b.kind === 'gene') {
      return a.diseaseIds.filter(id => b.diseaseIds.includes(id)).map(id => DISEASE_MAP[id]).filter(Boolean);
    }
    if (a.kind === 'disease' && b.kind === 'disease') {
      return a.geneIds.filter(id => b.geneIds.includes(id)).map(id => GENE_MAP[id]).filter(Boolean);
    }
    const g = a.kind === 'gene' ? a : b;
    const d = a.kind === 'disease' ? a : b;
    return g.diseaseIds.includes(d.id) ? [d] : [];
  }, [a, b]);

  const col = (x) => {
    const isGene = x.kind === 'gene';
    const links = isGene ? x.diseaseIds.map(id => DISEASE_MAP[id]).filter(Boolean) : x.geneIds.map(id => GENE_MAP[id]).filter(Boolean);
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex flex-col gap-2.5 min-w-0">
        <div>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${isGene ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white'}`}>{isGene ? t.geneTag : t.diseaseTag}</span>
          <h3 className="text-base font-extrabold text-slate-800 mt-1.5 leading-tight">{isGene ? x.symbol : (t.isTh && x.thName ? x.thName : x.name)}</h3>
          <p className="text-xs text-slate-600">{isGene ? x.name : x.name}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-0.5">{t.diseaseGroupShort}:</span>
          {x.systems.map(s => <SystemChip key={s} code={s} isTh={t.isTh} compact />)}
        </div>
        <div className="flex flex-wrap gap-1">
          {x.inheritance.map(c => <InheritanceChip key={c} code={c} isTh={t.isTh} compact />)}
          <FlagBadges item={x} t={t} />
        </div>
        <div className="text-xs space-y-1.5 bg-white rounded-lg border border-slate-200 p-2.5">
          <div><span className="font-bold text-slate-500">{isGene ? t.locusLabel : t.prevalenceLabel}:</span> <span className="font-bold text-slate-800">{isGene ? x.locus : x.prevalence}</span></div>
          <div><span className="font-bold text-slate-500">OMIM:</span> <span className="font-bold text-slate-800">{/^\d{6}$/.test(String(x.omim || '')) ? `#${x.omim}` : '—'}</span></div>
          <div><span className="font-bold text-slate-500">{isGene ? t.mechLabel : t.onsetLabel}:</span> <span className="text-slate-700">{isGene ? x.mechanism : x.onset}</span></div>
          <div><span className="font-bold text-slate-500">{t.testingLabel}:</span> <span className="text-slate-700">{x.testing}</span></div>
          <div><span className="font-bold text-slate-500">{isGene ? t.pearlLabel : t.mgmtLabel}:</span> <span className="text-slate-700">{isGene ? x.clinicalNote : x.management}</span></div>
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">{isGene ? t.linkedDiseases : t.causativeGenes}</div>
          <div className="flex flex-wrap gap-1">
            {links.map(l => (
              <button key={l.id} onClick={() => { onJump(l); onClose(); }} className="text-[11px] font-bold px-2 py-0.5 rounded border border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-50 text-left">
                {l.kind === 'gene' ? l.symbol : (t.isTh && l.thName ? l.thName : l.name)}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div role="dialog" aria-modal="true" className="gf-modal-backdrop bg-white">
      <div className="gf-modal-sheet bg-white animate-in fade-in duration-150">
        <div className="border-b border-slate-200 bg-slate-50 shrink-0 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="max-w-5xl mx-auto w-full flex items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-800">{t.compareTitle}</h2>
          <button onClick={onClose} className="p-2 -m-1 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full shrink-0" aria-label={t.detailClose}><X className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="gf-modal-body bg-white px-4 py-4 sm:px-6 sm:py-5">
          <div className="max-w-5xl mx-auto w-full flex flex-col gap-3">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-800">{t.sharedConnections}:</span>
            {shared.length > 0 ? shared.map(s => (
              <span key={s.id} className="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-xs font-bold">
                {s.kind === 'gene' ? s.symbol : (t.isTh && s.thName ? s.thName : s.name)}
              </span>
            )) : <span className="text-xs text-slate-600">{t.noShared}</span>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">{col(a)}{col(b)}</div>
          </div>
        </div>
        <div className="border-t border-slate-200 bg-slate-50 shrink-0 px-4 py-3 sm:px-6">
          <div className="max-w-5xl mx-auto w-full flex justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700">{t.detailClose}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Key / Legend Modal (Exact Bedside UI pattern) ---
const LegendModal = ({ t, onClose, onSelectSystem }) => {
  const section = (title, children) => (
    <section className="bg-slate-50 rounded-xl border border-slate-200 p-3 sm:p-4">
      <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">{title}</h3>
      <div className="flex flex-col">{children}</div>
    </section>
  );
  const row = (sample, text, key) => (
    <div key={key} className="flex flex-wrap items-center gap-x-2.5 gap-y-1 py-1.5 border-b border-slate-200 last:border-b-0 text-xs min-w-0">
      <span className="shrink-0 inline-flex items-center gap-1 min-w-[68px]">{sample}</span>
      <span className="text-slate-600 font-medium leading-snug break-words min-w-0 flex-1 basis-40">{text}</span>
    </div>
  );
  return (
    <div role="dialog" aria-modal="true" className="gf-modal-backdrop bg-white">
      <div className="gf-modal-sheet bg-white animate-in fade-in duration-150">
        <div className="border-b border-slate-200 bg-slate-50 shrink-0 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="max-w-4xl mx-auto w-full flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-800">{t.legendTitle}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.legendSub}</p>
          </div>
          <button onClick={onClose} className="p-2 -m-1 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full shrink-0" aria-label={t.detailClose}><X className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="gf-modal-body bg-white px-4 py-4 sm:px-6 sm:py-5">
          <div className="max-w-4xl mx-auto w-full flex flex-col gap-3">
          {section(t.scopeLabel, <>
            {row(<span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-600 text-white">{t.geneTag}</span>, t.isTh ? 'ยีนมนุษย์พร้อมตำแหน่งโครโมโซม โปรตีน และโรคที่เกี่ยวข้อง' : 'Human gene with chromosomal locus, protein function, and linked diseases', 'gene')}
            {row(<span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-600 text-white">{t.diseaseTag}</span>, t.isTh ? 'โรคหรือกลุ่มอาการทางพันธุกรรมพร้อมยีนสาเหตุทั้งหมด' : 'Genetic disease or syndrome with all causative & associated genes', 'dis')}
          </>)}
          <section className="bg-slate-50 rounded-xl border border-slate-200 p-3 sm:p-4">
            <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">{t.diseaseGroupLabel}</h3>
            <p className="text-[11px] text-slate-500 mb-2">{t.isTh ? 'แตะป้ายกลุ่มโรคใดก็ได้เพื่อกรองดูยีนและโรคในกลุ่มนั้นทันที' : 'Click any disease group label to filter genes and diseases in that specialty'}</p>
            <div className="flex flex-wrap gap-1.5">
              {Object.values(SYSTEM_META).map(s => (
                <SystemChip key={s.code} code={s.code} isTh={t.isTh} onSelect={onSelectSystem} />
              ))}
            </div>
          </section>
          {section(t.inheritLabel, Object.values(INHERITANCE_META).map(m => row(<InheritanceChip code={m.code} isTh={t.isTh} />, t.isTh ? `${m.th} — ${m.riskTh}` : `${m.en} — ${m.riskEn}`, m.code)))}
          {section(t.flagsLabel, <>
            {row(<span className="text-[10px] font-bold rounded border px-1.5 py-0.5 border-rose-200 bg-rose-50 text-rose-700">{t.acmgBadge}</span>, t.isTh ? 'ยีนในรายการ ACMG SF v3.3 ที่มีแนวทางเฝ้าระวังหรือรักษาที่ลดอัตราการเสียชีวิตได้' : 'ACMG SF v3.3 medically actionable gene recommended for reporting on WES/WGS', 'acmg')}
            {row(<span className="text-[10px] font-bold rounded border px-1.5 py-0.5 border-emerald-200 bg-emerald-50 text-emerald-700">{t.thaiBadge}</span>, t.isTh ? 'พบบ่อยหรือมีความสำคัญสูงในประเทศไทยและเอเชียตะวันออกเฉียงใต้ (เช่น ธาลัสซีเมีย, G6PD, HLA-B)' : 'High prevalence or clinical priority in Thailand & Southeast Asia (e.g., Thalassemia, G6PD, HLA-B PGx)', 'th')}
            {row(<span className="text-[10px] font-bold rounded border px-1.5 py-0.5 border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700 inline-flex items-center gap-0.5"><Sparkles className="w-2.5 h-2.5" /> {t.txBadge}</span>, t.isTh ? 'มียามุ่งเป้า ยีนบำบัด เอนไซม์ทดแทน หรือการรักษาจำเพาะระดับโมเลกุล' : 'Targeted therapy, enzyme replacement, antisense oligonucleotide, or gene therapy available', 'tx')}
            {row(<span className="text-[10px] font-bold rounded border px-1.5 py-0.5 border-amber-200 bg-amber-50 text-amber-800">{t.repeatBadge}</span>, t.isTh ? 'เกิดจากการขยายตัวของชุดเบสซ้ำ ต้องตรวจด้วย Repeat-Primed PCR (มักตรวจไม่พบใน WES ทั่วไป)' : 'Tandem repeat expansion disorder — requires repeat-primed PCR (often missed by standard WES!)', 'rep')}
          </>)}
          </div>
        </div>
        <div className="border-t border-slate-200 bg-slate-50 shrink-0 px-4 py-3 sm:px-6">
          <div className="max-w-4xl mx-auto w-full flex justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700">{t.detailClose}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Changelog Modal ---
const ChangelogModal = ({ t, onClose }) => (
  <div role="dialog" aria-modal="true" className="gf-modal-backdrop bg-white">
    <div className="gf-modal-sheet bg-white animate-in fade-in duration-150">
      <div className="border-b border-slate-200 bg-slate-50 shrink-0 px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="max-w-4xl mx-auto w-full flex items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold text-slate-800">{t.changelogTitle}</h2>
        <button onClick={onClose} className="p-2 -m-1 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full shrink-0" aria-label={t.detailClose}><X className="w-5 h-5" /></button>
        </div>
      </div>
      <div className="gf-modal-body bg-white px-4 py-4 sm:px-6 sm:py-5">
        <div className="max-w-4xl mx-auto w-full space-y-4">
        {CHANGELOG.map(c => (
          <div key={c.version} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-indigo-600 text-white">{c.version}</span>
              <span className="text-xs font-bold text-slate-500">{c.date}</span>
            </div>
            <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-700 leading-relaxed">
              {(t.isTh ? c.th : c.en).map((line, i) => <li key={i}>{line}</li>)}
            </ul>
          </div>
        ))}
        </div>
      </div>
      <div className="border-t border-slate-200 bg-slate-50 shrink-0 px-4 py-3 sm:px-6">
        <div className="max-w-4xl mx-auto w-full flex justify-end">
        <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700">{t.detailClose}</button>
        </div>
      </div>
    </div>
  </div>
);

// --- Table View (Sticky First Column, Exact Bedside UI Pattern) ---
const EntriesTable = ({ items, t, compareList, onToggleCompare, onOpenDetail, onSelectSystem }) => {
  const th = 'px-2.5 py-2 text-left text-[10px] font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap border-b border-slate-200 bg-slate-50';
  const td = 'px-2.5 py-2 align-top border-b border-slate-100';
  return (
    <div className="rounded-xl md:rounded-2xl border border-slate-200 bg-white shadow-sm overflow-x-auto relative" data-entries-table>
      <table className="w-full min-w-[980px] text-xs border-separate border-spacing-0">
        <thead>
          <tr>
            <th className={th + ' sticky left-0 z-10 min-w-[190px]'}>{t.colName}</th>
            <th className={th}>{t.colType}</th>
            <th className={th}>{t.colLocus}</th>
            <th className={th}>{t.colInherit}</th>
            <th className={th}>{t.colSystems}</th>
            <th className={th + ' min-w-[230px]'}>{t.colLinks}</th>
            <th className={th + ' min-w-[200px]'}>{t.colTesting}</th>
            <th className={th}><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => {
            const isGene = item.kind === 'gene';
            const sel = compareList.some(c => c.id === item.id);
            const bg = sel ? 'bg-indigo-50' : 'bg-white';
            const links = isGene
              ? item.diseaseIds.map(id => DISEASE_MAP[id]).filter(Boolean)
              : item.geneIds.map(id => GENE_MAP[id]).filter(Boolean);
            return (
              <tr key={item.id} onClick={() => onOpenDetail(item)} className={`cursor-pointer ${sel ? '' : 'hover:[&>td]:bg-slate-50'}`}>
                <td className={`${td} ${bg} sticky left-0 z-[1] min-w-[190px] max-w-[230px] border-r border-slate-100`}>
                  <div className="flex items-start gap-2">
                    {isGene
                      ? <ChromosomeBadgeIcon chr={item.chr} locus={item.locus} primarySystem={item.systems[0]} className="w-7 h-7 shrink-0" />
                      : <DiseaseEmblemIcon primarySystem={item.systems[0]} className="w-7 h-7 shrink-0" />}
                    <div className="min-w-0">
                      <span className="block font-extrabold text-slate-800 leading-tight break-words">{isGene ? item.symbol : (t.isTh && item.thName ? item.thName : item.name)}</span>
                      <span className="block text-[10px] text-slate-500 mt-0.5 line-clamp-1">{isGene ? item.name : (t.isTh && item.thName ? item.name : item.synonyms[0] || '')}</span>
                    </div>
                  </div>
                </td>
                <td className={`${td} ${bg} whitespace-nowrap`}>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${isGene ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white'}`}>
                    {isGene ? t.geneTag : t.diseaseTag}
                  </span>
                </td>
                <td className={`${td} ${bg} whitespace-nowrap font-mono text-[11px]`}>
                  <div className="font-bold text-slate-700">{isGene ? item.locus : (item.chrs.length ? 'Chr ' + item.chrs.slice(0, 3).join(', ') : '—')}</div>
                  {/^\d{6}$/.test(String(item.omim || '')) && <div className="text-[10px] text-slate-500">OMIM #{item.omim}</div>}
                </td>
                <td className={`${td} ${bg}`}>
                  <div className="flex flex-wrap gap-1">{item.inheritance.map(c => <InheritanceChip key={c} code={c} isTh={t.isTh} compact />)}</div>
                </td>
                <td className={`${td} ${bg}`}>
                  <div className="flex flex-wrap gap-1">{item.systems.map(s => <SystemChip key={s} code={s} isTh={t.isTh} onSelect={onSelectSystem} />)}</div>
                </td>
                <td className={`${td} ${bg}`}>
                  <div className="flex flex-wrap gap-1">
                    {links.slice(0, 5).map(l => (
                      <button key={l.id} onClick={(e) => { e.stopPropagation(); onOpenDetail(l); }}
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded border transition-colors text-left ${l.kind === 'gene' ? 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100' : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'}`}>
                        {l.kind === 'gene' ? l.symbol : (t.isTh && l.thName ? l.thName : l.name)}
                      </button>
                    ))}
                    {links.length > 5 && <span className="text-[10px] text-slate-500 font-bold">+{links.length - 5}</span>}
                  </div>
                </td>
                <td className={`${td} ${bg} text-[11px] text-slate-600 leading-snug`}>{item.testing}</td>
                <td className={`${td} ${bg}`}>
                  <div className="flex flex-col gap-1">
                    <button onClick={(e) => { e.stopPropagation(); onToggleCompare(item); }}
                      className={`flex items-center justify-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold uppercase whitespace-nowrap border ${sel ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'}`}>
                      {sel ? <Check className="w-3 h-3" /> : <CompareIcon className="w-3 h-3" />} {sel ? t.selected : t.select}
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); onOpenDetail(item); }}
                      className="flex items-center justify-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold uppercase whitespace-nowrap border border-indigo-100 bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                      {t.detailBtn} ›
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

// --- Live External Genome Lookup Box (for any of the ~20,000+ genes / 7,000+ diseases) ---
const LiveGenomeLookup = ({ query, t }) => {
  const [status, setStatus] = useState('idle'); // idle | loading | done | error
  const [results, setResults] = useState({ genes: [], diseases: [] });
  const trimmed = query.trim();

  useEffect(() => { setStatus('idle'); setResults({ genes: [], diseases: [] }); }, [trimmed]);

  const runLiveSearch = async () => {
    if (!trimmed) return;
    setStatus('loading');
    try {
      const [gRes, dRes] = await Promise.allSettled([
        fetch(`https://mygene.info/v3/query?q=${encodeURIComponent(trimmed)}&species=human&fields=symbol,name,map_location,MIM,summary,type_of_gene&size=8`).then(r => r.ok ? r.json() : null),
        fetch(`https://clinicaltables.nlm.nih.gov/api/conditions/v3/search?terms=${encodeURIComponent(trimmed)}&maxList=8&ef=icd10cm_codes,synonyms`).then(r => r.ok ? r.json() : null),
      ]);
      const genes = gRes.status === 'fulfilled' && gRes.value && Array.isArray(gRes.value.hits) ? gRes.value.hits : [];
      const diseases = dRes.status === 'fulfilled' && dRes.value && Array.isArray(dRes.value[3]) ? dRes.value[3].map(row => row[0]) : [];
      if (gRes.status === 'rejected' && dRes.status === 'rejected') {
        setStatus('error');
      } else {
        setResults({ genes, diseases });
        setStatus('done');
      }
    } catch (e) {
      setStatus('error');
    }
  };

  if (!trimmed) return null;
  const qEnc = encodeURIComponent(trimmed);

  return (
    <section className="mt-5 rounded-xl md:rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-xs md:text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
            <GlobeIcon className="w-4 h-4 text-indigo-600 shrink-0" /> {t.liveTitle}
          </h3>
          <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">{t.liveSub}</p>
        </div>
        <button onClick={runLiveSearch} disabled={status === 'loading'}
          className="max-w-full sm:shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-xs font-bold shadow-sm transition-colors">
          <Search className="w-3.5 h-3.5" /> {status === 'loading' ? t.liveSearching : `${t.liveBtn}: “${trimmed}”`}
        </button>
      </div>

      {/* Direct authoritative deep links */}
      <div className="flex flex-wrap gap-1.5 mt-3">
        {[
          ['OMIM', `https://omim.org/search?search=${qEnc}`],
          ['NCBI Gene', `https://www.ncbi.nlm.nih.gov/gene/?term=${qEnc}+AND+human%5BOrganism%5D`],
          ['MedlinePlus Genetics', `https://medlineplus.gov/genetics/?query=${qEnc}`],
          ['ClinGen', `https://search.clinicalgenome.org/kb/gene-validity?search=${qEnc}`],
          ['Orphanet', `https://www.orpha.net/en/disease/search?query=${qEnc}`],
        ].map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 text-indigo-700 text-[11px] font-bold transition-colors">
            {name} <ExternalLink className="w-3 h-3" />
          </a>
        ))}
      </div>

      {status === 'error' && (
        <p className="mt-3 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-2.5">{t.liveOfflineNote}</p>
      )}

      {status === 'done' && (
        <div className="mt-3 pt-3 border-t border-slate-100 space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{t.liveResultsTitle}</div>
          {results.genes.length === 0 && results.diseases.length === 0 ? (
            <p className="text-xs text-slate-500">{t.liveNoHit}</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {results.genes.length > 0 && (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 space-y-1.5">
                  <div className="text-[10px] font-bold uppercase text-indigo-700">MyGene.info / NCBI Human Genes</div>
                  {results.genes.map((g, i) => (
                    <a key={g._id || i} href={`https://www.ncbi.nlm.nih.gov/gene/${g._id}`} target="_blank" rel="noopener noreferrer"
                      className="block p-2 rounded-md bg-white border border-slate-200 hover:border-indigo-300 transition-colors">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-indigo-700">{g.symbol}</span>
                        {g.map_location && <span className="text-[10px] font-mono font-bold text-slate-500">{g.map_location}</span>}
                      </div>
                      <p className="text-[11px] text-slate-600 line-clamp-1">{g.name}</p>
                    </a>
                  ))}
                </div>
              )}
              {results.diseases.length > 0 && (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 space-y-1.5">
                  <div className="text-[10px] font-bold uppercase text-emerald-700">NIH NLM Clinical Conditions</div>
                  {results.diseases.map((name, i) => (
                    <a key={i} href={`https://omim.org/search?search=${encodeURIComponent(name)}`} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 p-2 rounded-md bg-white border border-slate-200 hover:border-emerald-300 text-xs font-bold text-slate-800 transition-colors">
                      <span>{name}</span>
                      <ExternalLink className="w-3 h-3 text-emerald-600 shrink-0" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

// --- Disclaimer & References Sections (Bedside UI pattern) ---
const DisclaimerSection = ({ t }) => (
  <section className="mt-10 md:mt-14 rounded-2xl border border-amber-200 bg-amber-50 p-4 md:p-5 print:hidden" aria-labelledby="disclaimer-heading">
    <h2 id="disclaimer-heading" className="text-sm font-extrabold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-2">
      <AlertTriangle className="w-4 h-4" /> {t.discTitle}
    </h2>
    <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-amber-900 leading-relaxed">
      {t.discPoints.map((p, i) => <li key={i}>{p}</li>)}
    </ul>
    <p className="mt-2 text-[11px] font-bold text-amber-700">{t.discReviewed}</p>
  </section>
);

const ReferencesSection = ({ t }) => {
  const [open, setOpen] = useState(false);
  return (
    <section className="mt-8 md:mt-10 pt-5 border-t border-slate-200 print:hidden" aria-labelledby="refs-heading">
      <h2 id="refs-heading" className="text-sm font-extrabold text-slate-700 uppercase tracking-wider">
        <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="refs-list"
          className="w-full flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 hover:bg-slate-50 transition-colors">
          <span className="uppercase tracking-wider">{t.refTitle} <span className="text-slate-500 font-bold normal-case tracking-normal">({REFERENCES.length})</span></span>
          <span className={`text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">▾</span>
        </button>
      </h2>
      {open && (
        <div id="refs-list" className="mt-3 bg-white rounded-xl border border-slate-200 p-4">
          <ol className="flex flex-col gap-2.5">
            {REFERENCES.map((r, idx) => (
              <li key={r.key} className="flex gap-3 text-xs text-slate-600 leading-relaxed">
                <span className="shrink-0 font-bold text-slate-500 tabular-nums w-5 text-right">{idx + 1}.</span>
                <span className="min-w-0">
                  {r.cite}{' '}
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline break-all">{r.url}</a>
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
};

// --- Main App ---
function App() {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('gf-lang') === 'th' ? 'th' : 'en'; } catch (e) { return 'en'; } });
  const [theme, setTheme] = useState(() => document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.innerWidth < 640);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 640);
  const [fbOpening, setFbOpening] = useState(false);

  // Filters
  const [scope, setScope] = useState('all'); // all | gene | disease
  const [selectedInherit, setSelectedInherit] = useState([]);
  const [selectedSystems, setSelectedSystems] = useState([]);
  const [selectedChr, setSelectedChr] = useState('');
  const [acmgOnly, setAcmgOnly] = useState(false);
  const [thaiOnly, setThaiOnly] = useState(false);
  const [txOnly, setTxOnly] = useState(false);
  const [repeatOnly, setRepeatOnly] = useState(false);

  // Modals & Compare
  const [detailStack, setDetailStack] = useState([]); // stack of items for back-navigation
  const [compareList, setCompareList] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isLegendOpen, setIsLegendOpen] = useState(false);
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);
  const [guideModal, setGuideModal] = useState(null); // inherit | map | acmg | panels | chr | testing
  const [mapAnchor, setMapAnchor] = useState(null);

  const barRef = useRef(null);
  const searchRef = useRef(null);
  const [barH, setBarH] = useState(96);

  const t = COPY[lang];

  useEffect(() => { document.documentElement.lang = lang; try { localStorage.setItem('gf-lang', lang); } catch (e) {} }, [lang]);

  useEffect(() => {
    const onResize = () => {
      setNarrow(window.innerWidth < 640);
      if (barRef.current) setBarH(barRef.current.getBoundingClientRect().height);
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (barRef.current) setBarH(barRef.current.getBoundingClientRect().height);
  }, [narrow, searchOpen]);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.add('theme-fade');
    document.documentElement.classList.toggle('dark', next === 'dark');
    setTheme(next);
    try { localStorage.setItem('gf-theme', next); } catch (e) {}
    setTimeout(() => document.documentElement.classList.remove('theme-fade'), 320);
  };

  // Escape closes top-most modal (Bedside UI rule) & lock background page scroll while modal is open
  const hasModalOpen = detailStack.length > 0 || isCompareOpen || isLegendOpen || isChangelogOpen || !!guideModal;
  useEffect(() => {
    const prev = document.body.style.overflow;
    if (hasModalOpen) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [hasModalOpen]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (detailStack.length > 0) setDetailStack([]);
      else if (isCompareOpen) setIsCompareOpen(false);
      else if (isLegendOpen) setIsLegendOpen(false);
      else if (isChangelogOpen) setIsChangelogOpen(false);
      else if (guideModal) setGuideModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [detailStack, isCompareOpen, isLegendOpen, isChangelogOpen, guideModal]);

  const openDetail = (item) => setDetailStack([item]);
  const jumpDetail = (item) => setDetailStack(prev => [...prev, item]);
  const backDetail = () => setDetailStack(prev => prev.slice(0, -1));
  const activeDetail = detailStack.length > 0 ? detailStack[detailStack.length - 1] : null;

  const openMapFor = (item) => {
    setDetailStack([]);
    setMapAnchor(item);
    setGuideModal('map');
  };

  const toggleCompare = (item) => {
    setCompareList(prev => {
      if (prev.some(x => x.id === item.id)) return prev.filter(x => x.id !== item.id);
      if (prev.length >= 2) return [prev[1], item];
      return [...prev, item];
    });
  };

  const clearFilters = () => {
    setSearchTerm('');
    setScope('all');
    setSelectedInherit([]);
    setSelectedSystems([]);
    setSelectedChr('');
    setAcmgOnly(false);
    setThaiOnly(false);
    setTxOnly(false);
    setRepeatOnly(false);
  };

  const toggleArr = (setter, val) => setter(prev => prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]);
  const selectSingleSystem = (code) => {
    setSelectedSystems([code]);
    setDetailStack([]);
    setIsLegendOpen(false);
  };

  // --- Bidirectional Search & Scoring ---
  const { filteredItems, directGenes, directDiseases } = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    const passesFilters = (item) => {
      if (scope !== 'all' && item.kind !== scope) return false;
      if (selectedInherit.length > 0 && !selectedInherit.some(c => item.inheritance.includes(c))) return false;
      if (selectedSystems.length > 0 && !selectedSystems.some(s => item.systems.includes(s))) return false;
      if (selectedChr) {
        if (item.kind === 'gene' && item.chr !== selectedChr) return false;
        if (item.kind === 'disease' && !item.chrs.includes(selectedChr)) return false;
      }
      if (acmgOnly && !item.acmg) return false;
      if (thaiOnly && !item.thaiHighlight) return false;
      if (txOnly && !item.targetedTx) return false;
      if (repeatOnly && !item.repeatExpansion) return false;
      return true;
    };

    const nq = q.length >= 4 ? normSearch(q) : '';
    const matchText = (text, tok) => text.includes(tok) || (tok.length >= 4 && normSearch(text).includes(normSearch(tok)));
    const tokenHitsItem = (item, tok) => item.searchBlob.includes(tok) || (tok.length >= 4 && item.normSearchBlob.includes(normSearch(tok)));

    const scoreItem = (item) => {
      if (!q) return 0;
      const allTokensHit = tokens.every(tok => tokenHitsItem(item, tok));
      if (!allTokensHit) return -1;
      let s = 10;
      if (item.kind === 'gene') {
        const sym = item.symbol.toLowerCase();
        if (sym === q) s += 1000;
        else if (sym.startsWith(q)) s += 500;
        else if (item.aliases.some(a => a.toLowerCase() === q)) s += 450;
        else if (matchText(item.name.toLowerCase(), q)) s += 200;
        else if (item.locus.toLowerCase().includes(q)) s += 180;
        else s += 80; // matched via linked disease or clinical note!
      } else {
        const nm = item.name.toLowerCase();
        const th = (item.thName || '').toLowerCase();
        if (nm === q || th === q || (nq && normSearch(nm) === nq)) s += 950;
        else if (nm.startsWith(q) || th.startsWith(q)) s += 480;
        else if (matchText(nm, q) || th.includes(q) || item.synonyms.some(x => matchText(x.toLowerCase(), q))) s += 320;
        else if (item.geneIds.some(gid => GENE_MAP[gid].symbol.toLowerCase() === q)) s += 260;
        else s += 70; // matched via hallmark or gene
      }
      return s;
    };

    const all = [...GENES, ...DISEASES];
    const dGenes = [];
    const dDiseases = [];

    // Identify direct name/symbol matches for the top RelationDiscoveryBanner
    if (q) {
      GENES.forEach(g => {
        const directHit = g.symbol.toLowerCase().includes(q)
          || g.aliases.some(a => matchText(a.toLowerCase(), q))
          || matchText(g.name.toLowerCase(), q)
          || g.locus.toLowerCase().includes(q);
        if (directHit) dGenes.push(g);
      });
      DISEASES.forEach(d => {
        const directHit = matchText(d.name.toLowerCase(), q)
          || (d.thName || '').toLowerCase().includes(q)
          || d.synonyms.some(s => matchText(s.toLowerCase(), q))
          || d.hallmarks.some(h => matchText(h.toLowerCase(), q));
        if (directHit) dDiseases.push(d);
      });
      dGenes.sort((a, b) => scoreItem(b) - scoreItem(a));
      dDiseases.sort((a, b) => scoreItem(b) - scoreItem(a));
    }

    const matched = all
      .filter(passesFilters)
      .map(item => ({ item, score: scoreItem(item) }))
      .filter(x => x.score >= 0);

    const nameOf = (x) => (x.kind === 'gene' ? x.symbol : x.name).toLowerCase();
    const linkCount = (x) => (x.kind === 'gene' ? x.diseaseIds.length + x.relatedGeneIds.length : x.geneIds.length + x.relatedDiseaseIds.length);
    const chrOf = (x) => x.kind === 'gene' ? chrRank(x.chr) : Math.min(...(x.chrs.length ? x.chrs.map(chrRank) : [99]));

    matched.sort((a, b) => {
      if (sortOrder === 'relevance' && q) {
        if (b.score !== a.score) return b.score - a.score;
      }
      if (sortOrder === 'nameDesc') return nameOf(b.item).localeCompare(nameOf(a.item));
      if (sortOrder === 'linksDesc') return linkCount(b.item) - linkCount(a.item) || nameOf(a.item).localeCompare(nameOf(b.item));
      if (sortOrder === 'chrAsc') return chrOf(a.item) - chrOf(b.item) || nameOf(a.item).localeCompare(nameOf(b.item));
      if (sortOrder === 'nameAsc') return nameOf(a.item).localeCompare(nameOf(b.item));
      // Default relevance when no search: alternate nicely or Genes+Diseases by link richness + alphabetical
      return linkCount(b.item) - linkCount(a.item) || nameOf(a.item).localeCompare(nameOf(b.item));
    });

    return {
      filteredItems: matched.map(x => x.item),
      directGenes: dGenes,
      directDiseases: dDiseases,
    };
  }, [searchTerm, scope, selectedInherit, selectedSystems, selectedChr, acmgOnly, thaiOnly, txOnly, repeatOnly, sortOrder]);

  // Active filter chips
  const filterChips = useMemo(() => {
    const chips = [];
    if (searchTerm.trim()) chips.push({ key: 'q', label: `“${searchTerm.trim()}”`, off: () => setSearchTerm('') });
    if (scope !== 'all') chips.push({ key: 'scope', label: scope === 'gene' ? t.scopeGenes : t.scopeDiseases, off: () => setScope('all') });
    selectedInherit.forEach(c => chips.push({ key: 'inh-' + c, label: t.isTh ? INHERITANCE_META[c].shortTh : c, off: () => toggleArr(setSelectedInherit, c) }));
    selectedSystems.forEach(s => chips.push({ key: 'sys-' + s, label: t.isTh ? SYSTEM_META[s].th : SYSTEM_META[s].en, off: () => toggleArr(setSelectedSystems, s) }));
    if (selectedChr) chips.push({ key: 'chr', label: selectedChr === 'MT' ? 'mtDNA' : `Chr ${selectedChr}`, off: () => setSelectedChr('') });
    if (acmgOnly) chips.push({ key: 'acmg', label: t.flagAcmg, off: () => setAcmgOnly(false) });
    if (thaiOnly) chips.push({ key: 'th', label: t.flagThai, off: () => setThaiOnly(false) });
    if (txOnly) chips.push({ key: 'tx', label: t.flagTx, off: () => setTxOnly(false) });
    if (repeatOnly) chips.push({ key: 'rep', label: t.flagRepeat, off: () => setRepeatOnly(false) });
    return chips;
  }, [searchTerm, scope, selectedInherit, selectedSystems, selectedChr, acmgOnly, thaiOnly, txOnly, repeatOnly, t]);

  const activeFilterCount = (scope !== 'all' ? 1 : 0) + selectedInherit.length + selectedSystems.length + (selectedChr ? 1 : 0) + (acmgOnly ? 1 : 0) + (thaiOnly ? 1 : 0) + (txOnly ? 1 : 0) + (repeatOnly ? 1 : 0);

  const visibleGenesCount = filteredItems.filter(x => x.kind === 'gene').length;
  const visibleDiseasesCount = filteredItems.filter(x => x.kind === 'disease').length;

  return (
    <div id="main-app-container" className="bg-slate-100 text-slate-900 px-3 sm:px-5 md:px-6 pt-3 md:pt-5">
      <div className="max-w-6xl mx-auto relative pt-10 md:pt-0">

        {/* Top Right Controls (Bedside UI header bar) */}
        <div className="absolute top-0 right-0 flex items-center gap-1.5 md:gap-2 z-20 print:hidden" data-top-controls>
          <button onClick={() => setIsChangelogOpen(true)}
            className="text-[10px] font-bold text-slate-500 bg-white shadow-sm px-2.5 py-1.5 rounded-full border border-slate-200 flex items-center gap-1.5 hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-200 transition-all cursor-pointer">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {CHANGELOG[0].version}
          </button>
          <button onClick={() => setLang(lang === 'en' ? 'th' : 'en')}
            className="text-[10px] md:text-xs font-bold text-slate-700 bg-white shadow-sm px-2.5 py-1.5 rounded-full border border-slate-200 flex items-center gap-1.5 hover:bg-slate-50 transition-all cursor-pointer">
            {lang === 'en' ? 'ไทย' : 'EN'}
          </button>
          <button onClick={toggleTheme} aria-label={theme === 'dark' ? t.themeToLight : t.themeToDark} title={theme === 'dark' ? t.themeToLight : t.themeToDark}
            className="w-7 h-7 text-slate-600 bg-white shadow-sm rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:text-slate-700 transition-all cursor-pointer">
            {theme === 'dark' ? <SunIcon className="w-3.5 h-3.5" /> : <MoonIcon className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Header */}
        <header className="mb-3 md:mb-4">
          <div>
            <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-800 mb-1 md:mb-1.5 leading-tight sm:pr-32 md:pr-44 flex items-center gap-2">
              <DnaIcon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-indigo-600 shrink-0" />
              <span>{t.title}</span>
            </h1>
            <p className="hidden sm:block text-xs md:text-sm text-slate-600">{t.subtitle}</p>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 sm:block">
              <p className="text-[10px] md:text-xs font-semibold text-indigo-600 sm:mt-1">Made by Warodom Phaenthong, M.D.</p>
              <p className="text-[10px] md:text-xs font-semibold text-slate-500">{t.creditLine}</p>
              <a href="#disclaimer-heading" onClick={(e) => { e.preventDefault(); document.getElementById('disclaimer-heading')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
                className="block sm:mt-0.5 text-[11px] md:text-xs font-semibold text-amber-700 hover:underline print:hidden">{t.discLink}</a>
            </div>
          </div>
        </header>

        {/* Pinned Guides + Search Row (Exact Bedside UI pattern) */}
        <div ref={barRef} className="sticky top-0 z-30 pt-2 pb-2 md:pt-3 md:pb-2.5 -mt-2 md:-mt-3 bg-slate-100/95 backdrop-blur-md print:hidden" data-search-bar>
          {/* 6 Soft-Tint Guide Tiles */}
          <div className="grid grid-cols-6 max-[359px]:grid-cols-3 gap-1 sm:flex sm:flex-row sm:flex-wrap sm:items-center sm:gap-2 w-full mb-2" data-guide-buttons>
            {[
              ['inherit', t.guides.inherit, 'bg-sky-50 hover:bg-sky-100 border-sky-200 text-sky-700', PedigreeIcon, () => setGuideModal('inherit')],
              ['map', t.guides.map, 'bg-violet-50 hover:bg-violet-100 border-violet-200 text-violet-700', NetworkIcon, () => { setMapAnchor(directGenes[0] || directDiseases[0] || filteredItems[0] || GENE_MAP['g-brca1']); setGuideModal('map'); }],
              ['acmg', t.guides.acmg, 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-700', ShieldPlus, () => setGuideModal('acmg')],
              ['panels', t.guides.panels, 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-700', PanelsIcon, () => setGuideModal('panels')],
              ['chr', t.guides.chr, 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-700', ChrGridIcon, () => setGuideModal('chr')],
              ['testing', t.guides.testing, 'bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700', TestTubeIcon, () => setGuideModal('testing')],
            ].map(([k, label, tone, Icon, open]) => (
              <button key={k} onClick={open} data-guide={k} aria-label={label} title={label}
                className={`flex flex-col sm:flex-row min-w-0 sm:flex-grow-0 items-center justify-center gap-0.5 sm:gap-1.5 md:gap-2 ${tone} border px-0.5 py-1.5 sm:px-3 sm:py-2 md:px-3.5 md:py-2 rounded-lg font-bold shadow-sm transition-all active:scale-95 text-xs md:text-sm`}>
                <Icon className="w-4 h-4 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 shrink-0" />
                <span className="text-[10px] leading-[1.15] text-center sm:text-[length:inherit] sm:leading-normal sm:whitespace-nowrap min-w-0 max-w-full break-words">{narrow ? t.guideShort[k] : label}</span>
              </button>
            ))}
          </div>

          {/* Search + Sort + View Mode + Filters */}
          <div className="flex gap-2 md:gap-3 w-full h-9 md:h-10">
            <button onClick={() => setSearchOpen(true)} aria-label={t.searchOpen} title={t.searchOpen} aria-expanded={searchOpen}
              className={`${searchOpen ? 'hidden' : 'flex sm:hidden'} shrink-0 h-full w-9 items-center justify-center rounded-lg border shadow-sm transition-colors ${searchTerm !== '' ? 'bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-500' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
              <Search className="w-4 h-4" />
            </button>

            <div className={`${searchOpen ? 'block flex-1' : 'hidden sm:block'} relative min-w-0 sm:flex-1 h-full`} data-search-box>
              <input ref={searchRef} type="text" placeholder={narrow ? t.searchPlaceholderShort : t.searchPlaceholder}
                className="w-full h-full pl-3 pr-9 md:pl-4 md:pr-10 rounded-lg border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-base sm:text-xs md:text-sm transition-shadow"
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                onBlur={() => { if (!searchTerm) setSearchOpen(false); }}
                onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }} />
              {searchTerm ? (
                <button onMouseDown={(e) => e.preventDefault()} onClick={() => { setSearchTerm(''); setSearchOpen(false); }} aria-label={t.searchClose}
                  className="flex absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"><X className="w-3.5 h-3.5" /></button>
              ) : (
                <Search className="hidden sm:block absolute right-2.5 md:right-3 top-1/2 -translate-y-1/2 text-slate-500 w-3.5 h-3.5 md:w-4 md:h-4 pointer-events-none" />
              )}
            </div>

            <div className={`${searchOpen ? 'hidden sm:block' : 'block'} relative flex-1 min-w-0 sm:flex-none sm:w-44 md:w-52 h-full`}>
              <div className="absolute inset-y-0 left-0 pl-2 sm:pl-2.5 flex items-center pointer-events-none">
                <SortIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-slate-500" />
              </div>
              <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} aria-label={t.sortLabel}
                className="w-full h-full pl-6 pr-2 sm:pl-8 sm:pr-4 rounded-lg border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-slate-600 text-[11px] md:text-xs font-bold appearance-none cursor-pointer truncate">
                <option value="relevance">{t.sortRelevance}</option>
                <option value="nameAsc">{t.sortNameAsc}</option>
                <option value="nameDesc">{t.sortNameDesc}</option>
                <option value="linksDesc">{t.sortLinksDesc}</option>
                <option value="chrAsc">{t.sortChrAsc}</option>
              </select>
            </div>

            <div className={`${searchOpen ? 'hidden sm:flex' : 'flex'} bg-white rounded-lg border border-slate-200 p-0.5 shadow-sm shrink-0 items-center h-full`}>
              {[
                ['grid', LayoutGrid, t.gridView],
                ['list', ListIcon, t.listView],
                ['table', TableIcon, t.tableView],
              ].map(([mode, Icon, label]) => (
                <button key={mode} onClick={() => setViewMode(mode)} aria-label={label} title={label} aria-pressed={viewMode === mode}
                  className={`h-full px-1.5 sm:px-2 md:px-2.5 rounded-md transition-colors flex items-center justify-center ${viewMode === mode ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-600'}`}>
                  <Icon className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  {viewMode === mode && <span className="hidden sm:inline ml-1.5 text-[10px] font-bold whitespace-nowrap">{label}</span>}
                </button>
              ))}
            </div>

            <button onClick={() => setFiltersOpen(v => !v)}
              aria-expanded={filtersOpen} aria-controls="filter-bar" aria-label={t.filtersBtn} data-filters-toggle
              className={`shrink-0 h-full px-2 md:px-3 rounded-lg border shadow-sm flex items-center gap-1 md:gap-1.5 text-[10px] md:text-xs font-bold whitespace-nowrap transition-colors ${activeFilterCount ? 'bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-500' : filtersOpen ? 'bg-indigo-50 border-indigo-300 text-indigo-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 md:w-3.5 md:h-3.5" aria-hidden="true"><path d="M3 5h18l-7 8.5V19l-4 2v-7.5z" /></svg>
              <span className="max-[359px]:hidden">{t.filtersBtn}</span>
              {activeFilterCount > 0 && <span className="tabular-nums">{activeFilterCount}</span>}
              <span className={`text-[9px] leading-none transition-transform ${filtersOpen ? 'rotate-180' : ''}`} aria-hidden="true">▾</span>
            </button>
          </div>

          {/* Collapsible Filter Dropdown Panel (lives inside sticky bar so it always drops down cleanly below the Filters button with zero vh clipping) */}
          {filtersOpen && (
            <div id="filter-bar" data-filter-bar className="flex flex-col gap-2 pt-2.5 mt-2 pb-1 border-t border-slate-200/50 animate-in fade-in slide-in-from-top-2 duration-150">
              {/* Filter Row 1: Scope, Inheritance, Highlights, Chromosome */}
              <div className="flex flex-wrap items-center gap-1.5 md:gap-2 w-full min-w-0">
                {/* Scope: All / Genes / Diseases */}
                <div className="flex bg-white rounded-md border border-slate-200 p-0.5 shadow-sm shrink-0 items-center h-[26px] md:h-7 gap-0.5 max-w-full overflow-x-auto hide-scrollbar" role="group" aria-label={t.scopeLabel}>
                  <span className="pl-1 pr-0.5 text-[10px] font-bold text-slate-500 whitespace-nowrap">{t.scopeLabel}:</span>
                  {[['all', t.scopeAll], ['gene', `${t.scopeGenes} (${STATS.genes})`], ['disease', `${t.scopeDiseases} (${STATS.diseases})`]].map(([k, lbl]) => (
                    <button key={k} onClick={() => setScope(k)} aria-pressed={scope === k}
                      className={`h-full px-1.5 md:px-2 rounded flex items-center justify-center text-[10px] font-bold transition-all whitespace-nowrap ${scope === k ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}>
                      {lbl}
                    </button>
                  ))}
                </div>

                {/* Inheritance */}
                <div className="flex bg-white rounded-md border border-slate-200 p-0.5 shadow-sm shrink-0 items-center h-[26px] md:h-7 gap-0.5 overflow-x-auto hide-scrollbar max-w-full" role="group" aria-label={t.inheritLabel}>
                  <span className="pl-1 pr-0.5 text-[10px] font-bold text-slate-500 whitespace-nowrap">{t.inheritLabel}:</span>
                  {Object.values(INHERITANCE_META).map(m => {
                    const on = selectedInherit.includes(m.code);
                    return (
                      <button key={m.code} onClick={() => toggleArr(setSelectedInherit, m.code)} aria-pressed={on} title={t.isTh ? m.th : m.en}
                        className={`h-full px-1.5 md:px-2 rounded flex items-center justify-center text-[10px] font-bold transition-all whitespace-nowrap ${on ? m.on : m.off}`}>
                        {t.isTh ? m.shortTh : m.shortEn}
                      </button>
                    );
                  })}
                </div>

                {/* Clinical Highlights */}
                <div className="flex bg-white rounded-md border border-slate-200 p-0.5 shadow-sm shrink-0 items-center h-[26px] md:h-7 gap-0.5 max-w-full overflow-x-auto hide-scrollbar">
                  <button onClick={() => setAcmgOnly(v => !v)} aria-pressed={acmgOnly}
                    className={`h-full px-1.5 md:px-2 rounded flex items-center gap-1 text-[10px] font-bold whitespace-nowrap transition-all ${acmgOnly ? 'bg-rose-600 text-white shadow-sm' : 'text-rose-700 hover:bg-rose-50'}`}>
                    {t.flagAcmg}
                  </button>
                  <button onClick={() => setThaiOnly(v => !v)} aria-pressed={thaiOnly}
                    className={`h-full px-1.5 md:px-2 rounded flex items-center gap-1 text-[10px] font-bold whitespace-nowrap transition-all ${thaiOnly ? 'bg-emerald-600 text-white shadow-sm' : 'text-emerald-700 hover:bg-emerald-50'}`}>
                    {t.flagThai}
                  </button>
                  <button onClick={() => setTxOnly(v => !v)} aria-pressed={txOnly}
                    className={`h-full px-1.5 md:px-2 rounded flex items-center gap-1 text-[10px] font-bold whitespace-nowrap transition-all ${txOnly ? 'bg-fuchsia-600 text-white shadow-sm' : 'text-fuchsia-700 hover:bg-fuchsia-50'}`}>
                    <Sparkles className="w-2.5 h-2.5" /> {t.flagTx}
                  </button>
                  <button onClick={() => setRepeatOnly(v => !v)} aria-pressed={repeatOnly}
                    className={`h-full px-1.5 md:px-2 rounded flex items-center gap-1 text-[10px] font-bold whitespace-nowrap transition-all ${repeatOnly ? 'bg-amber-500 text-white shadow-sm' : 'text-amber-700 hover:bg-amber-50'}`}>
                    {t.flagRepeat}
                  </button>
                </div>

                {/* Chromosome select */}
                <div className="flex bg-white rounded-md border border-slate-200 px-1.5 shadow-sm shrink-0 items-center h-[26px] md:h-7 gap-1">
                  <span className="text-[10px] font-bold text-slate-500">{t.chrLabel}:</span>
                  <select value={selectedChr} onChange={e => setSelectedChr(e.target.value)} aria-label={t.chrLabel}
                    className="bg-transparent text-[10px] font-bold text-slate-700 focus:outline-none cursor-pointer">
                    <option value="">{t.chrAll}</option>
                    {CHROMOSOMES.map(c => <option key={c.id} value={c.id}>{c.id === 'MT' ? 'mtDNA' : `Chr ${c.id}`}</option>)}
                  </select>
                </div>
              </div>

              {/* Filter Row 2: Disease Groups */}
              <div className="flex items-center gap-1 bg-white rounded-md border border-slate-200 p-0.5 shadow-sm overflow-x-auto hide-scrollbar w-full" role="group" aria-label={t.systemsLabel}>
                <span className="pl-1.5 pr-1 text-[10px] font-bold text-slate-500 whitespace-nowrap shrink-0">{t.systemsLabel}:</span>
                {Object.values(SYSTEM_META).map(s => {
                  const on = selectedSystems.includes(s.code);
                  return (
                    <button key={s.code} onClick={() => toggleArr(setSelectedSystems, s.code)} aria-pressed={on}
                      className={`h-6 px-2 rounded flex items-center justify-center gap-1 text-[10px] font-bold transition-all whitespace-nowrap shrink-0 ${on ? 'bg-indigo-600 text-white shadow-sm' : `${s.text} hover:bg-slate-50`}`}>
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: on ? '#ffffff' : (SYSTEM_HEX[s.code] || '#4f46e5') }} aria-hidden="true" />
                      {t.isTh ? s.th : s.en}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Quick Search Suggestions (when search is empty) */}
        {!searchTerm && (
          <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar pb-2 mb-1 print:hidden">
            <span className="text-[10px] font-bold text-slate-500 whitespace-nowrap shrink-0">{t.trySearching}</span>
            {QUICK_EXAMPLES.map(ex => (
              <button key={ex} onClick={() => setSearchTerm(ex)}
                className="shrink-0 px-2 py-0.5 rounded-full border border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 text-[11px] font-bold text-slate-600 hover:text-indigo-700 transition-colors">
                {ex}
              </button>
            ))}
          </div>
        )}

        {/* Active Filter Chips + Result Count + Key Button */}
        <div className="mb-3 px-0.5 print:hidden">
          {filterChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mb-2" data-active-filters>
              <button onClick={clearFilters}
                className="shrink-0 min-h-[26px] px-2.5 rounded-full border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 shadow-sm inline-flex items-center gap-1 text-[11px] font-bold whitespace-nowrap transition-colors">
                <X className="w-3 h-3" /> {t.clearShort}
              </button>
              {filterChips.map(c => (
                <button key={c.key} onClick={c.off}
                  className="max-w-full min-h-[26px] inline-flex items-center gap-1 pl-2.5 pr-1.5 py-0.5 rounded-full border border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100 text-[11px] font-bold leading-tight transition-colors">
                  <span className="break-words min-w-0">{c.label}</span><X className="w-3 h-3 shrink-0 opacity-60" />
                </button>
              ))}
            </div>
          )}
          <div className="flex items-center justify-between gap-2">
            <div className="text-[11px] md:text-xs text-slate-500 min-w-0" aria-live="polite">
              {t.countShowing} <span className="font-bold text-slate-800 tabular-nums">{filteredItems.length}</span> {t.countOf} <span className="font-bold text-slate-800 tabular-nums">{GENES.length + DISEASES.length}</span> {t.countEntries}
              {' · '}
              <span className="text-indigo-700 font-bold tabular-nums">{visibleGenesCount} {t.scopeGenes}</span>
              {' & '}
              <span className="text-emerald-700 font-bold tabular-nums">{visibleDiseasesCount} {t.scopeDiseases}</span>
            </div>
            <button onClick={() => setIsLegendOpen(true)} title={t.legendTitle} aria-haspopup="dialog"
              className="shrink-0 inline-flex items-center gap-1 h-6 md:h-7 px-2 rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 shadow-sm text-[11px] font-bold whitespace-nowrap transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3" aria-hidden="true"><circle cx="12" cy="12" r="9.5" /><path d="M9.3 9.2a2.8 2.8 0 1 1 4 2.6c-.8.5-1.3 1-1.3 2" /><path d="M12 17.2h.01" /></svg>
              {t.legendBtn}
            </button>
          </div>
        </div>

        {/* Bidirectional Related Genes <-> Diseases Highlight Strip */}
        <RelationDiscoveryBanner
          query={searchTerm}
          directGenes={directGenes}
          directDiseases={directDiseases}
          onOpenItem={openDetail}
          onOpenMap={openMapFor}
          t={t}
        />

        {/* Main Results Area */}
        {filteredItems.length === 0 ? (
          <div className="py-12 md:py-16 text-center text-slate-500 bg-white rounded-xl md:rounded-2xl border border-slate-200 border-dashed">
            <Search className="w-8 h-8 md:w-10 md:h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-base md:text-lg font-medium">{t.noDirectMatches}</p>
            <button onClick={clearFilters} className="mt-2 text-indigo-600 hover:underline text-sm font-bold">{t.clearFilters}</button>
          </div>
        ) : viewMode === 'table' ? (
          <div>
            <p className="text-[11px] text-slate-500 mb-2">{t.tableHint}</p>
            <EntriesTable items={filteredItems} t={t} compareList={compareList} onToggleCompare={toggleCompare} onOpenDetail={openDetail} onSelectSystem={selectSingleSystem} />
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
            {filteredItems.map(item => {
              const isGene = item.kind === 'gene';
              const isSel = compareList.some(c => c.id === item.id);
              const links = isGene
                ? item.diseaseIds.map(id => DISEASE_MAP[id]).filter(Boolean)
                : item.geneIds.map(id => GENE_MAP[id]).filter(Boolean);
              const footerTone = item.targetedTx
                ? 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-900'
                : item.repeatExpansion
                  ? 'bg-amber-50 border-amber-200 text-amber-900'
                  : item.acmg
                    ? 'bg-rose-50 border-rose-200 text-rose-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700';

              return (
                <article key={item.id} onClick={() => openDetail(item)}
                  className={`cursor-pointer h-full rounded-xl md:rounded-2xl border ${isSel ? 'border-indigo-500 ring-1 ring-indigo-500 bg-indigo-50/10' : 'border-slate-200 bg-white hover:shadow-md'} p-3.5 md:p-5 flex flex-col shadow-sm transition-all relative`}>
                  {/* Card Top-Right Actions (exact Bronchodilator pattern) */}
                  <div className="absolute top-3 right-3 md:top-4 md:right-4 flex flex-col items-end gap-1.5">
                    <button onClick={(e) => { e.stopPropagation(); toggleCompare(item); }}
                      className={`flex items-center gap-1 px-2 md:px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase transition-colors border ${isSel ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 shadow-sm'}`}>
                      {isSel ? <Check className="w-3 h-3" /> : <CompareIcon className="w-3 h-3" />}
                      <span className="hidden sm:inline">{isSel ? t.selected : t.select}</span>
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); openDetail(item); }}
                      className="flex items-center gap-1 px-2 md:px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase transition-colors border border-indigo-100 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 shadow-sm">
                      {t.detailBtn} <span aria-hidden="true">›</span>
                    </button>
                  </div>

                  {/* Emblem Box */}
                  <div className="flex items-end gap-2 mb-3 pt-0.5">
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                      {isGene
                        ? <ChromosomeBadgeIcon chr={item.chr} locus={item.locus} primarySystem={item.systems[0]} className="w-10 h-10 md:w-12 md:h-12" />
                        : <DiseaseEmblemIcon primarySystem={item.systems[0]} className="w-10 h-10 md:w-12 md:h-12" />}
                    </div>
                  </div>

                  {/* Title & Badges */}
                  <div className="flex-grow flex flex-col">
                    <div className="flex gap-1.5 items-center mb-1 flex-wrap pr-16">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${isGene ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white'}`}>
                        {isGene ? t.geneTag : t.diseaseTag}
                      </span>
                      {isGene && <span className="text-[10px] font-bold font-mono text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">{item.locus}</span>}
                      {/^\d{6}$/.test(String(item.omim || '')) && <span className="text-[10px] font-bold text-slate-500">#{item.omim}</span>}
                    </div>

                    <h3 className="text-lg font-extrabold text-slate-800 leading-tight mt-1 break-words">
                      {isGene ? item.symbol : (t.isTh && item.thName ? item.thName : item.name)}
                    </h3>
                    <p className="text-xs font-medium text-slate-600 mt-0.5 leading-snug break-words">
                      {isGene ? item.name : (t.isTh && item.thName ? item.name : (item.thName || item.synonyms.join(' · ')))}
                    </p>

                    {/* Disease Group Labels (All groups shown, clickable to filter) */}
                    <div className="flex flex-wrap items-center gap-1 mt-2" data-disease-groups>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mr-0.5">{t.diseaseGroupShort}:</span>
                      {item.systems.map(s => <SystemChip key={s} code={s} isTh={t.isTh} onSelect={selectSingleSystem} />)}
                    </div>

                    {/* Inheritance & Clinical Highlight Badges */}
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {item.inheritance.map(c => <InheritanceChip key={c} code={c} isTh={t.isTh} compact />)}
                      <FlagBadges item={item} t={t} />
                    </div>

                    {/* Interactive Linked Genes / Diseases Section */}
                    <div className="mt-3">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                        {isGene ? t.linkedDiseases : t.causativeGenes} ({links.length})
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {links.slice(0, 5).map(l => (
                          <button key={l.id} onClick={(e) => { e.stopPropagation(); openDetail(l); }}
                            className={`text-[11px] font-bold px-2 py-0.5 rounded-md border transition-colors text-left ${l.kind === 'gene' ? 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100' : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'}`}>
                            {l.kind === 'gene' ? l.symbol : (t.isTh && l.thName ? l.thName : l.name)}
                          </button>
                        ))}
                        {links.length > 5 && <span className="text-[10px] font-bold text-slate-500 self-center">+{links.length - 5}</span>}
                      </div>
                    </div>

                    {/* Inset Facts Box (exact Bedside UI slate-50 facts panel) */}
                    <div className="space-y-1.5 text-xs bg-slate-50 p-3 rounded-lg border border-slate-100 mt-3">
                      {isGene ? (
                        <>
                          <div className="border-b border-slate-200 pb-1.5">
                            <span className="text-[10px] font-bold uppercase text-slate-500 block">{t.mechLabel}</span>
                            <span className="block font-semibold text-slate-700 leading-snug break-words">{item.mechanism}</span>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase text-slate-500 block">{t.testingLabel}</span>
                            <span className="block font-semibold text-cyan-700 leading-snug break-words">{item.testing}</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex justify-between items-start gap-2 border-b border-slate-200 pb-1.5">
                            <span className="text-slate-500 font-medium shrink-0">{t.prevalenceLabel}</span>
                            <span className="font-bold text-slate-700 text-right leading-snug break-words min-w-0">{item.prevalence}</span>
                          </div>
                          <div className="border-b border-slate-200 pb-1.5">
                            <span className="text-[10px] font-bold uppercase text-slate-500 block">{t.hallmarksLabel}</span>
                            <span className="block font-semibold text-slate-700 leading-snug break-words">{item.hallmarks.slice(0, 2).join(' · ')}</span>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase text-slate-500 block">{t.testingLabel}</span>
                            <span className="block font-semibold text-cyan-700 leading-snug break-words">{item.testing}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Highlighted Clinical Footer (full text, zero line-clamp clipping inside padded box) */}
                  <div className="mt-auto pt-3">
                    <div className={`p-2.5 rounded-xl border text-[11px] leading-relaxed font-medium break-words ${footerTone}`}>
                      {isGene ? item.clinicalNote : item.management}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* List View (Single-frame rows) */
          <div className="flex flex-col gap-2 md:gap-2.5">
            {filteredItems.map(item => {
              const isGene = item.kind === 'gene';
              const isSel = compareList.some(c => c.id === item.id);
              const links = isGene
                ? item.diseaseIds.map(id => DISEASE_MAP[id]).filter(Boolean)
                : item.geneIds.map(id => GENE_MAP[id]).filter(Boolean);
              return (
                <article key={item.id} onClick={() => openDetail(item)}
                  className={`cursor-pointer w-full rounded-xl border ${isSel ? 'border-indigo-500 ring-1 ring-indigo-500 bg-indigo-50/10' : 'border-slate-200 bg-white hover:shadow-sm'} p-3 md:p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 transition-all`}>
                  <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-100 shrink-0">
                    {isGene
                      ? <ChromosomeBadgeIcon chr={item.chr} locus={item.locus} primarySystem={item.systems[0]} className="w-10 h-10" />
                      : <DiseaseEmblemIcon primarySystem={item.systems[0]} className="w-10 h-10" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${isGene ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white'}`}>{isGene ? t.geneTag : t.diseaseTag}</span>
                      {isGene && <span className="text-[10px] font-bold font-mono text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">{item.locus}</span>}
                      {item.systems.map(s => <SystemChip key={s} code={s} isTh={t.isTh} onSelect={selectSingleSystem} compact />)}
                      {item.inheritance.map(c => <InheritanceChip key={c} code={c} isTh={t.isTh} compact />)}
                      <FlagBadges item={item} t={t} />
                    </div>
                    <h3 className="text-sm md:text-base font-extrabold text-slate-800 leading-tight">
                      {isGene ? `${item.symbol} — ${item.name}` : (t.isTh && item.thName ? `${item.thName} (${item.name})` : item.name)}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1 mt-1.5">
                      <span className="text-[10px] font-bold uppercase text-slate-500 mr-0.5">{isGene ? t.linkedDiseases : t.causativeGenes}:</span>
                      {links.slice(0, 6).map(l => (
                        <button key={l.id} onClick={(e) => { e.stopPropagation(); openDetail(l); }}
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded border transition-colors ${l.kind === 'gene' ? 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100' : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'}`}>
                          {l.kind === 'gene' ? l.symbol : (t.isTh && l.thName ? l.thName : l.name)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex sm:flex-col gap-1.5 shrink-0 self-end sm:self-center">
                    <button onClick={(e) => { e.stopPropagation(); toggleCompare(item); }}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase border ${isSel ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'}`}>
                      {isSel ? <Check className="w-3 h-3" /> : <CompareIcon className="w-3 h-3" />} {isSel ? t.selected : t.select}
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); openDetail(item); }}
                      className="flex items-center justify-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase border border-indigo-100 bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                      {t.detailBtn} ›
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Live NCBI / MyGene Online Lookup for the full ~20,000+ genome */}
        <LiveGenomeLookup query={searchTerm} t={t} />

        {/* Disclaimer & Collapsible References */}
        <DisclaimerSection t={t} />
        <ReferencesSection t={t} />
      </div>

      {/* Sticky Bottom Compare Bar (Exact Bedside UI selection bar) */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 p-2 sm:p-3 bg-white border-t border-slate-200 shadow-2xl animate-in slide-in-from-bottom-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 overflow-x-auto hide-scrollbar">
              {compareList.map(c => (
                <span key={c.id} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold shrink-0">
                  {c.kind === 'gene' ? c.symbol : (t.isTh && c.thName ? c.thName : c.name)}
                  <button onClick={() => toggleCompare(c)} className="text-indigo-500 hover:text-indigo-800" aria-label="Remove"><X className="w-3 h-3" /></button>
                </span>
              ))}
              {compareList.length === 1 && <span className="text-[11px] text-slate-500 hidden sm:inline">{t.compareNeedTwo}</span>}
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button onClick={() => setCompareList([])} className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200">{t.clearShort}</button>
              <button disabled={compareList.length < 2} onClick={() => setIsCompareOpen(true)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white shadow-sm">
                {t.compareBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {activeDetail && (
        <DetailModal
          item={activeDetail}
          history={detailStack.slice(0, -1)}
          onBack={backDetail}
          onJump={jumpDetail}
          onClose={() => setDetailStack([])}
          isSelected={compareList.some(c => c.id === activeDetail.id)}
          onToggleSelect={() => toggleCompare(activeDetail)}
          onOpenMap={openMapFor}
          onSelectSystem={selectSingleSystem}
          t={t}
        />
      )}
      {isCompareOpen && compareList.length === 2 && (
        <CompareModal pair={compareList} t={t} onClose={() => setIsCompareOpen(false)} onJump={openDetail} />
      )}
      {isLegendOpen && <LegendModal t={t} onClose={() => setIsLegendOpen(false)} onSelectSystem={selectSingleSystem} />}
      {isChangelogOpen && <ChangelogModal t={t} onClose={() => setIsChangelogOpen(false)} />}
      {guideModal === 'inherit' && <InheritanceGuideModal t={t} onClose={() => setGuideModal(null)} onApplyFilter={(code) => setSelectedInherit([code])} />}
      {guideModal === 'map' && <RelationshipMapModal initialItem={mapAnchor} t={t} onClose={() => setGuideModal(null)} onOpenDetail={openDetail} />}
      {guideModal === 'acmg' && <AcmgModal t={t} onClose={() => setGuideModal(null)} onOpenDetail={openDetail} onFilterAcmg={() => { setAcmgOnly(true); setScope('all'); }} />}
      {guideModal === 'panels' && <PanelsModal t={t} onClose={() => setGuideModal(null)} onApplySystem={(code) => setSelectedSystems([code])} />}
      {guideModal === 'chr' && <ChromosomeBrowserModal t={t} selectedChr={selectedChr} onSelectChr={setSelectedChr} onClose={() => setGuideModal(null)} />}
      {guideModal === 'testing' && <TestingGuideModal t={t} onClose={() => setGuideModal(null)} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
