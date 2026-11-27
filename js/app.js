/* =========================================================
   goeasy × Viva Engage — "From Recognition to Growth" demo
   Plain JS, no build step. Everything is illustrative data.
   ========================================================= */
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Icons (Fluent-style outline, 24px grid) ---------- */
const ICONS = {
  bell: 'M6 9a6 6 0 1 1 12 0c0 6.5 2.5 8 2.5 8h-17S6 15.5 6 9M10 20.5a2.2 2.2 0 0 0 4 0',
  chat: 'M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9l-5 4z',
  teams: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16.5 11a2.5 2.5 0 1 0 0-5M18 14c2 .6 3.5 2.6 3.5 5',
  calendar: 'M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5zM4 10h16M8 3v4M16 3v4',
  engage: 'M12 3.5a8.5 8.5 0 0 1 7.6 12.3L21 20.5l-4.7-1.3A8.5 8.5 0 1 1 12 3.5zM8 12h.01M12 12h.01M16 12h.01',
  chart: 'M4 20h16M6.5 20v-6M11 20V6M15.5 20v-9M20 20v-4',
  apps: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  home: 'M3.5 11 12 4l8.5 7M5.5 9.5V20h5v-5.5h3V20h5V9.5',
  book: 'M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3',
  crown: 'M4 18h16M5 18 3.5 8l5 4L12 5l3.5 7 5-4L19 18',
  question: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01',
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM16 16l5 5',
  star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z',
  heart: 'M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z',
  people: 'M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM15.5 11a3 3 0 1 0 0-6M2.5 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M15.5 14c3.3 0 6 2.2 6 5.5',
  loop: 'M20 12a8 8 0 1 1-2.4-5.7M20 4v4.5h-4.5',
  shield: 'M12 3l7.5 3v5.5c0 4.8-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.7-7.5-9.5V6zM9 12l2 2 4-4',
  sprout: 'M12 21v-8M12 13c0-4.4 3-7.5 8-7.5 0 4.4-3 7.5-8 7.5zM12 15c0-3.3-2.7-5.5-7-5.5 0 3.3 2.7 5.5 7 5.5z',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 12.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z',
  like: 'M7.5 10.5V20H4.5v-9.5zM7.5 10.5 11.3 3.6c1.4 0 2.4 1.1 2.1 2.5L12.8 9.5h6.1a2 2 0 0 1 2 2.3l-1.2 6.5a2 2 0 0 1-2 1.7H7.5',
  comment: 'M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9.5L5 20v-4h-.5',
  share: 'M14 4.5 20.5 11 14 17.5M20.5 11H10a6 6 0 0 0-6 6v2.5',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  checkCircle: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.3l2.7 2.7L16 9.7',
  x: 'M6 6l12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  chevL: 'M15 5l-7 7 7 7',
  chevR: 'M9 5l7 7-7 7',
  chevD: 'M5 9l7 7 7-7',
  sparkle: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
  pin: 'M15 3.5 20.5 9l-3.2 1.3-3.7 3.7.4 4.2-1.6 1.6-3.5-3.5L4.5 20.5M8.9 16.3l-3.5-3.5L7 11.2l4.2.4 3.7-3.7z',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5c0 3 1.5 4.5 3.8 4.8M16 6h3.5c0 3-1.5 4.5-3.8 4.8M12 13v4M8.5 20.5h7M9.5 17h5v3.5h-5z',
  brief: 'M4 8.5A1.5 1.5 0 0 1 5.5 7h13A1.5 1.5 0 0 1 20 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5zM9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M4 12.5h16',
  flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  mapPin: 'M12 21s-6.5-5.4-6.5-11a6.5 6.5 0 0 1 13 0c0 5.6-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  send: 'M4 12 20.5 4 16 20.5l-4-6.5zM12 14l8.5-10',
  eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  arrowR: 'M5 12h14M13 6l6 6-6 6',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5.5M12 7.5h.01',
  alert: 'M12 4 2.8 19.5h18.4zM12 10v4.5M12 17h.01',
  xCircle: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 9l6 6M15 9l-6 6',
  megaphone: 'M3.5 10v4h3l7 4.5v-13l-7 4.5zM17 9a4 4 0 0 1 0 6M6.5 14l1 5h2.5l-1-5',
  poll: 'M5 20V10M10 20V4M15 20v-7M20 20v-12',
  article: 'M5 4h14v16H5zM8.5 8h7M8.5 12h7M8.5 16h4',
  edit: 'M4 20h4L19.5 8.5a2.8 2.8 0 0 0-4-4L4 16zM14 6l4 4',
  coffee: 'M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3M12 3v3',
  present: 'M3 4h18M4.5 4v10.5h15V4M12 14.5V18M8 21l4-3 4 3M8 10l2.5-2.5L13 10l3-3',
  grad: 'M2.5 9 12 4.5 21.5 9 12 13.5zM6.5 11v5c1.5 1.5 3.5 2.5 5.5 2.5s4-1 5.5-2.5v-5M21.5 9v5',
  route: 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16',
  stairs: 'M3 20h5v-5h5v-5h5V5h3',
  swap: 'M7 4 3.5 7.5 7 11M3.5 7.5H17M17 13l3.5 3.5L17 20M20.5 16.5H7',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  rocket: 'M5 15c-1.5 1.5-1.5 4-1.5 4.5.5 0 3 0 4.5-1.5M9.5 17.5 6.5 14.5C8 9 12 4.5 19.5 4.5 19.5 12 15 16 9.5 17.5zM14.5 9.5h.01M7 12.5H4l3-3h3.5M11.5 17v3l3-3v-3.5',
  medal: 'M12 21a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM8.5 10.5 5.5 3h4l2.5 5.5M15.5 10.5 18.5 3h-4l-2 4.5M12 13.5l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z',
  data: 'M12 9c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  refresh: 'M20 12a8 8 0 1 1-2.4-5.7M20 4v4.5h-4.5',
  hide: 'M5 12h14',
  restart: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5',
};
function ic(n, s = 20, extra = '') {
  return `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}><path d="${ICONS[n] || ''}"/></svg>`;
}

/* ---------- People (fictional) ---------- */
const P = {
  daniel: { name: 'Daniel R.', initials: 'DR', role: 'Branch Manager', unit: 'easyfinancial · Brampton, ON', color: '#0f6c74' },
  maya:   { name: 'Maya T.', initials: 'MT', role: 'Financial Services Representative', unit: 'easyfinancial · Brampton, ON', color: '#a4373a', tenure: '2 yrs 9 mos' },
  maya1:  { name: 'Maya T.', initials: 'MT', role: 'Branch Manager', unit: 'easyfinancial · Mississauga, ON', color: '#a4373a', tenure: '3 yrs 9 mos' },
  jordan: { name: 'Jordan K.', initials: 'JK', role: 'Financial Services Representative', unit: 'easyfinancial · Brampton, ON', color: '#4f6bed' },
  priya:  { name: 'Priya N.', initials: 'PN', role: 'VP, Field Operations', unit: 'goeasy · Mississauga', color: '#8764b8' },
  chris:  { name: 'Chris B.', initials: 'CB', role: 'SVP, Customer Experience', unit: 'goeasy · Mississauga', color: '#5c2e91' },
  alex:   { name: 'Alex M.', initials: 'AM', role: 'Regional Manager, Ontario West', unit: 'easyfinancial', color: '#005b70' },
  sam:    { name: 'Sam L.', initials: 'SL', role: 'HR Business Partner', unit: 'People & Culture', color: '#c239b3' },
  grace:  { name: 'Grace O.', initials: 'GO', role: 'Team Lead, Customer Support Centre', unit: 'goeasy · Support Centre', color: '#ca5010' },
  omar:   { name: 'Omar H.', initials: 'OH', role: 'Customer Support Specialist', unit: 'goeasy · Support Centre', color: '#498205' },
  lena:   { name: 'Lena W.', initials: 'LW', role: 'Data Analyst, Finance', unit: 'goeasy · Mississauga', color: '#038387' },
  team:   { name: 'Brampton branch team', initials: 'BT', role: '6 people', unit: 'easyfinancial', color: '#0a5ca8' },
};
const VIEWERS = ['daniel', 'maya', 'sam'];

/* ---------- The six recognition categories (slide 7) ----------
   Colours: validated categorical order (slots 1–6), fixed per category. */
const CATS = {
  customer:   { label: 'Customer impact',     tag: 'CustomerImpact',     desc: 'A better outcome for a customer',            color: '#257de0', on: '#fff',    icon: 'heart' },
  collab:     { label: 'Collaboration',       tag: 'Collaboration',      desc: 'Helping another person or team succeed',     color: '#f47230', on: '#fff',    icon: 'people' },
  process:    { label: 'Process improvement', tag: 'ProcessImprovement', desc: 'A simpler, faster, or better way to work',   color: '#00b894', on: '#fff',    icon: 'loop' },
  resilience: { label: 'Resilience',          tag: 'Resilience',         desc: 'Steady through pressure or change',          color: '#f2a600', on: '#0b0b0b', icon: 'shield' },
  growth:     { label: 'Growth',              tag: 'Growth',             desc: 'Learning, improvement or developing others', color: '#ee7fac', on: '#0b0b0b', icon: 'sprout' },
  results:    { label: 'Responsible results', tag: 'ResponsibleResults', desc: 'Hitting targets the right way',              color: '#008a17', on: '#fff',    icon: 'target' },
};
const CAT_KEYS = Object.keys(CATS);

/* ---------- Seed feed ---------- */
function seedPosts() {
  return [
    {
      id: 'exec-grace', type: 'praise', author: 'chris', recipients: ['grace'], cat: 'process', time: 'Yesterday',
      label: 'Executive recognition · November', labelIcon: 'crown',
      text: 'Thank you for redesigning the callback queue in the Support Centre. Wait times dropped from 9 to 4 minutes in three weeks. Customers get answers faster and the team has room to breathe. Keep bringing ideas like this forward!',
      likes: 41, liked: false, shares: 4, seen: 1204,
      comments: [
        { a: 'grace', t: 'Thank you Chris! This was a whole-team effort, especially Omar and the evening shift.' },
        { a: 'lena', t: 'The before/after numbers on this are fantastic.' },
      ],
    },
    {
      id: 'jordan-maya', type: 'praise', author: 'jordan', recipients: ['maya'], cat: 'growth', time: '4 days ago',
      text: 'Thanks Maya for walking me through my first loan applications step by step and checking in after every shift. I closed my first file on my own this week because of you. Can\'t wait to pay it forward!',
      likes: 12, liked: false, shares: 0, seen: 233,
      comments: [{ a: 'daniel', t: 'Love seeing this. Maya has been a natural coach.' }],
    },
    {
      id: 'grace-omar', type: 'praise', author: 'grace', recipients: ['omar'], cat: 'customer', time: '5 days ago',
      text: 'Omar stayed on the line with a customer who had just lost their job and walked them through every option to adjust their payment schedule. The customer called back the next day just to say thank you. That\'s who we are. Keep leading with empathy.',
      likes: 18, liked: false, shares: 1, seen: 410,
      comments: [],
    },
    {
      id: 'alex-team', type: 'praise', author: 'alex', recipients: ['team'], also: ['maya', 'daniel', 'jordan'], cat: 'resilience', time: '1 week ago',
      text: 'Thank you for staying steady through system migration week. Two days of slow screens and not one customer left without help. You kept service levels on target and the mood positive. Proud of this branch. Keep it up!',
      likes: 27, liked: false, shares: 2, seen: 518,
      comments: [{ a: 'priya', t: 'This is what resilience looks like. Thank you Brampton!' }],
    },
    {
      id: 'lena-praise', type: 'praise', author: 'priya', recipients: ['lena'], cat: 'results', time: '2 weeks ago',
      label: 'Executive recognition · November', labelIcon: 'crown',
      text: 'Lena rebuilt our weekly branch performance pack so every metric shows both results and how we got there, including responsible-lending checks. Leaders now spot coaching moments a week earlier. Thank you, and keep pushing us to measure the right things.',
      likes: 33, liked: false, shares: 3, seen: 890,
      comments: [],
    },
  ];
}

/* The praise Daniel writes for Maya (slides 7 & 9) */
const EXAMPLE = {
  to: ['maya'],
  cat: 'collab',
  what: 'Thank you for covering two shifts in our busiest week and coaching Jordan through his first month.',
  why: 'Customers were served and Jordan got a great start.',
  keep: 'Keep up the great work!',
};
const GENERIC = { what: 'Great job this month.', why: '', keep: '' };

/* Comments that arrive after Daniel posts (5 comments, 24 reactions on slide 9) */
const ARRIVALS = [
  { at: 1400, a: 'priya', t: 'This is exactly what goeasy is about. Maya, thank you for showing up for our customers and for Jordan.' },
  { at: 2600, a: 'jordan', t: 'Couldn\'t have done it without you Maya!' },
  { at: 3800, a: 'alex', t: 'Sharing with all of Ontario West. A great example of the formula in action.', share: true },
  { at: 5000, a: 'grace', t: 'Love seeing field and Support Centre celebrate each other.' },
  { at: 6200, a: 'chris', t: 'Maya, I\'d love to have you join one of my leader coffee chats next month.' },
];

/* ---------- Opportunities (slide 10) ---------- */
const OPPS = {
  explore: {
    k: 'Explore · Hours', h: 'Try something new', icon: 'eye', cls: 'explore',
    items: [
      { id: 'shadow', t: 'Job shadowing', d: 'Spend a half-day with the Customer Support Centre, Risk or Credit team.', m: ['4 hrs', 'Virtual or on-site'], spots: '8 spots this month', match: 'collab' },
      { id: 'coffee', t: 'Leader coffee chats', d: '30-minute virtual chat with a VP or SVP about their path.', m: ['30 min', 'Teams'], spots: 'Monthly', match: 'growth' },
      { id: 'present', t: 'Present your work', d: 'Share a win at the monthly Field Ops town hall.', m: ['1 hr', 'Live in Teams'], spots: '3 slots / month' },
    ],
  },
  build: {
    k: 'Build · Weeks', h: 'Grow a skill', icon: 'grad', cls: 'build',
    items: [
      { id: 'training', t: 'Manager training courses', d: 'Leading People Foundations: four modules on coaching, scheduling, responsible lending and performance.', m: ['6 weeks', 'Self-paced + 2 live'], spots: 'Cohort starts Jan 12', match: 'growth' },
      { id: 'upskill', t: 'Upskilling tracks', d: 'Credit analysis, coaching skills, or data basics on the Learning Hub.', m: ['4–8 weeks', 'Learning Hub'], spots: 'Open enrollment' },
      { id: 'mentor', t: 'Mentorship', d: 'Paired with a leader from another function for 12 weeks.', m: ['12 weeks', '1 hr every 2 weeks'], spots: '14 mentors available', match: 'collab' },
    ],
  },
  stretch: {
    k: 'Stretch · Months', h: 'Step up', icon: 'rocket', cls: 'stretch',
    items: [
      { id: 'project', t: 'Project roles', d: 'Join a branch-process or recognition-pilot squad.', m: ['2–3 months', '10% time'], spots: '2 openings' },
      { id: 'acting', t: 'Acting roles', d: 'Cover an Assistant Branch Manager role during a leave.', m: ['3–6 months'], spots: '1 opening · Ontario West' },
      { id: 'coaching', t: 'Coaching', d: 'Become an onboarding coach for new hires in your region.', m: ['Ongoing', '2 hrs / week'], spots: '5 openings', match: 'collab' },
    ],
  },
};
const OPP_BY_ID = Object.fromEntries(Object.values(OPPS).flatMap(g => g.items.map(i => [i.id, i])));

/* ---------- Career paths (slide 11) ---------- */
const FAMILIES = {
  branch: {
    name: 'Branch Lending', brand: 'easyfinancial',
    levels: [
      { id: 'fsr', lvl: 'Level 1', nm: 'Financial Services Rep', tm: 'Typically 2–3 years',
        caps: ['Responsible lending & needs-based conversations', 'Customer service and retention', 'Accurate applications & compliance'],
        exps: ['Shadow a Support Centre team', 'Onboarding buddy for a new hire'] },
      { id: 'bm', lvl: 'Level 2', nm: 'Branch Manager', tm: 'Typically 3–5 years total',
        caps: ['Lead & coach a team of 4–8', 'Branch results, delivered responsibly', 'Hiring, onboarding and scheduling', 'Customer escalations'],
        exps: ['Acting Assistant Branch Manager', 'Onboarding coach', 'Project role on a branch process'] },
      { id: 'rm', lvl: 'Level 3', nm: 'Regional Manager', tm: 'Typically 3+ years as BM',
        caps: ['Lead 8–14 branches through managers', 'Regional planning & performance', 'Develop future branch managers'],
        exps: ['Regional project lead', 'Senior leadership program', 'Cross-functional secondment'] },
    ],
  },
  support: {
    name: 'Customer Support Centre', brand: 'goeasy',
    levels: [
      { id: 'css', lvl: 'Level 1', nm: 'Customer Support Specialist', tm: 'Typically 1–2 years', caps: ['First-contact resolution', 'Empathetic, compliant conversations'], exps: ['Shadow a branch', 'Quality reviewer rotation'] },
      { id: 'tl', lvl: 'Level 2', nm: 'Team Lead', tm: 'Typically 2–4 years total', caps: ['Coach 10–12 specialists', 'Queue & workforce planning'], exps: ['Acting Team Lead', 'Process-improvement project'] },
      { id: 'mgr', lvl: 'Level 3', nm: 'Support Centre Manager', tm: 'Typically 3+ years as TL', caps: ['Lead multiple teams', 'Service-level strategy'], exps: ['Secondment to Operations', 'Senior leadership program'] },
    ],
  },
  leasing: {
    name: 'Leasing & Store Operations', brand: 'easyhome',
    levels: [
      { id: 'sa', lvl: 'Level 1', nm: 'Store Associate', tm: 'Typically 1–2 years', caps: ['Customer leasing conversations', 'Delivery & merchandising'], exps: ['Cross-train in another store', 'Buddy a new associate'] },
      { id: 'sm', lvl: 'Level 2', nm: 'Store Manager', tm: 'Typically 2–4 years total', caps: ['Run store P&L responsibly', 'Lead a small team'], exps: ['Acting Store Manager', 'Regional project'] },
      { id: 'dm', lvl: 'Level 3', nm: 'District Manager', tm: 'Typically 3+ years as SM', caps: ['Lead a district of stores', 'Develop store managers'], exps: ['Senior leadership program'] },
    ],
  },
};

/* ---------- HR monthly view data (slides 9 & 13) ---------- */
const MONTHS = {
  1: { label: 'Month 1', day: 'Day 30', adoption: 64, reach: 41, quality: 79, value: 3, field: 38, corp: 55, under2: 34, mgr: 42, vis: 2, dev: 6, effort: 14, sustain: 72,
       cats: { customer: 58, collab: 71, process: 32, resilience: 49, growth: 44, results: 32 } },
  2: { label: 'Month 2', day: 'Day 60', adoption: 81, reach: 62, quality: 87, value: 6, field: 60, corp: 75, under2: 50, mgr: 55, vis: 4, dev: 14, effort: 12, sustain: 81,
       cats: { customer: 88, collab: 102, process: 47, resilience: 61, growth: 72, results: 42 } },
  3: { label: 'Month 3', day: 'Day 90 · projected', adoption: 86, reach: 71, quality: 90, value: 9, field: 69, corp: 77, under2: 63, mgr: 72, vis: 6, dev: 19, effort: 11, sustain: 85,
       cats: { customer: 96, collab: 112, process: 58, resilience: 64, growth: 86, results: 52 } },
};
const WEEKLY = [41, 58, 79, 108, 92, 101, 104, 115, 108, 114, 120, 126];

/* ---------- State ---------- */
const S = {
  step: 0,
  viewer: 'daniel',
  route: 'recognition',
  profileOf: 'maya',
  filter: null,
  month: 2,
  family: 'branch',
  level: 'bm',
  posts: seedPosts(),
  expanded: new Set(),
  interests: new Set(),
  rsvp: false,
  animated: new Set(),
  typing: {},
  presenterHidden: false,
  oneYearPosts: null,
};
const viewerOf = () => (S.route === 'oneyear' ? 'maya1' : S.viewer);

/* ---------- Helpers ---------- */
function av(id, size = 32, opts = {}) {
  const p = P[id] || P.team;
  const inner = id === 'team' ? ic('people', Math.round(size * .55)) : p.initials;
  return `<span class="av ${opts.ring ? 'ring' : ''}" style="--s:${size}px;background:${p.color}" aria-hidden="true">${inner}${opts.presence ? '<i class="presence"></i>' : ''}</span>`;
}
function avBtn(id, size = 32) {
  if (id === 'team') return av(id, size);
  return `<button class="av-btn" data-act="profile" data-id="${id}" aria-label="Open ${esc(P[id].name)}'s profile">${av(id, size)}</button>`;
}
function nameBtn(id) {
  if (id === 'team') return `<span class="strong">${esc(P.team.name)}</span>`;
  return `<button class="link" data-act="profile" data-id="${id}">${esc(P[id].name)}</button>`;
}
const recipientsOf = p => [...(p.recipients || []), ...(p.also || [])];
const isFor = (p, id) => recipientsOf(p).includes(id);
const mayaRecs = () => S.posts.filter(p => p.type === 'praise' && isFor(p, 'maya'));
const mayaPost = () => S.posts.find(p => p.id === 'daniel-maya');

/* =========================================================
   Rendering — shell
   ========================================================= */
function renderAppbar() {
  const apps = [
    { id: 'activity', l: 'Activity', i: 'bell', badge: S.viewer === 'maya' && mayaPost() ? 1 : 0 },
    { id: 'chat', l: 'Chat', i: 'chat' },
    { id: 'teams', l: 'Teams', i: 'teams' },
    { id: 'calendar', l: 'Calendar', i: 'calendar' },
    { id: 'engage', l: 'Engage', i: 'engage', on: S.route !== 'insights' },
    { id: 'insights', l: 'Power BI', i: 'chart', on: S.route === 'insights' },
  ];
  $('#appbar').innerHTML = apps.map(a => `
    <button class="app ${a.on ? 'on' : ''}" data-act="app" data-app="${a.id}" aria-label="${a.l}">
      ${ic(a.i, 22)}<span>${a.l}</span>${a.badge ? `<span class="badge">${a.badge}</span>` : ''}
    </button>`).join('') + `<div class="app-sep"></div>
    <button class="app" data-act="app" data-app="apps" aria-label="Apps">${ic('apps', 22)}<span>Apps</span></button>`;
}

function renderMe() {
  const id = viewerOf();
  const p = P[id];
  $('#meBtn').innerHTML = `<span class="me-name"><b>${esc(p.name)}</b>${esc(p.role)}</span>${av(id, 32, { presence: true })}`;
}

function renderNav() {
  const r = S.route;
  const item = (key, icon, label, on, extra = '') =>
    `<button class="en-item ${on ? 'on' : ''}" data-act="nav" data-nav="${key}">${icon}<span>${label}</span>${extra}</button>`;
  const comm = (key, label, bg, icon, on, extra = '') =>
    item(key, `<span class="comm-ic" style="background:${bg}">${ic(icon, 15)}</span>`, label, on, extra);
  $('#engageNav').innerHTML = `
    <div class="en-head"><span class="en-logo">${ic('engage', 18)}</span><div><b>Viva Engage</b><span>goeasy network</span></div></div>
    ${item('home', ic('home', 18), 'Home', false)}
    ${item('storyline', ic('book', 18), 'Storyline', r === 'profile' && S.profileOf === S.viewer)}
    ${item('leadership', ic('crown', 18), 'Leadership corner', false)}
    ${item('answers', ic('question', 18), 'Answers', false)}
    <div class="en-sec"><span>Communities</span></div>
    ${comm('recognition', 'goeasy Recognition', 'linear-gradient(135deg,#0a5ca8,#6cbd45)', 'star', r === 'recognition' || r === 'oneyear', S.filter ? '' : '')}
    ${comm('growth', 'Career Growth @ goeasy', 'linear-gradient(135deg,#3d8a24,#6cbd45)', 'stairs', r === 'growth' || r === 'paths')}
    ${comm('field', 'easyfinancial Field · Ontario', '#005b70', 'mapPin', false)}
    ${comm('allco', 'All Company', '#5c2e91', 'megaphone', false)}
    <div class="en-sec"><span>Analytics</span></div>
    ${item('insights', ic('chart', 18), 'Recognition insights', r === 'insights')}
    <div class="en-foot"><b>${ic('lock', 14)} Already licensed</b>Viva Engage is part of goeasy's Microsoft 365. No new platform, no new build.</div>`;
}

function render() {
  renderAppbar();
  renderMe();
  renderNav();
  $('#content').classList.toggle('no-nav', S.route === 'insights');
  const views = { recognition: viewRecognition, growth: viewGrowth, paths: viewPaths, insights: viewInsights, profile: viewProfile, oneyear: viewOneYear };
  $('#main').innerHTML = (views[S.route] || viewRecognition)();
  if (S.route === 'insights') bindLineChart();
  renderPresenter();
}

function go(route, opts = {}) {
  S.route = route;
  if (opts.profileOf) S.profileOf = opts.profileOf;
  render();
  if (!opts.keepScroll) $('#main').scrollTop = 0;
}

/* =========================================================
   View: goeasy Recognition community (slides 8–9)
   ========================================================= */
function coverDeco(seed = 1) {
  // abstract arcs echoing the goeasy deck
  return `<svg class="deco" viewBox="0 0 800 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <circle cx="${700 - seed * 20}" cy="150" r="140" fill="rgba(255,255,255,.08)"/>
    <circle cx="${720 - seed * 20}" cy="150" r="96" fill="rgba(255,255,255,.08)"/>
    <circle cx="90" cy="-30" r="110" fill="rgba(255,255,255,.06)"/>
    <path d="M0 120 C 200 60, 380 160, 800 70" stroke="rgba(255,255,255,.18)" stroke-width="2" fill="none"/>
    <path d="M0 100 C 220 40, 420 150, 800 40" stroke="rgba(255,255,255,.1)" stroke-width="1.5" fill="none"/>
    <g fill="rgba(255,255,255,.55)"><circle cx="520" cy="34" r="2.5"/><circle cx="560" cy="58" r="1.8"/><circle cx="610" cy="26" r="2.2"/><circle cx="455" cy="52" r="1.5"/></g>
  </svg>`;
}

function communityHero({ name, desc, cover = '', avatarBg, icon, members, tabs, tabOn, coverText }) {
  return `<section class="card comm-hero">
    <div class="comm-cover ${cover}">${coverDeco(cover ? 3 : 1)}${coverText ? `<div class="cover-text">${coverText}</div>` : ''}</div>
    <div class="comm-id">
      <div class="comm-avatar" style="background:${avatarBg}">${ic(icon, 34)}</div>
      <div class="comm-title"><h1>${name}</h1><p>${desc}</p></div>
      <div class="comm-actions">
        <div class="member-stack">${['priya', 'daniel', 'grace', 'omar', 'jordan'].map(id => av(id, 28)).join('')}</div>
        <span class="muted sm" style="align-self:center">${members}</span>
        <button class="btn sm done">${ic('check', 14)} Joined</button>
      </div>
    </div>
    <div class="comm-tabs">${tabs.map(t => `<button class="comm-tab ${t.k === tabOn ? 'on' : ''}" data-act="${t.act || 'noop'}" ${t.data || ''}>${t.l}</button>`).join('')}</div>
  </section>`;
}

function viewRecognition() {
  const viewer = S.viewer;
  const posts = S.posts.filter(p => !S.filter || p.cat === S.filter);
  const counts = Object.fromEntries(CAT_KEYS.map(k => [k, MONTHS[2].cats[k] + (k === 'collab' && mayaPost() ? 1 : 0)]));
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return `<div class="page"><div class="cols">
    <div>
      ${communityHero({
        name: 'goeasy Recognition', desc: 'One place to give, see, and track recognition across easyfinancial, easyhome, LendCare and corporate.',
        avatarBg: 'linear-gradient(135deg,#0a5ca8,#6cbd45)', icon: 'star', members: '2,380 members',
        tabs: [{ k: 'conv', l: 'Conversations' }, { k: 'praise', l: 'Praise', act: 'filter', data: 'data-cat=""' }, { k: 'about', l: 'About' }, { k: 'files', l: 'Files' }, { k: 'events', l: 'Events' }],
        tabOn: 'conv', coverText: '<b>Recognize now. Grow over time.</b>Get noticed · Get opportunity · See the path',
      })}
      <section class="card composer-bar">
        <div class="cb-row">${av(viewer, 40)}<button class="cb-input" data-act="compose">Share a win, say thank you, or praise a colleague…</button></div>
        <div class="cb-types">
          <button class="cb-type" data-act="compose">${ic('chat', 16)} Discussion</button>
          <button class="cb-type" data-act="compose">${ic('question', 16)} Question</button>
          <button class="cb-type praise ${S.step === 1 ? 'pulse' : ''}" data-act="compose" id="praiseBtn">${ic('medal', 16)} Praise</button>
          <button class="cb-type" data-act="compose">${ic('poll', 16)} Poll</button>
          <button class="cb-type" data-act="compose">${ic('article', 16)} Article</button>
        </div>
      </section>
      ${S.filter ? `<div class="filter-note">${ic('info', 16)} Showing <b>#${CATS[S.filter].tag}</b> recognitions only <button class="btn sm subtle" data-act="filter" data-cat="" style="margin-left:auto">${ic('x', 14)} Clear filter</button></div>` : `
      <section class="card pinned">
        <div class="kick">${ic('pin', 14)} Pinned by Sam L. · People &amp; Culture</div>
        <h3>How we recognize here</h3>
        <div class="muted">Every post uses the recognition formula and one of six categories, so every recognition is meaningful <em>and</em> countable.</div>
        <div class="formula"><span class="f">What they did</span><span class="plus">+</span><span class="f">Why it mattered</span><span class="plus">+</span><span class="f">Keep it going</span></div>
      </section>`}
      <div class="feed" id="feed">${posts.map(postCard).join('') || `<div class="card card-pad muted">No posts in this category yet.</div>`}</div>
    </div>
    <aside class="rail">
      <section class="card card-pad">
        <div class="card-h"><h3>This month</h3><span class="muted sm">Pilot · Month 2</span></div>
        <div class="mini-stats">
          <div class="mini-stat"><b>${total}</b><span>recognitions</span></div>
          <div class="mini-stat"><b>62%</b><span>people recognized</span></div>
          <div class="mini-stat"><b>81%</b><span>managers active</span></div>
        </div>
      </section>
      <section class="card card-pad">
        <div class="card-h"><h3>Categories</h3><span class="muted sm">Click to filter</span></div>
        <div class="cat-list">${CAT_KEYS.map(k => { const c = CATS[k]; return `
          <button class="cat-row ${S.filter === k ? 'on' : ''}" data-act="filter" data-cat="${k}">
            <span class="cat-dot" style="background:${c.color};color:${c.on}">${ic(c.icon, 15)}</span>
            <span><span class="t">${c.label}</span><br><span class="d">${c.desc}</span></span>
            <span class="n">${counts[k]}</span>
          </button>`; }).join('')}</div>
      </section>
      <section class="card card-pad">
        <h3>${ic('crown', 16)} Executive spotlight</h3>
        <div class="muted sm">Each executive recognizes someone by name each month.</div>
        <div class="exec-track">${Array.from({ length: 9 }, (_, i) => `<i class="${i < 7 ? 'on' : ''}"></i>`).join('')}</div>
        <div class="sm"><b>7 of 9</b> executives have posted in November</div>
      </section>
      <section class="card card-pad">
        <div class="teams-note">${ic('teams', 18)}<div><b>Praise straight from Teams</b><br>Managers post here without leaving Teams. Same community, same formula, no extra app.</div></div>
      </section>
    </aside>
  </div></div>`;
}

function sparkSVG(color) {
  return `<svg class="spark" viewBox="0 0 180 120" aria-hidden="true">
    <g fill="${color}" opacity=".55"><circle cx="120" cy="30" r="4"/><circle cx="150" cy="60" r="3"/><circle cx="96" cy="70" r="2.5"/><circle cx="160" cy="24" r="2"/></g>
    <g fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" opacity=".45"><path d="M135 88l8-8M60 30l6 6M168 96l-4-10"/></g>
    <path d="M140 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="${color}" opacity=".7"/>
  </svg>`;
}

function praiseBanner(p, small = false) {
  const c = CATS[p.cat];
  const rec = p.recipients;
  return `<div class="praise" style="--c:${c.color};--ink-on:${c.on}">
    ${sparkSVG(c.color)}
    <div class="praise-badge">${ic(c.icon, small ? 22 : 28)}</div>
    <div style="min-width:0">
      <div class="praise-kicker">Praise · ${c.label}</div>
      <div class="praise-to">${rec.length ? rec.map(id => `${av(id, small ? 22 : 26)} ${nameBtn(id)}`).join('<span class="muted">,</span> ') : '<span class="muted" style="font-weight:600">Choose who to praise</span>'}</div>
    </div>
  </div>`;
}

function postCard(p) {
  const a = P[p.author];
  const isMine = p.author === viewerOf();
  const show = S.expanded.has(p.id) ? p.comments : p.comments.slice(-2);
  const hidden = p.comments.length - show.length;
  const typing = S.typing[p.id];
  return `<article class="post ${p.fresh ? 'fresh' : ''}" id="post-${p.id}">
    ${p.label ? `<div class="post-label ${p.labelCls || ''}">${ic(p.labelIcon || 'star', 14)} ${esc(p.label)}</div>` : ''}
    <header class="post-h">
      ${avBtn(p.author, 40)}
      <div class="post-meta">
        <div>${nameBtn(p.author)} <span class="muted">· ${esc(a.role)}</span></div>
        <div class="muted sm">${esc(p.time)} · ${ic('globe', 12)} ${esc(p.community || 'goeasy Recognition')}${p.also ? ` · with ${p.also.map(id => P[id].name).join(', ')}` : ''}</div>
      </div>
      <button class="icon-btn" data-act="noop" aria-label="More options">${ic('more', 18)}</button>
    </header>
    ${p.announce ? p.announce : ''}
    ${p.type === 'praise' ? praiseBanner(p) : ''}
    <div class="post-body">${esc(p.text)}</div>
    ${p.cat ? `<div class="post-tags"><button class="tag" data-act="filter" data-cat="${p.cat}">#${CATS[p.cat].tag}</button>${p.extraTags ? p.extraTags.map(t => `<span class="tag">#${t}</span>`).join('') : ''}</div>` : ''}
    <div class="post-stats">
      <span class="reacts"><span class="r like">${ic('like', 11)}</span><span class="r heart">${ic('heart', 11)}</span>${p.likes > 10 ? `<span class="r clap">${ic('sparkle', 11)}</span>` : ''}</span>
      <span class="likes-n" data-n="${p.likes}">${p.likes}</span>
      <span class="sp"><span>${p.comments.length} comment${p.comments.length === 1 ? '' : 's'}</span>${p.shares ? `<span>${p.shares} share${p.shares === 1 ? '' : 's'}</span>` : ''}<span>${ic('eye', 14)} ${p.seen.toLocaleString()}</span></span>
    </div>
    <div class="post-actions">
      <button class="pa ${p.liked ? 'on' : ''}" data-act="like" data-id="${p.id}">${ic('like', 18)} ${p.liked ? 'Liked' : 'Like'}</button>
      <button class="pa" data-act="focusComment" data-id="${p.id}">${ic('comment', 18)} Comment</button>
      <button class="pa" data-act="share" data-id="${p.id}">${ic('share', 18)} Share</button>
    </div>
    <div class="comments">
      ${hidden > 0 ? `<button class="more-comments" data-act="expand" data-id="${p.id}">View ${hidden} earlier comment${hidden === 1 ? '' : 's'}</button>` : ''}
      ${show.map(c => `<div class="cmt">${avBtn(c.a, 30)}<div class="cmt-bubble"><div class="who">${nameBtn(c.a)} <span class="muted">· ${esc(P[c.a].role)}</span></div><p>${esc(c.t)}</p></div></div>`).join('')}
      ${typing ? `<div class="typing">${av(typing, 20)} ${esc(P[typing].name)} is typing <span class="dots"><i></i><i></i><i></i></span></div>` : ''}
      <div class="cmt-new">${av(viewerOf(), 30)}<label class="field"><span class="sr">Write a comment</span><input type="text" placeholder="${isMine ? 'Add to your post…' : 'Write a comment…'}" data-comment="${p.id}"><button class="icon-btn" data-act="sendComment" data-id="${p.id}" aria-label="Send">${ic('send', 16)}</button></label></div>
    </div>
  </article>`;
}

function rerenderPost(id) {
  const el = $(`#post-${id}`);
  const p = S.posts.find(x => x.id === id) || (S.oneYearPosts || []).find(x => x.id === id);
  if (!el || !p) return;
  const input = el.querySelector('input[data-comment]');
  const draft = input ? input.value : '';
  const hadFocus = input && document.activeElement === input;
  p.fresh = false;
  el.outerHTML = postCard(p);
  const ni = $(`#post-${id} input[data-comment]`);
  if (ni) { ni.value = draft; if (hadFocus) ni.focus(); }
}

/* =========================================================
   Composer — the recognition formula (slide 7)
   ========================================================= */
let C = null;
function openComposer(prefill) {
  C = { to: [], cat: null, what: '', why: '', keep: '', ddOpen: false, q: '', ...(prefill || {}) };
  if (prefill && prefill.to) C.to = [...prefill.to];
  const author = viewerOf();
  $('#modalRoot').innerHTML = `
  <div class="scrim" data-act="scrim">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="cmpTitle">
      <div class="modal-h">${av(author, 36)}<h2 id="cmpTitle">New post in goeasy Recognition</h2><button class="icon-btn" data-act="closeModal" aria-label="Close">${ic('x', 18)}</button></div>
      <div class="modal-tabs">
        <button class="modal-tab">${ic('chat', 15)} Discussion</button>
        <button class="modal-tab">${ic('question', 15)} Question</button>
        <button class="modal-tab on">${ic('medal', 15)} Praise</button>
        <button class="modal-tab">${ic('poll', 15)} Poll</button>
      </div>
      <div class="modal-b"><div class="cmp">
        <div class="cmp-form">
          <div class="quick">
            <button data-act="cmpGeneric">${ic('alert', 14)} Try a generic message</button>
            <button class="magic" data-act="cmpExample">${ic('sparkle', 14)} Fill the meaningful example</button>
          </div>
          <div>
            <div class="fl">Who do you want to praise?</div>
            <div id="cmpTo"></div>
          </div>
          <div>
            <div class="fl">Choose one of six categories <span class="hint">Makes every recognition countable</span></div>
            <div class="badges" id="cmpCats"></div>
          </div>
          <div>
            <div class="fl"><span class="step">1</span> What they did <span class="hint">Be specific</span></div>
            <textarea class="ta" id="fWhat" data-f="what" placeholder="e.g. Thank you for covering two shifts in our busiest week…"></textarea>
          </div>
          <div>
            <div class="fl"><span class="step">2</span> Why it mattered <span class="hint">The impact</span></div>
            <textarea class="ta short" id="fWhy" data-f="why" placeholder="e.g. Customers were served and Jordan got a great start."></textarea>
          </div>
          <div>
            <div class="fl"><span class="step">3</span> Keep it going <span class="hint">Encourage</span></div>
            <textarea class="ta short" id="fKeep" data-f="keep" placeholder="e.g. Keep up the great work!"></textarea>
          </div>
          <div id="cmpCoach"></div>
        </div>
        <div class="cmp-side">
          <div class="qc" id="cmpChecks"></div>
          <div class="preview-label">Preview</div>
          <div class="preview" id="cmpPreview"></div>
          <div class="audience">${ic('globe', 14)} Visible to everyone in goeasy · tagged posts flow into the HR monthly view</div>
        </div>
      </div></div>
      <div class="modal-f">
        <span class="grow">${ic('teams', 16)} Also available from Teams · posting as ${esc(P[author].name)}</span>
        <button class="btn" data-act="closeModal">Cancel</button>
        <button class="btn primary" id="cmpPost" data-act="cmpPost" disabled>${ic('send', 16)} Post praise</button>
      </div>
    </div>
  </div>`;
  ['what', 'why', 'keep'].forEach(f => { $(`[data-f="${f}"]`).value = C[f]; });
  renderComposerTo();
  renderComposerCats();
  updateComposer();
}

function renderComposerTo() {
  const pool = ['maya', 'jordan', 'omar', 'grace', 'lena', 'alex'].filter(id => id !== viewerOf() && !(viewerOf() === 'maya1' && id === 'maya'));
  const results = pool.filter(id => !C.to.includes(id) && P[id].name.toLowerCase().includes(C.q.toLowerCase()));
  const suggestions = (viewerOf() === 'maya1' ? ['jordan'] : ['maya', 'jordan']).filter(id => !C.to.includes(id));
  $('#cmpTo').innerHTML = `
    <div class="to-box">
      ${C.to.map(id => `<span class="chip">${av(id, 24)} ${esc(P[id].name)}<button data-act="cmpRemove" data-id="${id}" aria-label="Remove ${esc(P[id].name)}">${ic('x', 12)}</button></span>`).join('')}
      <input id="cmpSearch" type="text" placeholder="${C.to.length ? 'Add another person' : 'Search for a colleague'}" value="${esc(C.q)}" autocomplete="off">
      ${C.ddOpen && results.length ? `<div class="people-dd">${results.map(id => `<button data-act="cmpAdd" data-id="${id}">${av(id, 28)}<span><b>${esc(P[id].name)}</b><br><span class="s">${esc(P[id].role)} · ${esc(P[id].unit)}</span></span></button>`).join('')}</div>` : ''}
    </div>
    ${suggestions.length ? `<div class="suggest">Suggested from your team: ${suggestions.map(id => `<button data-act="cmpAdd" data-id="${id}">${av(id, 20)} ${esc(P[id].name)}</button>`).join('')}</div>` : ''}`;
}

function renderComposerCats() {
  $('#cmpCats').innerHTML = CAT_KEYS.map(k => { const c = CATS[k]; return `
    <button class="badge-opt ${C.cat === k ? 'on' : ''}" style="--c:${c.color};--ink-on:${c.on}" data-act="cmpCat" data-cat="${k}" aria-pressed="${C.cat === k}">
      <span class="bd">${ic(c.icon, 17)}</span><span><span class="t">${c.label}</span><br><span class="d">${c.desc}</span></span>
    </button>`; }).join('');
}

function composerChecks() {
  const what = C.what.trim(), why = C.why.trim(), keep = C.keep.trim();
  const generic = /^(great|good|nice|awesome|amazing)\s+(job|work)\b/i.test(what) || (what.length > 0 && what.length < 40);
  return {
    generic,
    items: [
      { ok: C.to.length > 0, t: 'Names who is being recognized' },
      { ok: !!C.cat, t: 'Tagged with one of six categories' },
      { ok: what.length >= 40 && !generic, t: 'What they did: a specific action' },
      { ok: why.length >= 15, t: 'Why it mattered: the impact' },
      { ok: keep.length >= 6, t: 'Keep it going: encouragement' },
    ],
  };
}

function updateComposer() {
  const { generic, items } = composerChecks();
  const passed = items.filter(i => i.ok).length;
  const pct = Math.round(passed / items.length * 100);
  const all = passed === items.length;
  $('#cmpChecks').innerHTML = `
    <div class="qc-h"><b>Recognition quality check</b>${all ? `<span class="st good">${ic('checkCircle', 14)} Meets standard</span>` : `<span class="muted sm">${passed}/${items.length}</span>`}</div>
    <div class="qc-meter"><i class="${all ? 'full' : ''}" style="width:${pct}%"></i></div>
    <div class="qc-list">${items.map(i => `<div class="qc-item ${i.ok ? 'on' : ''}"><span class="ck">${i.ok ? ic('check', 12) : ''}</span>${i.t}</div>`).join('')}</div>`;
  $('#cmpCoach').innerHTML = generic
    ? `<div class="coach">${ic('bulb', 18)}<div><b>This reads as too generic.</b> "Great job this month" is nice, but it doesn't say what Maya did. Add the specific action, why it mattered, and how to keep it going.</div></div>`
    : all ? `<div class="coach ok">${ic('checkCircle', 18)}<div><b>Much more meaningful.</b> Specific, tied to impact, and tagged, so it counts toward the ≥85% quality standard.</div></div>` : '';
  const text = [C.what, C.why, C.keep].map(s => s.trim()).filter(Boolean).join(' ');
  const author = viewerOf();
  $('#cmpPreview').innerHTML = `
    <header class="post-h">${av(author, 32)}<div class="post-meta"><div class="strong">${esc(P[author].name)} <span class="muted">· ${esc(P[author].role)}</span></div><div class="muted sm">Just now · goeasy Recognition</div></div></header>
    ${C.cat ? praiseBanner({ cat: C.cat, recipients: C.to }, true) : ''}
    ${text ? `<div class="post-body">${esc(text)}</div>` : `<div class="empty">Your message will appear here…</div>`}
    ${C.cat ? `<div class="post-tags"><span class="tag">#${CATS[C.cat].tag}</span></div>` : ''}`;
  $('#cmpPost').disabled = !all;
}

function publishPraise() {
  const author = viewerOf();
  const text = [C.what, C.why, C.keep].map(s => s.trim()).filter(Boolean).join(' ');
  const isStory = author === 'daniel' && C.to.includes('maya') && !mayaPost();
  const id = isStory ? 'daniel-maya' : `p${Date.now()}`;
  const post = { id, type: 'praise', author, recipients: [...C.to], cat: C.cat, time: 'Just now', text, likes: 0, liked: false, shares: 0, seen: 1, comments: [], fresh: true };
  if (S.route === 'oneyear' && S.oneYearPosts) {
    S.oneYearPosts.unshift(post);
  } else {
    S.posts.unshift(post);
  }
  closeModal();
  S.filter = null;
  if (S.route !== 'oneyear') S.route = 'recognition';
  if (isStory && S.step === 2) S.step = 3;
  render();
  $('#main').scrollTop = 0;
  toast({ title: 'Praise posted to goeasy Recognition', body: `Tagged #${CATS[post.cat].tag} · counted in the HR monthly view`, icon: 'checkCircle', cls: 'good' });
  scrollToPost(id);
  if (isStory) animateReactions(id);
  else simpleReactions(id);
}

function scrollToPost(id) {
  setTimeout(() => {
    const el = $(`#post-${id}`), main = $('#main');
    if (!el) return;
    main.scrollTop = el.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop - 16;
  }, 350);
}

function ensurePosted() {
  if (mayaPost()) return false;
  S.posts.unshift({ id: 'daniel-maya', type: 'praise', author: 'daniel', recipients: ['maya'], cat: EXAMPLE.cat, time: 'Just now',
    text: `${EXAMPLE.what} ${EXAMPLE.why} ${EXAMPLE.keep}`, likes: 0, liked: false, shares: 0, seen: 1, comments: [], fresh: true });
  return true;
}

function animateReactions(id) {
  if (S.animated.has(id)) return;
  S.animated.add(id);
  const p = () => S.posts.find(x => x.id === id);
  let n = 0;
  const likeTimer = setInterval(() => {
    const post = p(); if (!post) return clearInterval(likeTimer);
    if (n >= 24 || S.ff) return clearInterval(likeTimer);
    n++; post.likes++; post.seen += 7 + Math.floor(Math.random() * 9);
    const el = $(`#post-${id} .likes-n`);
    if (el) { el.textContent = post.likes; el.classList.remove('count-bump'); void el.offsetWidth; el.classList.add('count-bump'); }
  }, 260);
  ARRIVALS.forEach((c, i) => {
    setTimeout(() => { if (S.ff) return; S.typing[id] = c.a; rerenderPost(id); }, c.at - 700);
    setTimeout(() => {
      const post = p(); if (!post || S.ff) return;
      delete S.typing[id];
      post.comments.push({ a: c.a, t: c.t });
      if (c.share) post.shares += 3;
      rerenderPost(id);
      if (i === ARRIVALS.length - 1 && S.viewer === 'daniel' && S.route === 'recognition') {
        toast({ title: 'Chris B. invited Maya to a coffee chat', body: 'Recognition is already opening doors.', icon: 'coffee' });
      }
    }, c.at);
  });
}
function simpleReactions(id) {
  let n = 0;
  const t = setInterval(() => {
    const post = [...S.posts, ...(S.oneYearPosts || [])].find(x => x.id === id);
    if (!post || n++ >= 9) return clearInterval(t);
    post.likes++; post.seen += 6;
    const el = $(`#post-${id} .likes-n`);
    if (el) el.textContent = post.likes;
  }, 380);
}

/* =========================================================
   View: profile / storyline (Maya gets noticed)
   ========================================================= */
function viewProfile() {
  const id = S.profileOf;
  const p = P[id];
  const recs = S.posts.filter(x => x.type === 'praise' && isFor(x, id));
  const given = S.posts.filter(x => x.type === 'praise' && x.author === id);
  const catCount = {};
  recs.forEach(r => { catCount[r.cat] = (catCount[r.cat] || 0) + 1; });
  const isMaya = id === 'maya';
  const isMe = id === S.viewer;
  const leaders = new Set(recs.map(r => r.author)).size;
  return `<div class="page">
    <section class="card profile-hero">
      <div class="profile-cover">${coverDeco(2)}</div>
      <div class="profile-id">
        ${av(id, 104)}
        <div style="min-width:0;padding-top:48px">
          <h1>${esc(p.name)}</h1>
          <div class="role">${esc(p.role)}</div>
          <div class="meta"><span>${ic('mapPin', 14)} ${esc(p.unit)}</span>${p.tenure ? `<span>${ic('clock', 14)} ${p.tenure} at goeasy</span>` : ''}<span>${ic('people', 14)} Reports to ${isMaya ? 'Daniel R.' : 'Alex M.'}</span></div>
        </div>
        <div class="acts">
          ${isMe ? `<button class="btn" data-act="nav" data-nav="growth">${ic('stairs', 16)} Explore growth</button>` : `<button class="btn primary" data-act="composeFor" data-id="${id}">${ic('medal', 16)} Praise ${esc(p.name.split(' ')[0])}</button>`}
        </div>
      </div>
      <div class="comm-tabs"><button class="comm-tab on">Recognition</button><button class="comm-tab">Storyline</button><button class="comm-tab">About</button></div>
    </section>
    <div class="pstats">
      <div class="card pstat hl"><b>${recs.length}</b><span>recognitions received</span></div>
      <div class="card pstat"><b>${Object.keys(catCount).length}</b><span>categories recognized</span></div>
      <div class="card pstat"><b>${leaders}</b><span>people recognized ${isMaya ? 'her' : 'them'}</span></div>
      <div class="card pstat"><b>${given.length}</b><span>recognitions given</span></div>
    </div>
    <div class="cols">
      <div class="card card-pad">
        <div class="card-h"><h3>Recognition history</h3><span class="muted sm">${ic('lock', 12)} Feeds appraisals &amp; growth plan</span></div>
        ${recs.length ? recs.map(r => { const c = CATS[r.cat]; const fresh = r.id === 'daniel-maya'; return `
          <div class="rec-mini ${fresh && S.step >= 4 && S.step < 6 ? 'new' : ''}">
            <span class="bd" style="--c:${c.color};--ink-on:${c.on}">${ic(c.icon, 18)}</span>
            <div style="min-width:0">
              <div class="txt">${esc(r.text)}</div>
              <div class="by">${esc(P[r.author].name)} · ${esc(P[r.author].role)} · ${esc(r.time)} · <span style="color:var(--brand);font-weight:600">#${c.tag}</span>${fresh ? '<span class="new-pill">NEW</span>' : ''}</div>
            </div>
          </div>`; }).join('') : `<div class="muted">No recognitions yet.</div>`}
      </div>
      <aside class="rail">
        <section class="card card-pad">
          <h3>Strengths others see</h3>
          <div class="muted sm" style="margin-bottom:12px">Recognitions by category</div>
          ${recs.length ? hbars(CAT_KEYS.filter(k => catCount[k]).map(k => ({ label: CATS[k].label, value: catCount[k], color: CATS[k].color, fmt: catCount[k], tip: `${CATS[k].label}\n${catCount[k]} recognition${catCount[k] > 1 ? 's' : ''}` })), { max: Math.max(...Object.values(catCount), 1), compact: true }) : '<div class="muted sm">—</div>'}
        </section>
        ${isMaya ? growthPlanCard() : ''}
      </aside>
    </div>
  </div>`;
}

function growthPlanCard() {
  const interests = [...S.interests].map(i => OPP_BY_ID[i]?.t).filter(Boolean);
  const sugg = [
    { id: 'coffee', i: 'coffee', bg: '#e8f1fb', c: 'var(--brand)', s: 'Chris B. invited you · Explore' },
    { id: 'mentor', i: 'people', bg: '#fdf0f8', c: '#9b1c7a', s: 'Matches #Growth & #Collaboration · Build' },
    { id: 'shadow', i: 'eye', bg: '#eef8e9', c: 'var(--green-700)', s: 'Field ↔ corporate · Explore' },
  ];
  return `<section class="card card-pad">
    <div class="card-h"><h3>${ic('route', 16)} My growth plan (IGP)</h3><span class="muted sm">With Daniel R.</span></div>
    <div class="igp-step done"><span class="ck">${ic('check', 12)}</span><div>Recognition history attached<div class="s">${mayaRecs().length} posts sync automatically from Engage</div></div></div>
    <div class="igp-step ${interests.length ? 'done' : 'now'}"><span class="ck">${interests.length ? ic('check', 12) : '2'}</span><div>Choose a growth opportunity<div class="s">${interests.length ? esc(interests.join(', ')) : 'Pick from the growth menu'}</div></div></div>
    <div class="igp-step"><span class="ck">3</span><div>Growth conversation with Daniel<div class="s">Thu, Dec 3 · 30 min · Teams</div></div></div>
    <div style="margin-top:6px" class="muted sm"><b style="color:var(--ink)">Suggested for you</b> · based on what you're recognized for</div>
    ${sugg.map(s => { const o = OPP_BY_ID[s.id]; const done = S.interests.has(s.id); return `
      <div class="sugg"><span class="si" style="background:${s.bg};color:${s.c}">${ic(s.i, 18)}</span><div style="min-width:0"><div class="t">${o.t}</div><div class="s">${s.s}</div></div>
      <button class="btn sm ${done ? 'done' : ''}" data-act="interest" data-id="${s.id}">${done ? ic('check', 14) + ' Requested' : 'Interested'}</button></div>`; }).join('')}
    <button class="btn subtle sm" style="margin-top:10px" data-act="nav" data-nav="growth">See all opportunities ${ic('arrowR', 14)}</button>
  </section>`;
}

/* =========================================================
   View: Career Growth community — opportunities (slide 10)
   ========================================================= */
function growthTabs(on) {
  return [
    { k: 'opps', l: 'Opportunities', act: 'nav', data: 'data-nav="growth"' },
    { k: 'paths', l: 'Career paths', act: 'nav', data: 'data-nav="paths"' },
    { k: 'events', l: 'Events', act: 'nav', data: 'data-nav="growth"' },
    { k: 'conv', l: 'Conversations' },
  ].map(t => ({ ...t, on }));
}

function viewGrowth() {
  const viewer = S.viewer;
  const myCats = new Set(mayaRecs().map(r => r.cat));
  const forMaya = viewer === 'maya';
  return `<div class="page">
    ${communityHero({
      name: 'Career Growth @ goeasy', desc: 'Recognized strengths open doors. Every opportunity is posted openly here, and anyone can self-nominate or be nominated by their manager.',
      cover: 'green', avatarBg: 'linear-gradient(135deg,#3d8a24,#6cbd45)', icon: 'stairs', members: '2,380 members',
      tabs: growthTabs(), tabOn: 'opps', coverText: '<b>A clear menu of ways to grow</b>Explore · Build · Stretch',
    })}
    <div class="toolbar">
      <div><h3 style="margin:0;font-size:17px">The growth menu</h3><div class="muted sm">${forMaya ? `Highlighted items match what you're recognized for` : 'Posted openly · self- or manager-nominated'}</div></div>
      <div class="seg" role="group" aria-label="Time commitment"><button class="on">All</button><button data-act="noop">Field-friendly</button><button data-act="noop">Remote</button></div>
    </div>
    <div class="opp-grid">${Object.values(OPPS).map(g => `
      <section class="card opp-col">
        <div class="opp-col-h ${g.cls}"><div class="k">${g.k}</div><div class="h">${g.h}</div><span class="big">${ic(g.icon, 30)}</span></div>
        ${g.items.map(o => { const matched = forMaya && myCats.has(o.match); const done = S.interests.has(o.id); return `
          <div class="opp ${matched ? 'matched' : ''}">
            <div class="t">${o.t}${matched ? `<span class="match">${ic('sparkle', 11)} Matches #${CATS[o.match].tag}</span>` : ''}</div>
            <div class="d">${o.d}</div>
            <div class="m">${o.m.map(x => `<span>${ic('clock', 12)} ${x}</span>`).join('')}<span>${ic('flag', 12)} ${o.spots}</span></div>
            <div class="row"><button class="btn sm ${done ? 'done' : ''}" data-act="interest" data-id="${o.id}">${done ? ic('check', 14) + (forMaya ? ' Requested' : ' Nominated') : forMaya || viewer === 'maya1' ? "I'm interested" : 'Nominate someone'}</button></div>
          </div>`; }).join('')}
      </section>`).join('')}
    </div>
    <div class="cols">
      <section class="card event-card">
        <div class="cal"><div class="mo">MAR</div><div class="dd">11</div></div>
        <div>
          <div class="strong" style="font-size:16px">Internal Career Fair · Spring 2027</div>
          <div class="muted sm">${ic('clock', 12)} Thu 12:00–3:00 PM ET · ${ic('globe', 12)} Hybrid: Mississauga HQ + live online for field teams</div>
          <div class="sm" style="margin-top:6px">Twice a year. Teams showcase their roles and paths; branch staff join live from Teams.</div>
          <div class="sm muted" style="margin-top:4px">${S.rsvp ? 313 : 312} going · 48 from Ontario West</div>
        </div>
        <button class="btn ${S.rsvp ? 'done' : 'primary'}" data-act="rsvp">${S.rsvp ? ic('check', 14) + ' Going' : 'RSVP'}</button>
      </section>
      <div class="access">${ic('info', 20)}<div><b>How access works</b><br>Every opportunity is posted openly in Engage. Employees self-nominate or managers nominate, and recognition history can be attached to show readiness.</div></div>
    </div>
  </div>`;
}

function openInterest(oid) {
  const o = OPP_BY_ID[oid];
  const self = S.viewer === 'maya';
  const recN = mayaRecs().length;
  $('#modalRoot').innerHTML = `
  <div class="scrim" data-act="scrim">
    <div class="modal narrow" role="dialog" aria-modal="true" aria-labelledby="intTitle">
      <div class="modal-h"><span class="pbi-ic" style="background:linear-gradient(135deg,#3d8a24,#6cbd45);color:#fff">${ic('stairs', 20)}</span><h2 id="intTitle">${self ? 'Express interest' : 'Nominate a team member'} · ${esc(o.t)}</h2><button class="icon-btn" data-act="closeModal" aria-label="Close">${ic('x', 18)}</button></div>
      <div class="modal-b" style="padding:16px 20px;display:grid;gap:14px">
        <div class="muted">${esc(o.d)} <span class="sm">· ${o.m.join(' · ')}</span></div>
        ${self ? `<div class="opt-list">
          <label class="radio"><input type="radio" name="mode" checked><span><span class="t">Nominate myself</span><br><span class="s">The program owner and Daniel R. are notified</span></span></label>
          <label class="radio"><input type="radio" name="mode"><span><span class="t">Ask Daniel R. to nominate me</span><br><span class="s">Adds it to your next growth conversation</span></span></label>
        </div>` : `<div><div class="fl">Team member</div><select class="sel" style="width:100%"><option>Maya T. · Financial Services Rep</option><option>Jordan K. · Financial Services Rep</option></select></div>`}
        <div><div class="fl">Why ${self ? 'are you' : 'are they'} interested?</div>
          <textarea class="ta" id="intWhy">${self ? 'I enjoyed coaching Jordan through his first month and want to build my leadership skills toward a Branch Manager role.' : 'Maya has been coaching new hires and is ready for a stretch.'}</textarea></div>
        <label class="check"><input type="checkbox" checked> Attach recognition history (${recN} posts from Engage)</label>
      </div>
      <div class="modal-f"><span class="grow">${ic('lock', 14)} Visible to you, your manager and the program owner</span><button class="btn" data-act="closeModal">Cancel</button><button class="btn primary" data-act="submitInterest" data-id="${oid}">${ic('send', 16)} Submit</button></div>
    </div>
  </div>`;
}

/* =========================================================
   View: Career paths (slide 11)
   ========================================================= */
function viewPaths() {
  const fam = FAMILIES[S.family];
  const levels = fam.levels;
  const sel = levels.find(l => l.id === S.level) || levels[1];
  const isBranch = S.family === 'branch';
  const showMaya = isBranch && (S.viewer === 'maya');
  return `<div class="page">
    ${communityHero({
      name: 'Career Growth @ goeasy', desc: 'Today, growth depends on knowing who to ask. Published paths make the next step visible.',
      cover: 'green', avatarBg: 'linear-gradient(135deg,#3d8a24,#6cbd45)', icon: 'stairs', members: '2,380 members',
      tabs: growthTabs(), tabOn: 'paths', coverText: '<b>Career paths everyone can see</b>3 high-volume job families in the pilot',
    })}
    <div class="toolbar">
      <div class="seg" role="tablist" aria-label="Job family">${Object.entries(FAMILIES).map(([k, f]) => `<button class="${S.family === k ? 'on' : ''}" data-act="family" data-id="${k}">${f.name}</button>`).join('')}</div>
      <span class="illus">${ic('info', 14)} Illustrative · titles and criteria to be set with HR</span>
    </div>
    <div class="path-wrap">
      <section class="card card-pad">
        <div class="card-h"><h3>${esc(fam.name)} · ${esc(fam.brand)}</h3><span class="muted sm">Click a role</span></div>
        <div class="ladder">
          ${[...levels].reverse().map((l, ri) => { const idx = levels.length - ri; return `
            <button class="rung l${idx} ${l.id === sel.id ? 'on' : ''}" data-act="level" data-id="${l.id}" style="${idx === 1 ? '' : ''}">
              <span>${ic(idx === 3 ? 'crown' : idx === 2 ? 'stairs' : 'brief', 22)}</span>
              <span><span class="lvl">${l.lvl}</span><br><span class="nm">${l.nm}</span><br><span class="tm">${l.tm}</span></span>
              ${showMaya && l.id === 'fsr' ? `<span class="here">${av('maya', 26)} You are here</span>` : ''}
            </button>`; }).join('')}
        </div>
        <div style="margin-top:14px;display:grid;grid-template-columns:1fr 1fr;gap:16px">
          <div><div class="fl">${ic('bulb', 15)} Capabilities for ${esc(sel.nm)}</div><ul class="path-list">${sel.caps.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
          <div><div class="fl">${ic('route', 15)} Experiences that build readiness</div><ul class="path-list">${sel.exps.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
        </div>
      </section>
      <div style="display:grid;gap:16px;align-content:start">
        ${isBranch && sel.id === 'bm' ? readinessCard(showMaya) : genericReach(sel, levels)}
        <section class="lateral">
          <h3>${ic('swap', 16)} Lateral moves · field ↔ corporate</h3>
          <ul>
            <li>Shadow an NSSC / Support Centre team <button class="btn sm subtle" data-act="interest" data-id="shadow" style="height:22px">${S.interests.has('shadow') ? ic('check', 12) + ' Requested' : 'Request'}</button></li>
            <li>Complete a secondment</li>
            <li>Apply for internal job postings</li>
          </ul>
        </section>
      </div>
    </div>
  </div>`;
}

function readinessCard(personal) {
  const training = S.interests.has('training');
  const coachN = Math.max(1, mayaRecs().filter(r => /coach/i.test(r.text)).length);
  const reqs = [
    { t: 'Complete manager training courses', done: false, prog: true,
      s: training ? 'Enrolled · cohort starts Jan 12 (0 of 4 modules)' : `Not started · <button class="lk" data-act="interest" data-id="training">Request a seat</button>`, bar: training ? 8 : 0 },
    { t: 'Coach new colleagues', done: true, s: `Evidence from Engage: <button class="lk" data-act="nav" data-nav="storyline">${coachN} recognition${coachN === 1 ? '' : 's'} mention${coachN === 1 ? 's' : ''} coaching Jordan</button>` },
    { t: 'Have an IGP in place', done: true, s: 'Shared with Daniel R. · recognition history attached' },
    { t: 'Typically 3–5 years', done: false, prog: true, s: '2 yrs 9 mos so far · on track', bar: 55 },
  ];
  return `<section class="card card-pad">
    <div class="card-h"><h3>To reach Branch Manager</h3>${personal ? `<span class="st good">${ic('checkCircle', 14)} 2 of 4 met</span>` : ''}</div>
    ${reqs.map(r => `
      <div class="req ${personal ? (r.done ? 'done' : r.prog ? 'prog' : '') : ''}">
        <span class="ck">${personal && r.done ? ic('check', 12) : personal && r.prog ? ic('clock', 12) : ''}</span>
        <div style="min-width:0;flex:1"><div class="t">${r.t}</div>${personal ? `<div class="s">${r.s}</div>${r.bar !== undefined ? `<div class="prog-bar"><i style="width:${r.bar}%"></i></div>` : ''}` : ''}</div>
      </div>`).join('')}
    ${personal ? `<button class="btn primary sm" style="margin-top:12px" data-act="talkPath">${ic('chat', 14)} Add to my growth conversation</button>` : ''}
  </section>`;
}

function genericReach(sel, levels) {
  const i = levels.findIndex(l => l.id === sel.id);
  const prev = levels[i - 1];
  return `<section class="card card-pad">
    <h3>${prev ? `From ${esc(prev.nm)} to ${esc(sel.nm)}` : `Starting as ${esc(sel.nm)}`}</h3>
    <div class="req"><span class="ck"></span><div><div class="t">Typical time</div><div class="s">${esc(sel.tm)}</div></div></div>
    ${sel.exps.map(e => `<div class="req"><span class="ck"></span><div><div class="t">${esc(e)}</div><div class="s">Experience that builds readiness</div></div></div>`).join('')}
  </section>`;
}

/* =========================================================
   View: HR insights — Power BI-style report (slides 9 & 13)
   ========================================================= */
function hbars(rows, opts = {}) {
  const max = opts.max || 100;
  return `<div class="hb ${opts.compact ? 'compact' : ''}">${rows.map(r => `
    <div class="hb-row" data-tip="${esc(r.tip || '')}">
      <div class="hb-label">${esc(r.label)}</div>
      <div class="hb-track"><div class="hb-bar" style="width:${Math.max(0.5, r.value / max * 100)}%;background:${r.color}"></div>${r.target != null ? `<div class="hb-target" style="left:${r.target / max * 100}%"></div>` : ''}</div>
      <div class="hb-val">${r.fmt ?? r.value}</div>
    </div>`).join('')}</div>`;
}

function statusPill(ok, warnText = 'Below target', okText = 'On target') {
  return ok ? `<span class="st good">${ic('checkCircle', 13)} ${okText}</span>` : `<span class="st warn">${ic('alert', 13)} ${warnText}</span>`;
}

function decide(m) {
  const gap = m.corp - m.field;
  if (m.adoption >= 80 && m.reach >= 60 && m.quality >= 85 && m.value >= 8 && gap <= 10) return 'scale';
  if (m.adoption >= 60 && m.reach >= 40) return 'extend';
  return 'redesign';
}

function monthData() {
  const m = { ...MONTHS[S.month], cats: { ...MONTHS[S.month].cats } };
  if (S.month === 2 && mayaPost()) m.cats.collab += 1;
  m.total = Object.values(m.cats).reduce((a, b) => a + b, 0);
  return m;
}

function viewInsights() {
  const m = monthData();
  const gap = m.corp - m.field;
  const dec = decide(m);
  const live = S.month === 2 && mayaPost();
  const blue = '#257de0', orange = '#f47230';
  const kpi = (k, v, unit, tgt, tgtLabel, ok, sub) => `
    <section class="card kpi">
      <div class="k">${k}</div>
      <div class="v">${v}<small>${unit}</small></div>
      <div class="tg"><span>${sub} · target ${tgtLabel}</span>${statusPill(ok, 'Tracking')}</div>
      <div class="gauge"><i style="width:${Math.min(100, unit === ' pts' ? v / 12 * 100 : v)}%"></i><b style="left:${unit === ' pts' ? tgt / 12 * 100 : tgt}%"></b></div>
    </section>`;
  const locs = [
    { l: 'Field · Ontario West', v: m.field + 3, c: blue, f: 'Field' },
    { l: 'Field · Atlantic', v: m.field - 4, c: blue, f: 'Field' },
    { l: 'Corp · Support Centre', v: m.corp + 3, c: orange, f: 'Corporate' },
    { l: 'Corp · Finance', v: m.corp - 1, c: orange, f: 'Corporate' },
    { l: 'Corp · Risk & Data', v: m.corp - 3, c: orange, f: 'Corporate' },
  ];
  const catMax = Math.max(...Object.values(m.cats));
  const rows = [
    live ? { d: 'Today', who: 'Maya T.', by: 'Daniel R.', cat: 'collab', role: 'FSR · <2 yrs: No', loc: 'Brampton · Field', live: true } : null,
    { d: 'Nov 24', who: 'Grace O.', by: 'Chris B.', cat: 'process', role: 'Team Lead', loc: 'Support Centre · Corp' },
    { d: 'Nov 23', who: 'Maya T.', by: 'Jordan K.', cat: 'growth', role: 'FSR', loc: 'Brampton · Field' },
    { d: 'Nov 22', who: 'Omar H.', by: 'Grace O.', cat: 'customer', role: 'Specialist · <2 yrs', loc: 'Support Centre · Corp' },
    { d: 'Nov 20', who: 'Brampton team (6)', by: 'Alex M.', cat: 'resilience', role: 'Mixed', loc: 'Brampton · Field' },
    { d: 'Nov 13', who: 'Lena W.', by: 'Priya N.', cat: 'results', role: 'Analyst', loc: 'Finance · Corp' },
  ].filter(Boolean);
  const measures = [
    { n: 'Equitable reach', t: '≤ 10-pt gap', v: `${gap}-pt gap`, ok: gap <= 10, s: 'Field vs. Corporate' },
    { n: 'Growth visibility', t: '+5 pts', v: `+${m.vis} pts`, ok: m.vis >= 5, s: 'From baseline pulse' },
    { n: 'Development actions', t: '10 – 20', v: m.dev, ok: m.dev >= 10, s: 'Opportunities planned / created' },
    { n: 'Manager effort', t: '≤ 15 min', v: `${m.effort} min`, ok: m.effort <= 15, s: 'Per week' },
    { n: 'Sustainable', t: '≥ 80%', v: `${m.sustain}%`, ok: m.sustain >= 80, s: 'Of managers' },
  ];
  const why = {
    scale: 'All four leading indicators are met and field vs. corporate reach is within 10 points. Ready to scale beyond the pilot.',
    extend: gap > 10 ? `Momentum is positive: adoption ${m.adoption}% and quality ${m.quality}% are on target, but the field–corporate gap is ${gap} points and employee value is +${m.value} vs. +8. Extend and focus on field reach.` : 'Momentum is positive but some targets are not yet met. Extend the pilot and close the gaps.',
    redesign: 'Adoption is low or effort is too high. Redesign before scaling.',
  }[dec];
  return `<div class="report">
    <div class="report-h">
      <span class="pbi-ic">${ic('chart', 22)}</span>
      <div class="grow"><h1>Recognition Pilot · HR Monthly View</h1>
        <div class="sub"><span>${ic('data', 13)} Source: Viva Engage data export</span><span>Pilot: 2 field regions + 3 corporate teams · 142 employees</span>${live ? '<span class="live-pill"><i></i>Includes today\'s post</span>' : ''}</div></div>
      <div class="seg" role="tablist" aria-label="Pilot month">${[1, 2, 3].map(n => `<button class="${S.month === n ? 'on' : ''}" data-act="month" data-id="${n}">${MONTHS[n].label} · ${MONTHS[n].day}</button>`).join('')}</div>
    </div>
    <div class="kpis">
      ${kpi('Manager adoption', m.adoption, '%', 80, '≥ 80%', m.adoption >= 80, 'Actively participating')}
      ${kpi('Employee reach', m.reach, '%', 60, '≥ 60%', m.reach >= 60, 'Recognized at least once')}
      ${kpi('Quality', m.quality, '%', 85, '≥ 85%', m.quality >= 85, 'Posts meet the formula')}
      ${kpi('Employee value', `+${m.value}`, ' pts', 8, '+8 pts', m.value >= 8, 'Feel noticed & valued')}
    </div>
    <div class="rgrid a">
      <section class="card card-pad viz">
        <h3>Share of employees recognized this month</h3>
        <div class="vs">By population · ${m.label}</div>
        <div class="legend"><span><i style="background:${blue}"></i>Share recognized</span><span><i class="tgt"></i>Target</span></div>
        ${hbars([
          { label: 'Field employees', value: m.field, color: blue, fmt: m.field + '%', target: 60, tip: `Field employees\n${m.field}% recognized · target 60%` },
          { label: 'Corporate employees', value: m.corp, color: blue, fmt: m.corp + '%', target: 60, tip: `Corporate employees\n${m.corp}% recognized · target 60%` },
          { label: 'Under two years’ tenure', value: m.under2, color: blue, fmt: m.under2 + '%', target: 60, tip: `Under two years' tenure\n${m.under2}% recognized · target 60%` },
          { label: 'Managers posting monthly', value: m.mgr, color: blue, fmt: m.mgr + '%', target: 80, tip: `Managers posting monthly\n${m.mgr}% · target 80%` },
        ])}
        <div class="dec-why" style="margin-top:18px">${ic('info', 14)} Field ${m.field}% vs. corporate ${m.corp}%: a <b>${gap}-point gap</b> (target ≤ 10). Plus: top categories, recognition by region, role / level, and function below.</div>
      </section>
      <section class="card decision">
        <div class="card-h" style="margin:0"><h3>Day 60 decision</h3><span class="muted sm">${m.day}</span></div>
        ${[['scale', 'checkCircle', 'Scale', 'Targets met; reach is equitable.'], ['extend', 'alert', 'Extend', 'Momentum is positive; gaps remain.'], ['redesign', 'xCircle', 'Redesign', 'Low adoption, high effort or risk.']].map(([k, i, t, s]) => `
          <div class="dec-opt ${k} ${dec === k ? 'on' : ''}"><span class="dd">${ic(i, 16)}</span><div><div class="t">${t.toUpperCase()}${dec === k ? ' · recommended' : ''}</div><div class="s">${s}</div></div></div>`).join('')}
        <div class="dec-why">${why}</div>
      </section>
    </div>
    <div class="rgrid b">
      <section class="card card-pad viz">
        <h3>Recognitions by category</h3>
        <div class="vs">${m.total} recognitions · ${m.label}</div>
        ${hbars(CAT_KEYS.map(k => ({ label: CATS[k].label, value: m.cats[k], color: CATS[k].color, fmt: m.cats[k], tip: `${CATS[k].label}\n${m.cats[k]} recognitions (${Math.round(m.cats[k] / m.total * 100)}%)` })), { max: catMax, compact: true })}
      </section>
      <section class="card card-pad viz">
        <h3>Weekly recognitions</h3>
        <div class="vs">12-week pilot · weeks 9–12 projected (dashed)</div>
        <div class="linechart" id="lineChart">${lineChartSVG()}</div>
      </section>
      <section class="card card-pad viz">
        <h3>Reach by location</h3>
        <div class="vs">Share recognized · ${m.label}</div>
        <div class="legend"><span><i style="background:${blue}"></i>Field</span><span><i style="background:${orange}"></i>Corporate</span></div>
        ${hbars(locs.map(x => ({ label: x.l, value: x.v, color: x.c, fmt: x.v + '%', tip: `${x.l}\n${x.f} · ${x.v}% recognized` })), { compact: true })}
      </section>
    </div>
    <div class="rgrid a">
      <section class="card card-pad viz">
        <h3>Supporting measures</h3>
        <div class="vs">Leading indicators that decide whether the pilot is ready to scale</div>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Measure</th><th>Target</th><th class="num">${m.label}</th><th>Status</th></tr></thead>
          <tbody>${measures.map(x => `<tr><td><b>${x.n}</b><div class="muted sm">${x.s}</div></td><td>${x.t}</td><td class="num"><b>${x.v}</b></td><td>${statusPill(x.ok, x.n === 'Equitable reach' ? 'Gap remains' : 'Below target')}</td></tr>`).join('')}</tbody>
        </table></div>
      </section>
      <section class="card card-pad viz">
        <h3>Latest recognitions</h3>
        <div class="vs">Who was recognized, by whom, and for what</div>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Date</th><th>Recognized</th><th>By</th><th>Category</th><th>Location</th></tr></thead>
          <tbody>${rows.map(r => `<tr class="${r.live ? 'live' : ''}"><td>${r.d}</td><td><b>${esc(r.who)}</b></td><td>${esc(r.by)}</td><td><span class="cdot" style="background:${CATS[r.cat].color}"></span>${CATS[r.cat].label}</td><td>${esc(r.loc)}</td></tr>`).join('')}</tbody>
        </table></div>
      </section>
    </div>
  </div>`;
}

const LC = { W: 560, H: 220, l: 40, r: 14, t: 16, b: 30, yMax: 140 };
const lcX = i => LC.l + i * (LC.W - LC.l - LC.r) / (WEEKLY.length - 1);
const lcY = v => LC.t + (1 - v / LC.yMax) * (LC.H - LC.t - LC.b);
function lineChartSVG() {
  const step = (LC.W - LC.l - LC.r) / (WEEKLY.length - 1);
  const s0 = (S.month - 1) * 4, s1 = s0 + 3;
  const band = `<rect x="${lcX(s0) - step / 2}" y="${LC.t}" width="${step * 4}" height="${LC.H - LC.t - LC.b}" fill="#257de0" opacity=".07" rx="4"/>`;
  const ticks = [0, 35, 70, 105, 140].map(v => `<line x1="${LC.l}" x2="${LC.W - LC.r}" y1="${lcY(v)}" y2="${lcY(v)}" stroke="${v === 0 ? '#c2c2c2' : '#e7e7e7'}" stroke-width="1"/><text x="${LC.l - 8}" y="${lcY(v) + 4}" text-anchor="end" font-size="11" fill="#666">${v}</text>`).join('');
  const xl = WEEKLY.map((_, i) => (i % 2 === 0 || i === 11) ? `<text x="${lcX(i)}" y="${LC.H - 10}" text-anchor="middle" font-size="11" fill="#666">W${i + 1}</text>` : '').join('');
  const solid = WEEKLY.slice(0, 8).map((v, i) => `${i ? 'L' : 'M'}${lcX(i)} ${lcY(v)}`).join(' ');
  const dashed = WEEKLY.slice(7).map((v, i) => `${i ? 'L' : 'M'}${lcX(i + 7)} ${lcY(v)}`).join(' ');
  const monthLbl = [1, 2, 3].map(n => `<text x="${(lcX((n - 1) * 4) + lcX((n - 1) * 4 + 3)) / 2}" y="${LC.t + 12}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${n === S.month ? '#1757ac' : '#9c9c9c'}">Month ${n}</text>`).join('');
  return `<svg viewBox="0 0 ${LC.W} ${LC.H}" role="img" aria-label="Weekly recognitions over the 12-week pilot">
    ${band}${ticks}${xl}${monthLbl}
    <path d="${solid}" fill="none" stroke="#257de0" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="${dashed}" fill="none" stroke="#257de0" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"/>
    <circle cx="${lcX(7)}" cy="${lcY(WEEKLY[7])}" r="4.5" fill="#257de0" stroke="#fff" stroke-width="2"/>
    <text x="${lcX(7)}" y="${lcY(WEEKLY[7]) - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#191919">${WEEKLY[7]}</text>
    <line id="lcX" x1="0" x2="0" y1="${LC.t}" y2="${LC.H - LC.b}" stroke="#666" stroke-width="1" stroke-dasharray="3 3" visibility="hidden"/>
    <circle id="lcDot" r="5" fill="#257de0" stroke="#fff" stroke-width="2" visibility="hidden"/>
    <rect class="lc-hit" id="lcHit" x="${LC.l}" y="${LC.t}" width="${LC.W - LC.l - LC.r}" height="${LC.H - LC.t - LC.b}" fill="transparent"/>
  </svg>`;
}
function bindLineChart() {
  const hit = $('#lcHit'); if (!hit) return;
  const svg = hit.ownerSVGElement;
  hit.addEventListener('mousemove', e => {
    const r = svg.getBoundingClientRect();
    const x = (e.clientX - r.left) * LC.W / r.width;
    const i = Math.max(0, Math.min(WEEKLY.length - 1, Math.round((x - LC.l) / ((LC.W - LC.l - LC.r) / (WEEKLY.length - 1)))));
    const cx = lcX(i), cy = lcY(WEEKLY[i]);
    const lx = $('#lcX'), dot = $('#lcDot');
    lx.setAttribute('x1', cx); lx.setAttribute('x2', cx); lx.setAttribute('visibility', 'visible');
    dot.setAttribute('cx', cx); dot.setAttribute('cy', cy); dot.setAttribute('visibility', 'visible');
    const sx = r.left + cx * r.width / LC.W, sy = r.top + cy * r.height / LC.H;
    showTip(`Week ${i + 1} · Month ${Math.floor(i / 4) + 1}${i >= 8 ? ' (projected)' : ''}\n${WEEKLY[i]} recognitions`, sx, sy);
  });
  hit.addEventListener('mouseleave', () => { $('#lcX').setAttribute('visibility', 'hidden'); $('#lcDot').setAttribute('visibility', 'hidden'); hideTip(); });
}

/* =========================================================
   View: Maya, one year later (slide 14)
   ========================================================= */
function oneYearSeed() {
  return [
    {
      id: 'promo', type: 'announce', author: 'alex', time: '2 hours ago', community: 'easyfinancial Field · Ontario', cat: 'growth', extraTags: ['GrowWithGoeasy'],
      label: 'Announcement', labelIcon: 'megaphone', labelCls: 'blue',
      announce: `<div class="announce">
        <svg class="conf" viewBox="0 0 600 160" preserveAspectRatio="none" aria-hidden="true"><g fill="rgba(255,255,255,.5)"><circle cx="420" cy="30" r="3"/><circle cx="470" cy="80" r="2"/><circle cx="530" cy="40" r="3.5"/><circle cx="560" cy="120" r="2.5"/><circle cx="380" cy="120" r="2"/></g><g stroke="rgba(182,227,157,.8)" stroke-width="3" stroke-linecap="round"><path d="M500 20l8 6M440 130l6-8M575 75l-8 4"/></g><circle cx="560" cy="170" r="110" fill="rgba(255,255,255,.07)"/></svg>
        ${av('maya1', 72)}
        <div><div class="k">Please welcome our new</div><div class="h">Branch Manager, easyfinancial Mississauga</div><div class="s">Maya T. · effective December 1, 2027</div></div>
      </div>`,
      text: 'Please join me in congratulating Maya T. on her promotion to Branch Manager! A year ago, Daniel\'s shout-out in goeasy Recognition put Maya\'s coaching on everyone\'s radar. Since then she has completed manager training, mentored with Priya, shadowed the Support Centre, and spent three months as acting Assistant Branch Manager. Maya, you earned this.',
      likes: 186, liked: false, shares: 12, seen: 2140,
      comments: [
        { a: 'daniel', t: 'So proud of you Maya. From covering shifts to running your own branch!' },
        { a: 'priya', t: 'It has been a privilege to mentor you this year. Congratulations!' },
        { a: 'chris', t: 'This is exactly the story we hoped the pilot would create. Congratulations Maya!' },
      ],
    },
    {
      id: 'maya-jordan', type: 'praise', author: 'maya1', recipients: ['jordan'], cat: 'growth', time: 'Yesterday',
      text: 'Thank you Jordan for onboarding our two new reps this month: building their first-week plan and sitting in on every customer call with them. Both closed their first files on their own, and our branch kept service scores on target through a busy month. Keep growing. You\'re ready for the next step too!',
      likes: 38, liked: false, shares: 1, seen: 640,
      comments: [{ a: 'jordan', t: 'Learned from the best. Paying it forward!' }],
    },
  ];
}

function viewOneYear() {
  if (!S.oneYearPosts) S.oneYearPosts = oneYearSeed();
  const tl = [
    { w: 'Nov 2026', t: 'Recognized by Daniel R. for covering shifts and coaching Jordan', st: 'Get noticed', c: CATS.collab.color, i: 'medal' },
    { w: 'Dec 2026', t: 'Leader coffee chat with Chris B., SVP', st: 'Explore', c: '#0a5ca8', i: 'coffee' },
    { w: 'Jan 2027', t: 'Mentorship with Priya N. begins', st: 'Build', c: '#3d8a24', i: 'people' },
    { w: 'Mar 2027', t: 'Career fair + a day shadowing the Support Centre', st: 'Explore', c: '#0a5ca8', i: 'eye' },
    { w: 'May 2027', t: 'Manager training complete (4 of 4 modules)', st: 'Build', c: '#3d8a24', i: 'grad' },
    { w: 'Jul 2027', t: 'Acting Assistant Branch Manager, 3 months', st: 'Stretch', c: '#06386a', i: 'rocket' },
    { w: 'Nov 2027', t: 'Promoted to Branch Manager', st: 'Grow with goeasy', c: '#6cbd45', i: 'crown', big: true },
  ];
  return `<div class="page">
    <div class="timeskip">${ic('clock', 28)}<div><b>One year later · November 2027</b><span>Maya is now a Branch Manager, and she's the one recognizing others.</span></div></div>
    <div class="cols">
      <div class="feed">
        <section class="card composer-bar" style="margin:0">
          <div class="cb-row">${av('maya1', 40)}<button class="cb-input" data-act="compose">Share a win or praise someone on your team…</button></div>
        </section>
        ${S.oneYearPosts.map(postCard).join('')}
        <section class="card">
          <div class="memory" style="margin:16px">
            ${ic('refresh', 20)}
            <div><div class="k">On this day · one year ago</div>
              <p><b>Daniel R.</b> praised <b>Maya T.</b> · #Collaboration · 24 reactions · 5 comments</p>
              <p class="muted">"Thank you for covering two shifts in our busiest week and coaching Jordan through his first month…"</p></div>
          </div>
        </section>
      </div>
      <aside class="rail">
        <section class="card card-pad">
          <div class="card-h"><h3>Maya's year</h3>${av('maya1', 28)}</div>
          <div class="yr-stats">
            <div><b>11</b><span>recognitions received</span></div>
            <div><b>5</b><span>of 6 categories</span></div>
            <div><b>4</b><span>growth opportunities</span></div>
            <div><b>14</b><span>recognitions given</span></div>
          </div>
          <div class="tl">${tl.map(x => `
            <div class="tl-item ${x.big ? 'big' : ''}"><span class="tl-dot" style="background:${x.c}">${ic(x.i, 15)}</span>
              <div><div class="when">${x.w} <span class="stage" style="background:color-mix(in srgb, ${x.c} 14%, #fff);color:${x.c === '#6cbd45' ? '#3d8a24' : x.c}">${x.st}</span></div><div class="what">${x.t}</div></div></div>`).join('')}
          </div>
        </section>
        <section class="card card-pad">
          <div class="teams-note">${ic('sprout', 18)}<div><b>Recognize now. Grow over time.</b><br>Effort → Recognized → Opportunity → Growth. One recognition started a path that kept a high performer at goeasy.</div></div>
        </section>
      </aside>
    </div>
  </div>`;
}

/* =========================================================
   Story steps + presenter bar
   ========================================================= */
const STEPS = [
  { title: 'From Recognition to Growth', talk: 'A working concept of the goeasy recognition pilot in Viva Engage.', slide: 'Intro',
    apply() { showIntro(); } },
  { title: 'One recognition community', talk: 'Daniel, a Branch Manager, opens Viva Engage inside Teams. No new tool, no new login.', slide: 'Slide 8',
    apply() { S.viewer = 'daniel'; S.filter = null; closeModal(); go('recognition'); } },
  { title: 'Praise with the formula', talk: 'What they did + Why it mattered + Keep it going, tagged with one of six categories.', slide: 'Slide 7',
    apply() { S.viewer = 'daniel'; S.filter = null; go('recognition'); openComposer(); } },
  { title: 'Visible to all of goeasy', talk: 'Leaders react, comment and share. Reach extends across the company and the tag makes it countable.', slide: 'Slide 9',
    apply() { S.viewer = 'daniel'; S.filter = null; closeModal(); const created = ensurePosted(); go('recognition'); scrollToPost('daniel-maya'); animateReactions('daniel-maya'); if (created) toast({ title: 'Praise posted to goeasy Recognition', body: 'Tagged #Collaboration · counted in the HR monthly view', icon: 'checkCircle', cls: 'good' }); } },
  { title: 'Maya gets noticed', talk: 'Her recognition history builds on her profile and flows into her growth plan.', slide: 'Slide 8',
    apply() { closeModal(); ensurePosted(); if (!S.animated.has('daniel-maya')) fastForwardReactions(); S.viewer = 'maya'; go('profile', { profileOf: 'maya' }); teamsToast(); } },
  { title: 'Get opportunity', talk: 'Recognized strengths open doors. Opportunities are posted openly and anyone can self-nominate.', slide: 'Slide 10',
    apply() { closeModal(); ensurePosted(); S.viewer = 'maya'; go('growth'); } },
  { title: 'See the path', talk: 'Published career paths make the next step visible, with Maya\'s own progress.', slide: 'Slide 11',
    apply() { closeModal(); ensurePosted(); S.viewer = 'maya'; S.family = 'branch'; S.level = 'bm'; go('paths'); } },
  { title: 'HR sees the reach', talk: 'An Engage data export in Power BI tracks reach, quality and equity, and drives the Day 60 decision.', slide: 'Slides 9 & 13',
    apply() { closeModal(); ensurePosted(); if (!S.animated.has('daniel-maya')) fastForwardReactions(); S.viewer = 'sam'; S.month = 2; go('insights'); } },
  { title: 'Maya, one year later', talk: 'From recognized to Branch Manager, and now she recognizes others.', slide: 'Slide 14',
    apply() { closeModal(); S.viewer = 'maya'; go('oneyear'); } },
];

function fastForwardReactions() {
  const p = mayaPost(); if (!p) return;
  S.animated.add('daniel-maya');
  S.ff = true;
  S.typing = {};
  p.likes = 24; p.shares = 3; p.seen = 318; p.fresh = false;
  p.comments = ARRIVALS.map(c => ({ a: c.a, t: c.t }));
}

function goStep(n) {
  n = Math.max(0, Math.min(STEPS.length - 1, n));
  S.step = n;
  if (n !== 0) hideIntro();
  STEPS[n].apply();
  renderPresenter();
}

function renderPresenter() {
  const root = $('#presenterRoot');
  if (S.step === 0) { root.innerHTML = ''; return; }
  if (S.presenterHidden) {
    root.innerHTML = `<button class="pb-restore" data-act="showPresenter" aria-label="Show presenter controls">${ic('chevR', 18)}</button>`;
    return;
  }
  const st = STEPS[S.step];
  root.innerHTML = `<div class="presenter" role="region" aria-label="Presenter controls">
    <button class="pb-btn" data-act="prev" aria-label="Previous step">${ic('chevL', 20)}</button>
    <div class="pb-info">
      <div class="pb-top"><span>Step ${S.step} of ${STEPS.length - 1}</span><span class="slide">${st.slide}</span></div>
      <div class="pb-title">${st.title}</div>
      <div class="pb-talk">${st.talk}</div>
    </div>
    <div class="pb-dots">${STEPS.slice(1).map((s, i) => `<button class="${i + 1 === S.step ? 'on' : i + 1 < S.step ? 'done' : ''}" data-act="step" data-id="${i + 1}" aria-label="Step ${i + 1}: ${esc(s.title)}"></button>`).join('')}</div>
    ${S.step < STEPS.length - 1 ? `<button class="pb-next" data-act="next">Next ${ic('chevR', 16)}</button>` : `<button class="pb-next" data-act="restart">${ic('restart', 16)} Restart</button>`}
    <button class="pb-btn" data-act="hidePresenter" aria-label="Hide presenter controls (H)">${ic('hide', 18)}</button>
  </div>`;
}

function showIntro() {
  closeModal();
  const sample = { cat: 'collab', recipients: ['maya'] };
  $('#introRoot').innerHTML = `<div class="intro" id="intro">
    <div class="intro-grid">
      <div>
        <div class="eyebrow"><span class="goeasy-word" style="font-size:20px"><span class="go">go</span><span class="easy" style="color:#fff">easy</span></span> goforum 2026 · Q4 Organizational Challenge</div>
        <h1>From Recognition<br>to <em>Growth</em></h1>
        <p class="lead">A working concept of the goeasy recognition pilot, built on Viva Engage, the tool we already own. Follow Maya from a single shout-out to her next role.</p>
        <div class="journey"><span class="j">Get noticed</span><span class="arr">›</span><span class="j">Get opportunity</span><span class="arr">›</span><span class="j">See the path</span><span class="arr">›</span><span class="j">Grow with goeasy</span></div>
        <div class="cta"><button class="btn start" data-act="next">Start the demo ${ic('arrowR', 18)}</button><span class="keys">Use <kbd>←</kbd> <kbd>→</kbd> to move through the story</span></div>
        <div class="team">Presented by <b>Aninda Shafayet</b> · <b>Fei He Fang</b> · <b>Saad Qayume</b> · <b>Surya Surya</b></div>
      </div>
      <div class="intro-visual" aria-hidden="true">
        <div class="float-card a">
          <div class="post-h">${av('daniel', 34)}<div class="post-meta"><div class="strong">Daniel R. <span class="muted">· Branch Manager</span></div><div class="muted sm">Just now · goeasy Recognition</div></div></div>
          ${praiseBanner(sample, true)}
          <div class="post-body">Thank you for covering two shifts in our busiest week and coaching Jordan through his first month…</div>
          <div class="post-tags" style="padding-bottom:14px"><span class="tag">#Collaboration</span></div>
        </div>
        <div class="float-card b"><div class="muted sm strong">EMPLOYEE REACH</div><div style="font-size:34px;font-weight:700;letter-spacing:-.02em;color:#0a5ca8">62%</div><div class="sm muted">recognized at least once · target ≥ 60%</div></div>
        <div class="float-card c"><div style="display:flex;gap:10px;align-items:center">${av('maya', 40)}<div><div class="strong">Maya T.</div><div class="sm muted">FSR → Branch Manager</div></div></div><div class="prog-bar" style="max-width:none;margin-top:10px"><i style="width:100%;background:linear-gradient(90deg,#0a5ca8,#6cbd45)"></i></div></div>
      </div>
    </div>
    <div class="disclaimer">Concept demo for an internal proposal · fictional people and illustrative data · Viva Engage, Teams and Power BI are Microsoft products</div>
  </div>`;
  renderPresenter();
}
function hideIntro() {
  const el = $('#intro');
  if (!el) return;
  el.classList.add('out');
  setTimeout(() => { $('#introRoot').innerHTML = ''; }, 480);
}

/* =========================================================
   Toasts, tooltip, modal helpers
   ========================================================= */
function toast({ title, body = '', icon = 'info', cls = '', ms = 4200, html }) {
  const el = document.createElement('div');
  el.className = `toast ${cls}`;
  el.innerHTML = html || `<span class="ti">${ic(icon, 20)}</span><div style="min-width:0"><div class="tt">${esc(title)}</div>${body ? `<div class="tb">${esc(body)}</div>` : ''}</div><button class="icon-btn tx" aria-label="Dismiss">${ic('x', 14)}</button>`;
  $('#toasts').appendChild(el);
  const kill = () => { el.classList.add('out'); setTimeout(() => el.remove(), 260); };
  el.querySelector('.tx')?.addEventListener('click', kill);
  setTimeout(kill, ms);
}
function teamsToast() {
  toast({ cls: 'teams', ms: 7000, html: `
    <div class="tn">
      <div class="tn-head"><span class="app-l">${ic('engage', 13)} Viva Engage · goeasy Recognition</span><button class="icon-btn tx" aria-label="Dismiss">${ic('x', 14)}</button></div>
      <div class="tn-row">${av('daniel', 36)}
        <div class="tn-text">
          <div class="tt">Daniel R. praised you</div>
          <div class="tb">"Thank you for covering two shifts in our busiest week and coaching Jordan…"</div>
          <div class="tn-meta">${ic('like', 12)} 24 <span>·</span> ${ic('comment', 12)} 5 <span>·</span> <b>#Collaboration</b></div>
        </div>
      </div>
    </div>` });
}
function showTip(text, x, y) {
  const t = $('#tip');
  const [first, ...rest] = String(text).split('\n');
  t.innerHTML = `<b>${esc(first)}</b>${rest.length ? '\n' + esc(rest.join('\n')) : ''}`;
  t.hidden = false;
  const w = t.offsetWidth;
  t.style.left = Math.max(w / 2 + 8, Math.min(window.innerWidth - w / 2 - 8, x)) + 'px';
  t.style.top = y + 'px';
}
function hideTip() { $('#tip').hidden = true; }
function closeModal() { $('#modalRoot').innerHTML = ''; C = null; }

function openMeMenu() {
  const root = $('#menuRoot');
  if (root.innerHTML) { root.innerHTML = ''; return; }
  const cur = S.viewer;
  root.innerHTML = `<div class="me-menu" role="menu"><h4>View the demo as</h4>
    ${VIEWERS.map(id => `<button class="me-opt ${id === cur && S.route !== 'oneyear' ? 'on' : ''}" data-act="switchViewer" data-id="${id}" role="menuitem">${av(id, 36)}<span><span class="t">${esc(P[id].name)}</span><br><span class="s">${esc(P[id].role)}</span></span></button>`).join('')}
    <div style="border-top:1px solid var(--line-2);margin:6px 0"></div>
    <button class="me-opt" data-act="restart">${ic('restart', 18)}<span class="t">Restart demo</span></button>
  </div>`;
}

/* =========================================================
   Events
   ========================================================= */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t) {
    if (!e.target.closest('.me-menu')) $('#menuRoot').innerHTML = '';
    if (C && C.ddOpen && !e.target.closest('.to-box')) { C.ddOpen = false; renderComposerTo(); }
    return;
  }
  const act = t.dataset.act, id = t.dataset.id;
  if (act !== 'meMenu' && !t.closest('.me-menu')) $('#menuRoot').innerHTML = '';
  switch (act) {
    case 'noop': break;
    case 'next': goStep(S.step + 1); break;
    case 'prev': goStep(S.step - 1); break;
    case 'step': goStep(+id); break;
    case 'restart': location.reload(); break;
    case 'hidePresenter': S.presenterHidden = true; renderPresenter(); break;
    case 'showPresenter': S.presenterHidden = false; renderPresenter(); break;
    case 'meMenu': openMeMenu(); break;
    case 'switchViewer':
      $('#menuRoot').innerHTML = '';
      S.viewer = id;
      if (S.route === 'oneyear') S.route = 'recognition';
      if (id === 'sam') go('insights'); else if (S.route === 'insights') go('recognition'); else render();
      toast({ title: `Now viewing as ${P[id].name}`, body: P[id].role, icon: 'swap' });
      break;
    case 'app': {
      const a = t.dataset.app;
      if (a === 'engage') go('recognition');
      else if (a === 'insights') go('insights');
      else if (a === 'activity' && S.viewer === 'maya' && mayaPost()) { teamsToast(); }
      else toast({ title: 'Outside this demo', body: 'The pilot lives in Viva Engage and Power BI.', icon: 'info', ms: 2400 });
      break;
    }
    case 'nav': {
      const n = t.dataset.nav;
      if (n === 'recognition' || n === 'home') { S.filter = null; go(S.route === 'oneyear' && n === 'recognition' ? 'oneyear' : 'recognition'); }
      else if (n === 'growth') go('growth');
      else if (n === 'paths') go('paths');
      else if (n === 'insights') go('insights');
      else if (n === 'storyline') go('profile', { profileOf: S.viewer === 'sam' ? 'sam' : S.viewer });
      else toast({ title: 'Outside this demo', body: 'This demo focuses on the Recognition and Career Growth communities.', icon: 'info', ms: 2400 });
      break;
    }
    case 'profile': if (id && id !== 'team') go('profile', { profileOf: id === 'maya1' ? 'maya' : id }); break;
    case 'filter': S.filter = t.dataset.cat || null; if (S.route !== 'recognition') S.route = 'recognition'; render(); break;
    case 'compose': openComposer(); break;
    case 'composeFor': openComposer({ to: [id] }); break;
    case 'like': {
      const p = [...S.posts, ...(S.oneYearPosts || [])].find(x => x.id === id);
      if (p) { p.liked = !p.liked; p.likes += p.liked ? 1 : -1; rerenderPost(id); }
      break;
    }
    case 'focusComment': $(`#post-${id} input[data-comment]`)?.focus(); break;
    case 'sendComment': sendComment(id); break;
    case 'expand': S.expanded.add(id); rerenderPost(id); break;
    case 'share': {
      const p = [...S.posts, ...(S.oneYearPosts || [])].find(x => x.id === id);
      if (p) { p.shares++; rerenderPost(id); }
      toast({ title: 'Shared to easyfinancial Field · Ontario', body: 'Shares from leaders extend the reach.', icon: 'share', cls: 'good', ms: 2800 });
      break;
    }
    case 'closeModal': closeModal(); break;
    case 'scrim':
      if (e.target === t) closeModal();
      else if (C && C.ddOpen && !e.target.closest('.to-box')) { C.ddOpen = false; renderComposerTo(); }
      break;
    // composer
    case 'cmpAdd': if (C && !C.to.includes(id)) { C.to.push(id); C.q = ''; C.ddOpen = false; renderComposerTo(); updateComposer(); } break;
    case 'cmpRemove': if (C) { C.to = C.to.filter(x => x !== id); renderComposerTo(); updateComposer(); } break;
    case 'cmpCat': if (C) { C.cat = t.dataset.cat; renderComposerCats(); updateComposer(); } break;
    case 'cmpGeneric': if (C) { fillComposer({ to: viewerOf() === 'maya1' ? ['jordan'] : ['maya'], ...GENERIC, cat: null }); } break;
    case 'cmpExample': if (C) { fillComposer(viewerOf() === 'maya1' ? { to: ['jordan'], cat: 'growth', what: 'Thank you for running the Saturday onboarding session for our two new reps and staying late to review their first applications.', why: 'They felt confident with customers on day one.', keep: 'Keep growing. You\'re ready for more!' } : EXAMPLE, true); } break;
    case 'cmpPost': if (C && !t.disabled) publishPraise(); break;
    // growth
    case 'interest': openInterest(id); break;
    case 'submitInterest': {
      S.interests.add(id); closeModal(); render();
      toast({ title: S.viewer === 'maya' ? `Interest sent: ${OPP_BY_ID[id].t}` : `Nomination sent: ${OPP_BY_ID[id].t}`, body: 'Daniel R. and the program owner were notified · added to the growth plan', icon: 'checkCircle', cls: 'good' });
      break;
    }
    case 'rsvp': S.rsvp = !S.rsvp; render(); if (S.rsvp) toast({ title: 'You\'re going to the Internal Career Fair', body: 'Added to your Teams calendar · join link included', icon: 'calendar', cls: 'good' }); break;
    case 'family': S.family = id; S.level = FAMILIES[id].levels[1].id; render(); break;
    case 'level': S.level = id; render(); break;
    case 'talkPath': toast({ title: 'Added to your growth conversation', body: 'Daniel R. will see the Branch Manager path on Dec 3', icon: 'checkCircle', cls: 'good' }); break;
    case 'month': S.month = +id; render(); break;
  }
});

function fillComposer(data, typed) {
  Object.assign(C, { to: [...data.to], cat: data.cat, what: '', why: '', keep: '' });
  renderComposerTo(); renderComposerCats();
  const fields = ['what', 'why', 'keep'];
  fields.forEach(f => { $(`[data-f="${f}"]`).value = ''; });
  if (!typed) {
    fields.forEach(f => { C[f] = data[f] || ''; $(`[data-f="${f}"]`).value = C[f]; });
    updateComposer();
    return;
  }
  // type the example out so the audience sees the formula being built
  let fi = 0, ci = 0;
  const tick = () => {
    if (!C) return;
    if (fi >= fields.length) { updateComposer(); return; }
    const f = fields[fi], full = data[f];
    ci = Math.min(full.length, ci + 3);
    C[f] = full.slice(0, ci);
    const el = $(`[data-f="${f}"]`); if (el) el.value = C[f];
    updateComposer();
    if (ci >= full.length) { fi++; ci = 0; setTimeout(tick, 160); } else setTimeout(tick, 14);
  };
  tick();
}

function sendComment(id) {
  const input = $(`#post-${id} input[data-comment]`);
  const v = input?.value.trim();
  if (!v) return;
  const p = [...S.posts, ...(S.oneYearPosts || [])].find(x => x.id === id);
  if (!p) return;
  p.comments.push({ a: viewerOf(), t: v });
  S.expanded.add(id);
  input.value = '';
  rerenderPost(id);
}

document.addEventListener('input', e => {
  if (!C) return;
  const f = e.target.dataset.f;
  if (f) { C[f] = e.target.value; updateComposer(); }
  if (e.target.id === 'cmpSearch') { C.q = e.target.value; C.ddOpen = true; const pos = e.target.selectionStart; renderComposerTo(); const s = $('#cmpSearch'); s.focus(); s.setSelectionRange(pos, pos); }
});
document.addEventListener('focusin', e => {
  if (C && e.target.id === 'cmpSearch' && !C.ddOpen) { C.ddOpen = true; renderComposerTo(); const s = $('#cmpSearch'); s.focus(); }
});
document.addEventListener('keydown', e => {
  const typing = e.target.closest('input, textarea, select, [contenteditable]');
  if (e.key === 'Enter' && e.target.dataset.comment) { e.preventDefault(); sendComment(e.target.dataset.comment); return; }
  if (e.key === 'Escape') { if ($('#modalRoot').innerHTML) closeModal(); $('#menuRoot').innerHTML = ''; return; }
  if (typing) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); goStep(S.step + 1); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goStep(S.step - 1); }
  else if (e.key.toLowerCase() === 'h') { S.presenterHidden = !S.presenterHidden; renderPresenter(); }
});

/* chart tooltips for bars */
document.addEventListener('mouseover', e => {
  const r = e.target.closest('[data-tip]');
  if (!r || !r.dataset.tip) return;
  const bar = r.querySelector('.hb-bar') || r;
  const b = bar.getBoundingClientRect();
  showTip(r.dataset.tip, b.right, b.top);
});
document.addEventListener('mouseout', e => {
  const r = e.target.closest('[data-tip]');
  if (r && !r.contains(e.relatedTarget)) hideTip();
});

/* ---------- Boot ---------- */
render();
{
  const m = location.hash.match(/step=(\d+)/);
  goStep(m ? +m[1] : 0);
  if (m && +m[1] >= 3) fastForwardReactions();
  if (m) render();
}
