/* =========================================================
   goeasy × Viva Engage — "From Recognition to Growth" demo
   Plain JS, no build step. Everything is illustrative data.
   Scope: only things Viva Engage (plus the Hub and Power BI)
   can do today — community, praise posts, topics, comments,
   shares, pinned links, Teams notifications, data export.
   ========================================================= */
'use strict';

const $ = (s, r = document) => r.querySelector(s);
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
  star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z',
  heart: 'M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z',
  people: 'M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM15.5 11a3 3 0 1 0 0-6M2.5 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M15.5 14c3.3 0 6 2.2 6 5.5',
  shield: 'M12 3l7.5 3v5.5c0 4.8-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.7-7.5-9.5V6zM9 12l2 2 4-4',
  sprout: 'M12 21v-8M12 13c0-4.4 3-7.5 8-7.5 0 4.4-3 7.5-8 7.5zM12 15c0-3.3-2.7-5.5-7-5.5 0 3.3 2.7 5.5 7 5.5z',
  like: 'M7.5 10.5V20H4.5v-9.5zM7.5 10.5 11.3 3.6c1.4 0 2.4 1.1 2.1 2.5L12.8 9.5h6.1a2 2 0 0 1 2 2.3l-1.2 6.5a2 2 0 0 1-2 1.7H7.5',
  comment: 'M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9.5L5 20v-4h-.5',
  share: 'M14 4.5 20.5 11 14 17.5M20.5 11H10a6 6 0 0 0-6 6v2.5',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  checkCircle: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.3l2.7 2.7L16 9.7',
  x: 'M6 6l12 12M18 6 6 18',
  chevL: 'M15 5l-7 7 7 7',
  chevR: 'M9 5l7 7-7 7',
  sparkle: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
  pin: 'M15 3.5 20.5 9l-3.2 1.3-3.7 3.7.4 4.2-1.6 1.6-3.5-3.5L4.5 20.5M8.9 16.3l-3.5-3.5L7 11.2l4.2.4 3.7-3.7z',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5c0 3 1.5 4.5 3.8 4.8M16 6h3.5c0 3-1.5 4.5-3.8 4.8M12 13v4M8.5 20.5h7M9.5 17h5v3.5h-5z',
  brief: 'M4 8.5A1.5 1.5 0 0 1 5.5 7h13A1.5 1.5 0 0 1 20 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5zM9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M4 12.5h16',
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
  grad: 'M2.5 9 12 4.5 21.5 9 12 13.5zM6.5 11v5c1.5 1.5 3.5 2.5 5.5 2.5s4-1 5.5-2.5v-5M21.5 9v5',
  stairs: 'M3 20h5v-5h5v-5h5V5h3',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z',
  trend: 'M3.5 17 9 11.5l4 4 7.5-7.5M15 8h5.5v5.5',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  rocket: 'M5 15c-1.5 1.5-1.5 4-1.5 4.5.5 0 3 0 4.5-1.5M9.5 17.5 6.5 14.5C8 9 12 4.5 19.5 4.5 19.5 12 15 16 9.5 17.5zM14.5 9.5h.01M7 12.5H4l3-3h3.5M11.5 17v3l3-3v-3.5',
  medal: 'M12 21a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM8.5 10.5 5.5 3h4l2.5 5.5M15.5 10.5 18.5 3h-4l-2 4.5M12 13.5l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z',
  data: 'M12 9c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  hash: 'M5 9h15M4 15h15M10 3.5 8 20.5M16 3.5l-2 17',
  plus: 'M12 5v14M5 12h14',
  play: 'M7 4.5v15l12-7.5z',
  swap: 'M7 4 3.5 7.5 7 11M3.5 7.5H17M17 13l3.5 3.5L17 20M20.5 16.5H7',
  hide: 'M5 12h14',
  restart: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5',
};
function ic(n, s = 20) {
  return `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[n] || ''}"/></svg>`;
}

/* ---------- People (fictional) ---------- */
const P = {
  daniel: { name: 'Daniel R.', initials: 'DR', role: 'Branch Manager', unit: 'easyfinancial · Brampton, ON', color: '#0f6c74' },
  maya:   { name: 'Maya T.', initials: 'MT', role: 'Financial Services Representative', unit: 'easyfinancial · Brampton, ON', color: '#a4373a' },
  jordan: { name: 'Jordan K.', initials: 'JK', role: 'Financial Services Representative', unit: 'easyfinancial · Brampton, ON', color: '#4f6bed' },
  alex:   { name: 'Alex M.', initials: 'AM', role: 'Regional Manager, Ontario West', unit: 'easyfinancial', color: '#005b70' },
  chris:  { name: 'Chris B.', initials: 'CB', role: 'DVP, easyfinancial Ontario', unit: 'easyfinancial', color: '#5c2e91' },
  priya:  { name: 'Priya N.', initials: 'PN', role: 'Branch Manager, Mississauga', unit: 'easyfinancial · Mississauga, ON', color: '#8764b8' },
  sam:    { name: 'Sam L.', initials: 'SL', role: 'HR Business Partner', unit: 'People & Culture', color: '#c239b3' },
  grace:  { name: 'Grace O.', initials: 'GO', role: 'Team Lead, Customer Support Centre', unit: 'goeasy · Support Centre', color: '#ca5010' },
  omar:   { name: 'Omar H.', initials: 'OH', role: 'Customer Support Specialist', unit: 'goeasy · Support Centre', color: '#498205' },
  lena:   { name: 'Lena W.', initials: 'LW', role: 'Data Analyst, Finance', unit: 'goeasy · Mississauga', color: '#038387' },
};
const VIEWERS = ['daniel', 'maya', 'sam'];

/* ---------- Six competencies, used as Engage topics (deck slide 7) ---------- */
const CATS = {
  collab:          { label: 'Collaboration & teamwork',     tag: 'Collaboration',    icon: 'people' },
  initiative:      { label: 'Initiating action',            tag: 'InitiatingAction', icon: 'rocket' },
  accountability:  { label: 'Accountability',               tag: 'Accountability',   icon: 'shield' },
  professionalism: { label: 'Professionalism',              tag: 'Professionalism',  icon: 'brief' },
  learning:        { label: 'Learning agility',             tag: 'LearningAgility',  icon: 'bulb' },
  coaching:        { label: 'Coaching & developing others', tag: 'Coaching',         icon: 'sprout' },
};
const CAT_KEYS = Object.keys(CATS);

/* ---------- Praise badges (the author picks one when posting praise) ---------- */
const BADGES = {
  star:   { label: 'Star',      icon: 'star',   color: '#0a5ca8' },
  people: { label: 'Teamwork',  icon: 'people', color: '#3d8a24' },
  trophy: { label: 'Trophy',    icon: 'trophy', color: '#ca5010' },
  heart:  { label: 'Heart',     icon: 'heart',  color: '#c4314b' },
  rocket: { label: 'Rocket',    icon: 'rocket', color: '#5c2e91' },
  bulb:   { label: 'Idea',      icon: 'bulb',   color: '#038387' },
};
const BADGE_KEYS = Object.keys(BADGES);

/* ---------- Seed feed ---------- */
function seedPosts() {
  return [
    {
      id: 'chris-grace', type: 'praise', author: 'chris', recipients: ['grace'], badge: 'rocket', cat: 'initiative', time: 'Yesterday',
      text: 'Thank you for redesigning the callback queue in the Support Centre on your own initiative. Wait times dropped from 9 to 4 minutes in three weeks, so customers get answers faster and the team has room to breathe. Keep bringing ideas like this forward!',
      likes: 41, liked: false, shares: 4, seen: 1204,
      comments: [
        { a: 'grace', t: 'Thank you Chris! This was a whole-team effort, especially Omar and the evening shift.' },
        { a: 'lena', t: 'The before/after numbers on this are fantastic.' },
      ],
    },
    {
      id: 'jordan-maya', type: 'praise', author: 'jordan', recipients: ['maya'], badge: 'heart', cat: 'coaching', time: '4 days ago',
      text: 'Thanks Maya for walking me through my first loan applications step by step and checking in after every shift. I closed my first file on my own this week because of you. Can\'t wait to pay it forward!',
      likes: 12, liked: false, shares: 0, seen: 233,
      comments: [{ a: 'daniel', t: 'Love seeing this. Maya has been a natural coach.' }],
    },
    {
      id: 'grace-omar', type: 'praise', author: 'grace', recipients: ['omar'], badge: 'heart', cat: 'professionalism', time: '5 days ago',
      text: 'Omar stayed on the line with a customer who had just lost their job and calmly walked them through every option to adjust their payment schedule. The customer called back the next day just to say thank you. Keep leading with that care.',
      likes: 18, liked: false, shares: 1, seen: 410,
      comments: [],
    },
    {
      id: 'alex-branch', type: 'praise', author: 'alex', recipients: ['daniel', 'maya', 'jordan'], badge: 'trophy', cat: 'accountability', time: '1 week ago',
      text: 'Thank you Brampton for owning system migration week. Two days of slow screens and not one customer left without help. Service levels stayed on target because you followed through on every file. Proud of this branch. Keep it up!',
      likes: 27, liked: false, shares: 2, seen: 518,
      comments: [{ a: 'priya', t: 'This is what ownership looks like. Thank you Brampton!' }],
    },
    {
      id: 'sam-lena', type: 'praise', author: 'sam', recipients: ['lena'], badge: 'bulb', cat: 'learning', time: '2 weeks ago',
      text: 'Lena taught herself Power BI in three weeks so she could rebuild our monthly people report. Leaders now get the numbers a week earlier and HR spends far less time on spreadsheets. Thank you, and keep learning out loud!',
      likes: 33, liked: false, shares: 3, seen: 890,
      comments: [],
    },
  ];
}

/* The praise Daniel writes for Maya (deck slides 7 & 18) */
const EXAMPLE = {
  to: ['maya'], badge: 'star', cat: 'collab',
  msg: 'Thank you for covering two shifts in our busiest week and coaching Jordan through his first month. Customers were served and Jordan got a great start. Keep up the great work!',
};

/* Leaders react after Daniel posts (24 reactions, 5 comments on slide 18; RM + DVP on slide 16) */
const ARRIVALS = [
  { at: 1400, a: 'jordan', t: 'Couldn\'t have done it without you Maya!' },
  { at: 2700, a: 'alex', t: 'Sharing this with all of Ontario West. A great example of the recognition formula in action.', share: true },
  { at: 4000, a: 'priya', t: 'Love this. Recognition like this shouldn\'t stay inside one branch.' },
  { at: 5200, a: 'chris', t: 'Maya, thank you for stepping up for your branch and for Jordan. This is exactly what we want to see across Ontario.' },
  { at: 6400, a: 'daniel', t: 'Maya, the job shadowing and onboarding buddy options on the Career Development page (pinned above) would be a great next step. Let\'s talk about it at your next IGP meeting.' },
];

/* ---------- Career Development page on the Hub (deck slides 9 & 10) ---------- */
const MENU = [
  { k: 'Explore · Hours', cls: 'explore', icon: 'compass', items: ['Job shadowing', '1:1 career coaching', 'Monthly IGP meeting'] },
  { k: 'Build · Weeks', cls: 'build', icon: 'grad', items: ['Coursera', 'Ignite membership', 'Tuition assistance'] },
  { k: 'Stretch · Months', cls: 'stretch', icon: 'trend', items: ['BM / RM assignments', 'goforum', 'Onboarding buddy'] },
];
const LADDER = ['Financial Services Rep', 'Branch Manager', 'Regional Manager', 'DVP'];

/* ---------- HR monthly view data (deck slides 14 & 18) ---------- */
const MONTHS = {
  1: { label: 'Month 1', day: 'Day 30', adoption: 64, reach: 40, field: 36, corp: 55, under2: 33, mgr: 41, pulse: null, meaningful: 78, opps: 4, effort: 14,
       cats: { collab: 38, initiative: 21, accountability: 26, professionalism: 30, learning: 14, coaching: 19 } },
  2: { label: 'Month 2', day: 'Day 60', adoption: 72, reach: 63, field: 60, corp: 75, under2: 50, mgr: 55, pulse: null, meaningful: 84, opps: 11, effort: 13,
       cats: { collab: 61, initiative: 34, accountability: 40, professionalism: 45, learning: 22, coaching: 37 } },
  3: { label: 'Month 3', day: 'Day 90', adoption: 84, reach: 70, field: 68, corp: 77, under2: 61, mgr: 70, pulse: 9, meaningful: 88, opps: 17, effort: 12,
       cats: { collab: 70, initiative: 41, accountability: 44, professionalism: 50, learning: 29, coaching: 46 } },
};

/* ---------- State ---------- */
const S = {
  step: 0,
  viewer: 'daniel',
  route: 'recognition',
  hubTab: 'menu',
  month: 2,
  posts: seedPosts(),
  expanded: new Set(),
  animated: new Set(),
  typing: {},
  presenterHidden: false,
  ff: false,
};

/* ---------- Helpers ---------- */
function av(id, size = 32, opts = {}) {
  const p = P[id];
  return `<span class="av" style="--s:${size}px;background:${p.color}" aria-hidden="true">${p.initials}${opts.presence ? '<i class="presence"></i>' : ''}</span>`;
}
const nm = id => `<span class="strong">${esc(P[id].name)}</span>`;
const mayaPost = () => S.posts.find(p => p.id === 'daniel-maya');
const findPost = id => S.posts.find(x => x.id === id);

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
  const p = P[S.viewer];
  $('#meBtn').innerHTML = `<span class="me-name"><b>${esc(p.name)}</b>${esc(p.role)}</span>${av(S.viewer, 32, { presence: true })}`;
}

function renderNav() {
  const r = S.route;
  const item = (key, icon, label, on) =>
    `<button class="en-item ${on ? 'on' : ''}" data-act="nav" data-nav="${key}">${icon}<span>${label}</span></button>`;
  const comm = (key, label, bg, icon, on) =>
    item(key, `<span class="comm-ic" style="background:${bg}">${ic(icon, 15)}</span>`, label, on);
  $('#engageNav').innerHTML = `
    <div class="en-head"><span class="en-logo">${ic('engage', 18)}</span><div><b>Viva Engage</b><span>goeasy network</span></div></div>
    ${item('home', ic('home', 18), 'Home', false)}
    ${item('storyline', ic('book', 18), 'Storyline', false)}
    ${item('leadership', ic('crown', 18), 'Leadership corner', false)}
    ${item('answers', ic('question', 18), 'Answers', false)}
    <div class="en-sec"><span>Communities</span></div>
    ${comm('recognition', 'goeasy Recognition', 'linear-gradient(135deg,#0a5ca8,#6cbd45)', 'star', r === 'recognition')}
    ${comm('field', 'easyfinancial Field · Ontario', '#005b70', 'mapPin', false)}
    ${comm('allco', 'All Company', '#5c2e91', 'megaphone', false)}
    <div class="en-foot"><b>${ic('lock', 14)} Already licensed</b>Viva Engage is part of goeasy's Microsoft 365. One tap to add to Teams.</div>`;
}

function render() {
  renderAppbar();
  renderMe();
  renderNav();
  $('#content').classList.toggle('no-nav', S.route === 'insights' || S.route === 'hub');
  const views = { recognition: viewRecognition, hub: viewHub, insights: viewInsights };
  $('#main').innerHTML = (views[S.route] || viewRecognition)();
  renderPresenter();
}

function go(route) {
  S.route = route;
  render();
  $('#main').scrollTop = 0;
}

/* =========================================================
   View: goeasy Recognition community (deck slides 8 & 18)
   ========================================================= */
function coverDeco() {
  return `<svg class="deco" viewBox="0 0 800 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <circle cx="680" cy="150" r="140" fill="rgba(255,255,255,.08)"/>
    <circle cx="700" cy="150" r="96" fill="rgba(255,255,255,.08)"/>
    <circle cx="90" cy="-30" r="110" fill="rgba(255,255,255,.06)"/>
    <path d="M0 120 C 200 60, 380 160, 800 70" stroke="rgba(255,255,255,.18)" stroke-width="2" fill="none"/>
    <path d="M0 100 C 220 40, 420 150, 800 40" stroke="rgba(255,255,255,.1)" stroke-width="1.5" fill="none"/>
    <g fill="rgba(255,255,255,.55)"><circle cx="520" cy="34" r="2.5"/><circle cx="560" cy="58" r="1.8"/><circle cx="610" cy="26" r="2.2"/><circle cx="455" cy="52" r="1.5"/></g>
  </svg>`;
}

function viewRecognition() {
  const viewer = S.viewer;
  return `<div class="page"><div class="cols">
    <div>
      <section class="card comm-hero">
        <div class="comm-cover">${coverDeco()}<div class="cover-text"><b>Recognize now. Grow over time.</b>Get noticed · Get opportunity · See the path · Grow with goeasy</div></div>
        <div class="comm-id">
          <div class="comm-avatar" style="background:linear-gradient(135deg,#0a5ca8,#6cbd45)">${ic('star', 34)}</div>
          <div class="comm-title"><h1>goeasy Recognition</h1><p>One place to give, see, and track recognition across easyfinancial, easyhome, LendCare and corporate.</p></div>
          <div class="comm-actions">
            <div class="member-stack">${['priya', 'daniel', 'grace', 'omar', 'jordan'].map(id => av(id, 28)).join('')}</div>
            <span class="muted sm" style="align-self:center">2,380 members</span>
            <button class="btn sm done">${ic('check', 14)} Joined</button>
          </div>
        </div>
        <div class="comm-tabs">${['Conversations', 'About', 'Files', 'Events'].map((t, i) => `<button class="comm-tab ${i === 0 ? 'on' : ''}" data-act="noop">${t}</button>`).join('')}</div>
      </section>

      <div class="pin-h">${ic('pin', 14)} Pinned</div>
      <div class="pins">
        <section class="card pinned">
          <div class="kick">${ic('pin', 13)} Pinned by Sam L. · People &amp; Culture</div>
          <h3>How we recognize here</h3>
          <div class="formula"><span class="f">What they did</span><span class="plus">+</span><span class="f">Why it mattered</span><span class="plus">+</span><span class="f">Keep it going</span></div>
          <div class="muted sm" style="margin-top:8px">Add one competency as a topic so every recognition can be counted:</div>
          <div class="topic-list">${CAT_KEYS.map(k => `<span class="topic">#${CATS[k].tag}</span>`).join('')}</div>
        </section>
        <button class="card pin-link ${S.step === 4 ? 'pulse' : ''}" data-act="openHub" data-id="menu">
          <span class="pl-ic">${ic('book', 22)}</span>
          <span class="pl-body">
            <span class="kick">${ic('link', 13)} Pinned link · goeasy Hub</span>
            <span class="t">Career Development page</span>
            <span class="s">Our growth menu and career paths, one tap away</span>
          </span>
          <span class="pl-go">${ic('external', 16)}</span>
        </button>
      </div>

      <section class="card composer-bar">
        <div class="cb-row">${av(viewer, 40)}<button class="cb-input" data-act="compose">Share a win, say thank you, or praise a colleague…</button></div>
        <div class="cb-types">
          <button class="cb-type" data-act="compose">${ic('chat', 16)} Discussion</button>
          <button class="cb-type" data-act="compose">${ic('question', 16)} Question</button>
          <button class="cb-type praise ${S.step === 1 ? 'pulse' : ''}" data-act="compose">${ic('medal', 16)} Praise</button>
          <button class="cb-type" data-act="compose">${ic('poll', 16)} Poll</button>
          <button class="cb-type" data-act="compose">${ic('article', 16)} Article</button>
        </div>
      </section>
      <div class="feed" id="feed">${S.posts.map(postCard).join('')}</div>
    </div>
    <aside class="rail">
      <section class="card card-pad">
        <h3>About this community</h3>
        <div class="muted sm">Open to everyone at goeasy. Managers recognize their teams here, and leaders comment and share to extend the reach.</div>
        <div class="about-rows">
          <div>${ic('people', 16)} 2,380 members</div>
          <div>${ic('shield', 16)} Admins: Sam L., People &amp; Culture</div>
          <div>${ic('globe', 16)} Public to all of goeasy</div>
        </div>
      </section>
      <section class="card card-pad">
        <div class="card-h"><h3>Topics</h3><span class="muted sm">Our six competencies</span></div>
        <div class="cat-list">${CAT_KEYS.map(k => { const c = CATS[k]; return `
          <button class="cat-row" data-act="topic" data-cat="${k}">
            <span class="cat-dot">${ic(c.icon, 15)}</span>
            <span><span class="t">${c.label}</span><br><span class="d">#${c.tag}</span></span>
          </button>`; }).join('')}</div>
      </section>
      <section class="card card-pad">
        <div class="teams-note">${ic('teams', 18)}<div><b>Right inside Teams</b><br>Same community from the desk or on mobile. No new app, no new login.</div></div>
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
  const b = BADGES[p.badge || 'star'];
  const rec = p.recipients || [];
  return `<div class="praise" style="--c:${b.color};--ink-on:#fff">
    ${sparkSVG(b.color)}
    <div class="praise-badge">${ic(b.icon, small ? 22 : 28)}</div>
    <div style="min-width:0">
      <div class="praise-kicker">Praise</div>
      <div class="praise-to">${rec.length ? rec.map(id => `${av(id, small ? 22 : 26)} ${nm(id)}`).join('<span class="muted">,</span> ') : '<span class="muted" style="font-weight:600">Choose who to praise</span>'}</div>
    </div>
  </div>`;
}

function postCard(p) {
  const a = P[p.author];
  const isMine = p.author === S.viewer;
  const show = S.expanded.has(p.id) ? p.comments : p.comments.slice(-2);
  const hidden = p.comments.length - show.length;
  const typing = S.typing[p.id];
  return `<article class="post ${p.fresh ? 'fresh' : ''}" id="post-${p.id}">
    <header class="post-h">
      ${av(p.author, 40)}
      <div class="post-meta">
        <div>${nm(p.author)} <span class="muted">· ${esc(a.role)}</span></div>
        <div class="muted sm">${esc(p.time)} · ${ic('globe', 12)} goeasy Recognition</div>
      </div>
      <button class="icon-btn" data-act="noop" aria-label="More options">${ic('more', 18)}</button>
    </header>
    ${praiseBanner(p)}
    <div class="post-body">${esc(p.text)}</div>
    ${p.cat ? `<div class="post-tags"><span class="tag">#${CATS[p.cat].tag}</span></div>` : ''}
    <div class="post-stats">
      <span class="reacts"><span class="r like">${ic('like', 11)}</span><span class="r heart">${ic('heart', 11)}</span>${p.likes > 10 ? `<span class="r clap">${ic('sparkle', 11)}</span>` : ''}</span>
      <span class="likes-n">${p.likes}</span>
      <span class="sp"><span>${p.comments.length} comment${p.comments.length === 1 ? '' : 's'}</span>${p.shares ? `<span>${p.shares} share${p.shares === 1 ? '' : 's'}</span>` : ''}<span>${ic('eye', 14)} ${p.seen.toLocaleString()}</span></span>
    </div>
    <div class="post-actions">
      <button class="pa ${p.liked ? 'on' : ''}" data-act="like" data-id="${p.id}">${ic('like', 18)} ${p.liked ? 'Liked' : 'Like'}</button>
      <button class="pa" data-act="focusComment" data-id="${p.id}">${ic('comment', 18)} Comment</button>
      <button class="pa" data-act="share" data-id="${p.id}">${ic('share', 18)} Share</button>
    </div>
    <div class="comments">
      ${hidden > 0 ? `<button class="more-comments" data-act="expand" data-id="${p.id}">View ${hidden} earlier comment${hidden === 1 ? '' : 's'}</button>` : ''}
      ${show.map(c => `<div class="cmt">${av(c.a, 30)}<div class="cmt-bubble"><div class="who">${nm(c.a)} <span class="muted">· ${esc(P[c.a].role)}</span></div><p>${esc(c.t)}</p></div></div>`).join('')}
      ${typing ? `<div class="typing">${av(typing, 20)} ${esc(P[typing].name)} is typing <span class="dots"><i></i><i></i><i></i></span></div>` : ''}
      <div class="cmt-new">${av(S.viewer, 30)}<label class="field"><span class="sr">Write a comment</span><input type="text" placeholder="${isMine ? 'Add to your post…' : 'Write a comment…'}" data-comment="${p.id}"><button class="icon-btn" data-act="sendComment" data-id="${p.id}" aria-label="Send">${ic('send', 16)}</button></label></div>
    </div>
  </article>`;
}

function rerenderPost(id) {
  const el = $(`#post-${id}`);
  const p = findPost(id);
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
   Composer — a standard Engage praise post
   (recipient, badge, message, topic)
   ========================================================= */
let C = null;
let typeTimer = null;
function openComposer() {
  C = { to: [], badge: 'star', cat: null, msg: '', ddOpen: false, q: '' };
  const author = S.viewer;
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
          <div><div class="fl">Who do you want to praise?</div><div id="cmpTo"></div></div>
          <div><div class="fl">Choose a badge</div><div class="bdg-row" id="cmpBadges"></div></div>
          <div><div class="fl">Message</div>
            <textarea class="ta msg" id="fMsg" data-f="msg" placeholder="What would you like to say?"></textarea></div>
          <div><div class="fl">${ic('hash', 15)} Topics</div><div id="cmpTopics"></div></div>
        </div>
        <div class="cmp-side">
          <div class="preview-label">Preview</div>
          <div class="preview" id="cmpPreview"></div>
          <div class="audience">${ic('globe', 14)} Posting to goeasy Recognition · visible to all members</div>
        </div>
      </div></div>
      <div class="modal-f">
        ${author === 'daniel' ? `<button class="demo-fill" data-act="cmpDemo">${ic('play', 13)} Demo: type Daniel's message</button>` : ''}
        <span class="grow"></span>
        <button class="btn" data-act="closeModal">Cancel</button>
        <button class="btn primary" id="cmpPost" data-act="cmpPost" disabled>${ic('send', 16)} Post</button>
      </div>
    </div>
  </div>`;
  renderComposerTo();
  renderComposerBadges();
  renderComposerTopics();
  updateComposer();
}

function renderComposerTo() {
  const pool = ['maya', 'jordan', 'omar', 'grace', 'lena', 'priya'].filter(id => id !== S.viewer);
  const results = pool.filter(id => !C.to.includes(id) && P[id].name.toLowerCase().includes(C.q.toLowerCase()));
  const suggestions = ['maya', 'jordan'].filter(id => id !== S.viewer && !C.to.includes(id));
  $('#cmpTo').innerHTML = `
    <div class="to-box">
      ${C.to.map(id => `<span class="chip">${av(id, 24)} ${esc(P[id].name)}<button data-act="cmpRemove" data-id="${id}" aria-label="Remove ${esc(P[id].name)}">${ic('x', 12)}</button></span>`).join('')}
      <input id="cmpSearch" type="text" placeholder="${C.to.length ? 'Add another person' : 'Search for a colleague'}" value="${esc(C.q)}" autocomplete="off">
      ${C.ddOpen && results.length ? `<div class="people-dd">${results.map(id => `<button data-act="cmpAdd" data-id="${id}">${av(id, 28)}<span><b>${esc(P[id].name)}</b><br><span class="s">${esc(P[id].role)} · ${esc(P[id].unit)}</span></span></button>`).join('')}</div>` : ''}
    </div>
    ${suggestions.length ? `<div class="suggest">Suggested: ${suggestions.map(id => `<button data-act="cmpAdd" data-id="${id}">${av(id, 20)} ${esc(P[id].name)}</button>`).join('')}</div>` : ''}`;
}

function renderComposerBadges() {
  $('#cmpBadges').innerHTML = BADGE_KEYS.map(k => { const b = BADGES[k]; return `
    <button class="bdg ${C.badge === k ? 'on' : ''}" style="--c:${b.color}" data-act="cmpBadge" data-id="${k}" aria-pressed="${C.badge === k}" aria-label="${b.label} badge">
      <span class="bd">${ic(b.icon, 18)}</span><span class="t">${b.label}</span>
    </button>`; }).join('');
}

function renderComposerTopics() {
  $('#cmpTopics').innerHTML = `
    <div class="topic-box">${C.cat ? `<span class="chip topic-chip">#${CATS[C.cat].tag}<button data-act="cmpTopicRemove" aria-label="Remove topic">${ic('x', 12)}</button></span>` : '<span class="muted sm">Add a topic</span>'}</div>
    ${C.cat ? '' : `<div class="suggest">Suggested topics: ${CAT_KEYS.map(k => `<button class="tp" data-act="cmpTopic" data-cat="${k}">#${CATS[k].tag}</button>`).join('')}</div>`}`;
}

function updateComposer() {
  const author = S.viewer;
  const text = C.msg.trim();
  $('#cmpPreview').innerHTML = `
    <header class="post-h">${av(author, 32)}<div class="post-meta"><div class="strong">${esc(P[author].name)} <span class="muted">· ${esc(P[author].role)}</span></div><div class="muted sm">Just now · goeasy Recognition</div></div></header>
    ${praiseBanner({ badge: C.badge, recipients: C.to }, true)}
    ${text ? `<div class="post-body">${esc(text)}</div>` : `<div class="empty">Your message will appear here…</div>`}
    ${C.cat ? `<div class="post-tags"><span class="tag">#${CATS[C.cat].tag}</span></div>` : ''}`;
  $('#cmpPost').disabled = !(C.to.length && text);
}

function demoFill() {
  if (!C) return;
  clearTimeout(typeTimer);
  Object.assign(C, { to: [...EXAMPLE.to], badge: EXAMPLE.badge, cat: null, msg: '' });
  renderComposerTo(); renderComposerBadges(); renderComposerTopics();
  const full = EXAMPLE.msg;
  let i = 0;
  const tick = () => {
    if (!C) return;
    i = Math.min(full.length, i + 3);
    C.msg = full.slice(0, i);
    const el = $('#fMsg'); if (el) el.value = C.msg;
    updateComposer();
    if (i < full.length) typeTimer = setTimeout(tick, 16);
    else typeTimer = setTimeout(() => { if (!C) return; C.cat = EXAMPLE.cat; renderComposerTopics(); updateComposer(); }, 450);
  };
  tick();
}

function publishPraise() {
  const author = S.viewer;
  const isStory = author === 'daniel' && C.to.includes('maya') && !mayaPost();
  const id = isStory ? 'daniel-maya' : `p${Date.now()}`;
  const post = { id, type: 'praise', author, recipients: [...C.to], badge: C.badge, cat: C.cat, time: 'Just now', text: C.msg.trim(), likes: 0, liked: false, shares: 0, seen: 1, comments: [], fresh: true };
  S.posts.unshift(post);
  closeModal();
  S.route = 'recognition';
  if (isStory && S.step === 2) S.step = 3;
  render();
  toast({ title: 'Praise posted to goeasy Recognition', body: post.cat ? `Tagged #${CATS[post.cat].tag} · included in the Engage data export` : 'Tip: add a competency topic so it can be counted', icon: 'checkCircle', cls: 'good' });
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
  S.posts.unshift({ id: 'daniel-maya', type: 'praise', author: 'daniel', recipients: [...EXAMPLE.to], badge: EXAMPLE.badge, cat: EXAMPLE.cat, time: 'Just now',
    text: EXAMPLE.msg, likes: 0, liked: false, shares: 0, seen: 1, comments: [], fresh: true });
  return true;
}

function animateReactions(id) {
  if (S.animated.has(id)) return;
  S.animated.add(id);
  let n = 0;
  const likeTimer = setInterval(() => {
    const post = findPost(id); if (!post) return clearInterval(likeTimer);
    if (n >= 24 || S.ff) return clearInterval(likeTimer);
    n++; post.likes++; post.seen += 7 + Math.floor(Math.random() * 9);
    const el = $(`#post-${id} .likes-n`);
    if (el) { el.textContent = post.likes; el.classList.remove('count-bump'); void el.offsetWidth; el.classList.add('count-bump'); }
  }, 260);
  ARRIVALS.forEach(c => {
    setTimeout(() => { if (S.ff) return; S.typing[id] = c.a; rerenderPost(id); }, c.at - 700);
    setTimeout(() => {
      const post = findPost(id); if (!post || S.ff) return;
      delete S.typing[id];
      post.comments.push({ a: c.a, t: c.t });
      if (c.share) {
        post.shares += 3;
        if (S.route === 'recognition') toast({ title: 'Alex M. shared this post', body: 'Shared to easyfinancial Field · Ontario · now visible across the region', icon: 'share', cls: 'good', ms: 3600 });
      }
      rerenderPost(id);
    }, c.at);
  });
}
function simpleReactions(id) {
  let n = 0;
  const t = setInterval(() => {
    const post = findPost(id);
    if (!post || n++ >= 9) return clearInterval(t);
    post.likes++; post.seen += 6;
    const el = $(`#post-${id} .likes-n`);
    if (el) el.textContent = post.likes;
  }, 380);
}
function fastForwardReactions() {
  const p = mayaPost(); if (!p) return;
  S.animated.add('daniel-maya');
  S.ff = true;
  S.typing = {};
  p.likes = 24; p.shares = 3; p.seen = 318; p.fresh = false;
  p.comments = ARRIVALS.map(c => ({ a: c.a, t: c.t }));
}

/* =========================================================
   View: Career Development page on the Hub (deck slides 9 & 10)
   Opened from the pinned link. Content mirrors what already
   exists on the Hub; nothing here is tracked in Engage.
   ========================================================= */
function viewHub() {
  const tab = S.hubTab;
  return `<div class="hub">
    <div class="hub-bar">
      <button class="btn subtle sm" data-act="nav" data-nav="recognition">${ic('chevL', 16)} Back to goeasy Recognition</button>
      <span class="hub-url">${ic('globe', 14)} goeasy Hub › Career Development</span>
      <span class="illus">${ic('info', 14)} Sample layout</span>
    </div>
    <section class="hub-hero">
      <div class="k">goeasy Hub</div>
      <h1>Career Development</h1>
      <p>Ways to grow at goeasy, and how to move from one role to the next.</p>
      <div class="pin-note">${ic('pin', 14)} Also pinned in the goeasy Recognition community in Viva Engage</div>
    </section>
    <div class="hub-tabs" role="tablist">
      <button class="${tab === 'menu' ? 'on' : ''}" data-act="hubTab" data-id="menu" role="tab" aria-selected="${tab === 'menu'}">Growth menu</button>
      <button class="${tab === 'paths' ? 'on' : ''}" data-act="hubTab" data-id="paths" role="tab" aria-selected="${tab === 'paths'}">Career paths</button>
    </div>
    ${tab === 'menu' ? hubMenu() : hubPaths()}
  </div>`;
}

function hubMenu() {
  return `
    <h2 class="hub-h2">Our growth menu</h2>
    <div class="opp-grid">${MENU.map(g => `
      <section class="card opp-col">
        <div class="opp-col-h ${g.cls}"><div class="k">${g.k}</div><span class="big">${ic(g.icon, 26)}</span></div>
        ${g.items.map(t => `<div class="menu-item">${ic('chevR', 14)} ${esc(t)}</div>`).join('')}
      </section>`).join('')}
    </div>
    <div class="hub-two">
      <section class="card hub-note blue">
        <h3>${ic('calendar', 16)} Internal career fair</h3>
        <p>Twice a year, hybrid: teams showcase their roles and paths; field joins live online.</p>
      </section>
      <section class="card hub-note green">
        <h3>${ic('info', 16)} How access works</h3>
        <p>Posted in Engage and linked to the Career Development page; each choice goes into the IGP, through the same conversation with your leader as today.</p>
      </section>
    </div>`;
}

function hubPaths() {
  return `
    <h2 class="hub-h2">Career paths everyone can see</h2>
    <div class="hub-paths">
      <div class="hub-col">
        <section class="card card-pad">
          <h3>Already on the Hub</h3>
          <ul class="ok-list">
            <li>${ic('checkCircle', 18)} Steps from frontline to DVP</li>
            <li>${ic('checkCircle', 18)} Ways to progress, by business unit</li>
            <li>${ic('checkCircle', 18)} How to move to another goeasy role</li>
          </ul>
        </section>
        <section class="card card-pad add-box">
          <h3>We'd add</h3>
          <ul class="ok-list add">
            <li>${ic('plus', 16)} Competencies to build</li>
            <li>${ic('plus', 16)} Typical time in role</li>
          </ul>
          <div class="muted sm" style="margin-top:8px">Proposed content for the Hub page, set with HR.</div>
        </section>
      </div>
      <section class="card card-pad">
        <div class="card-h"><h3>easyfinancial example · from the Hub</h3></div>
        <div class="ladder static">${[...LADDER].reverse().map((t, i) => `<div class="rung static l${LADDER.length - i}"><span>${ic(i === 0 ? 'crown' : 'stairs', 20)}</span><span class="nm">${t}</span></div>`).join('')}</div>
        <div class="hub-two tight">
          <div class="hub-note blue">
            <h4>Each step up</h4>
            <ul class="path-list"><li>Know the leadership principles</li><li>Career talk with your leader</li><li>Up-to-date IGP</li><li>Meet performance goals</li><li>RM and up: high potential</li></ul>
          </div>
          <div class="hub-note blue">
            <h4>Pursue another goeasy role</h4>
            <ul class="path-list"><li>Talk to your leader and Talent Acquisition</li><li>Job shadow the team you're interested in</li><li>Close gaps in your IGP, then apply on the internal careers site</li></ul>
          </div>
        </div>
      </section>
    </div>`;
}

/* =========================================================
   View: HR monthly view — Power BI report built by IT from the
   Engage data export plus HR data (deck slides 8, 14 & 18)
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
  if (ok === null) return `<span class="st na">${ic('clock', 13)} Day 90</span>`;
  return ok ? `<span class="st good">${ic('checkCircle', 13)} ${okText}</span>` : `<span class="st warn">${ic('alert', 13)} ${warnText}</span>`;
}

function monthData() {
  const m = { ...MONTHS[S.month], cats: { ...MONTHS[S.month].cats } };
  if (S.month === 2 && mayaPost()) m.cats.collab += 1;
  m.total = Object.values(m.cats).reduce((a, b) => a + b, 0);
  m.gap = m.corp - m.field;
  return m;
}

function decide(m) {
  const all = m.adoption >= 80 && m.reach >= 50 && m.gap <= 15 && m.meaningful >= 85 && m.effort <= 15;
  if (all && m.pulse != null && m.pulse >= 8) return 'scale';
  if (m.adoption >= 60 && m.reach >= 40) return 'extend';
  return 'redesign';
}

function viewInsights() {
  const m = monthData();
  const dec = decide(m);
  const final = m.pulse != null;
  const live = S.month === 2 && mayaPost();
  const blue = '#257de0', orange = '#f47230';
  const kpi = (k, v, unit, tgtLabel, ok, sub, g) => `
    <section class="card kpi">
      <div class="k">${k}</div>
      <div class="v">${v}<small>${unit}</small></div>
      <div class="tg"><span>${sub} · target ${tgtLabel}</span>${statusPill(ok, 'Tracking')}</div>
      <div class="gauge">${g.val != null ? `<i style="width:${Math.min(100, g.val / g.max * 100)}%"></i>` : ''}<b style="left:${g.tgt / g.max * 100}%"></b></div>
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
    live ? { d: 'Today', who: 'Maya T.', by: 'Daniel R.', cat: 'collab', loc: 'Brampton · Field', live: true } : null,
    { d: 'Nov 24', who: 'Grace O.', by: 'Chris B.', cat: 'initiative', loc: 'Support Centre · Corp' },
    { d: 'Nov 23', who: 'Maya T.', by: 'Jordan K.', cat: 'coaching', loc: 'Brampton · Field' },
    { d: 'Nov 22', who: 'Omar H.', by: 'Grace O.', cat: 'professionalism', loc: 'Support Centre · Corp' },
    { d: 'Nov 20', who: 'Brampton branch (3)', by: 'Alex M.', cat: 'accountability', loc: 'Brampton · Field' },
    { d: 'Nov 13', who: 'Lena W.', by: 'Sam L.', cat: 'learning', loc: 'Finance · Corp' },
  ].filter(Boolean);
  const measures = [
    { n: 'Meaningful recognition', t: '≥ 85%', v: `${m.meaningful}%`, ok: m.meaningful >= 85, s: 'Posts use the formula and are tagged · monthly HR sample' },
    { n: 'Growth opportunities taken', t: '+10 – 20', v: `+${m.opps}`, ok: m.opps >= 10, s: 'Job shadowing, courses, mentorships' },
    { n: 'Manager effort', t: '≤ 15 min', v: `${m.effort} min`, ok: m.effort <= 15, s: 'Extra time per month; excl. IGP check-in time' },
  ];
  const misses = [];
  if (m.adoption < 80) misses.push(`manager adoption is ${m.adoption}% vs. 80%`);
  if (m.reach < 50) misses.push(`reach is ${m.reach}% vs. 50%`);
  if (m.gap > 15) misses.push(`the field–corporate gap is ${m.gap} pts vs. 15`);
  if (m.meaningful < 85) misses.push(`meaningful recognition is ${m.meaningful}% vs. 85%`);
  const why = dec === 'scale'
    ? 'All four leading indicators are met at Day 90, and field vs. corporate reach is within 15 points. Ready to scale beyond the pilot.'
    : dec === 'extend'
      ? `Momentum is positive${misses.length ? `, but ${misses.join(', ')}` : ''}.${final ? '' : ' The pulse survey is repeated at Day 90.'} Keep going and focus on the gaps.`
      : 'Adoption or reach is too low. Redesign before any broader investment.';
  return `<div class="report">
    <div class="report-h">
      <span class="pbi-ic">${ic('chart', 22)}</span>
      <div class="grow"><h1>Recognition Pilot · HR Monthly View</h1>
        <div class="sub"><span>${ic('data', 13)} Source: Viva Engage data export + HR data · pulse survey</span><span>Pilot: 2 field regions + 3 corporate teams · 142 employees</span>${live ? '<span class="live-pill"><i></i>Includes today\'s post</span>' : ''}</div></div>
      <div class="seg" role="tablist" aria-label="Pilot month">${[1, 2, 3].map(n => `<button class="${S.month === n ? 'on' : ''}" data-act="month" data-id="${n}">${MONTHS[n].label} · ${MONTHS[n].day}</button>`).join('')}</div>
    </div>
    <div class="kpis">
      ${kpi('Manager adoption', m.adoption, '%', '≥ 80%', m.adoption >= 80, 'Actively participating', { val: m.adoption, max: 100, tgt: 80 })}
      ${kpi('Employee reach', m.reach, '%', '≥ 50%', m.reach >= 50, 'Recognized at least once', { val: m.reach, max: 100, tgt: 50 })}
      ${kpi('Equitable reach', m.gap, ' pts', '≤ 15 pts', m.gap <= 15, 'Gap, field vs. corporate', { val: m.gap, max: 30, tgt: 15 })}
      ${kpi('Employee pulse', final ? `+${m.pulse}` : '—', final ? ' pts' : '', '+8 pts', final ? m.pulse >= 8 : null, 'Feel valued', { val: final ? m.pulse : null, max: 12, tgt: 8 })}
    </div>
    <div class="rgrid a">
      <section class="card card-pad viz">
        <h3>Share of employees recognized this month</h3>
        <div class="vs">By population · ${m.label}</div>
        <div class="legend"><span><i style="background:${blue}"></i>Share recognized</span><span><i class="tgt"></i>Reach target (50%)</span></div>
        ${hbars([
          { label: 'Field employees', value: m.field, color: blue, fmt: m.field + '%', target: 50, tip: `Field employees\n${m.field}% recognized · target 50%` },
          { label: 'Corporate employees', value: m.corp, color: blue, fmt: m.corp + '%', target: 50, tip: `Corporate employees\n${m.corp}% recognized · target 50%` },
          { label: 'Under two years’ tenure', value: m.under2, color: blue, fmt: m.under2 + '%', target: 50, tip: `Under two years' tenure\n${m.under2}% recognized · target 50%` },
          { label: 'Managers posting monthly', value: m.mgr, color: blue, fmt: m.mgr + '%', tip: `Managers posting monthly\n${m.mgr}% of people leaders` },
        ])}
        <div class="dec-why" style="margin-top:18px">${ic('info', 14)} Field ${m.field}% vs. corporate ${m.corp}%: a <b>${m.gap}-point gap</b> (target ≤ 15).</div>
      </section>
      <section class="card decision">
        <div class="card-h" style="margin:0"><h3>Day 90 decision</h3><span class="muted sm">${final ? 'Day 90' : `Tracking · ${m.day}`}</span></div>
        ${[['scale', 'checkCircle', 'Scale', 'Targets met; reach is equitable.'], ['extend', 'alert', 'Extend', 'Momentum is positive; gaps remain.'], ['redesign', 'xCircle', 'Redesign', 'Low adoption or reach.']].map(([k, i, t, s]) => `
          <div class="dec-opt ${k} ${dec === k ? 'on' : ''}"><span class="dd">${ic(i, 16)}</span><div><div class="t">${t.toUpperCase()}${dec === k ? (final ? ' · recommended' : ' · tracking') : ''}</div><div class="s">${s}</div></div></div>`).join('')}
        <div class="dec-why">${why}</div>
      </section>
    </div>
    <div class="rgrid c">
      <section class="card card-pad viz">
        <h3>Recognitions by competency</h3>
        <div class="vs">${m.total} recognitions · counted from topics · ${m.label}</div>
        ${hbars(CAT_KEYS.map(k => ({ label: CATS[k].label, value: m.cats[k], color: blue, fmt: m.cats[k], tip: `${CATS[k].label}\n${m.cats[k]} recognitions (${Math.round(m.cats[k] / m.total * 100)}%)` })), { max: catMax, compact: true })}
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
          <tbody>${measures.map(x => `<tr><td><b>${x.n}</b><div class="muted sm">${x.s}</div></td><td>${x.t}</td><td class="num"><b>${x.v}</b></td><td>${statusPill(x.ok)}</td></tr>`).join('')}</tbody>
        </table></div>
      </section>
      <section class="card card-pad viz">
        <h3>Latest recognitions</h3>
        <div class="vs">Who was recognized, by whom, and for which competency</div>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Date</th><th>Recognized</th><th>By</th><th>Competency</th><th>Location</th></tr></thead>
          <tbody>${rows.map(r => `<tr class="${r.live ? 'live' : ''}"><td>${r.d}</td><td><b>${esc(r.who)}</b></td><td>${esc(r.by)}</td><td>#${CATS[r.cat].tag}</td><td>${esc(r.loc)}</td></tr>`).join('')}</tbody>
        </table></div>
      </section>
    </div>
  </div>`;
}

/* =========================================================
   Story steps + presenter bar
   ========================================================= */
const STEPS = [
  { title: 'From Recognition to Growth', talk: 'A working concept of the goeasy recognition pilot in Viva Engage.', slide: 'Intro',
    apply() { showIntro(); } },
  { title: 'One goeasy recognition community', talk: 'Daniel, a Branch Manager, opens Viva Engage in Teams. The formula and the Career Development page are pinned at the top.', slide: 'Slide 8',
    apply() { S.viewer = 'daniel'; closeModal(); go('recognition'); } },
  { title: 'A shout-out with the formula', talk: 'What they did + Why it mattered + Keep it going, with a competency added as a topic so it can be counted.', slide: 'Slide 7',
    apply() { S.viewer = 'daniel'; closeModal(); go('recognition'); openComposer(); typeTimer = setTimeout(demoFill, 700); } },
  { title: 'Leaders extend the reach', talk: 'Her Regional Manager and DVP comment, and the RM shares it with the whole region.', slide: 'Slide 18',
    apply() { S.viewer = 'daniel'; closeModal(); const created = ensurePosted(); go('recognition'); scrollToPost('daniel-maya'); animateReactions('daniel-maya'); if (created) toast({ title: 'Praise posted to goeasy Recognition', body: 'Tagged #Collaboration · included in the Engage data export', icon: 'checkCircle', cls: 'good' }); } },
  { title: 'Maya gets noticed', talk: 'Maya gets a Teams notification. Daniel\'s reply points her to the pinned Career Development page as a next step.', slide: 'Slide 18',
    apply() { closeModal(); ensurePosted(); if (!S.animated.has('daniel-maya')) fastForwardReactions(); S.viewer = 'maya'; go('recognition'); scrollToPost('daniel-maya'); teamsToast(); } },
  { title: 'Our growth menu, one tap away', talk: 'Maya follows Daniel\'s suggestion. The Career Development page already exists on the Hub; pinned in Engage, it is one tap away.', slide: 'Slide 9',
    apply() { closeModal(); ensurePosted(); S.viewer = 'maya'; S.hubTab = 'menu'; go('hub'); } },
  { title: 'Career paths everyone can see', talk: 'Existing Hub career paths, plus competencies to build and typical time in role. The IGP stays as it is today.', slide: 'Slide 10',
    apply() { closeModal(); ensurePosted(); S.viewer = 'maya'; S.hubTab = 'paths'; go('hub'); } },
  { title: 'HR monthly view', talk: 'IT pulls the Engage data export into Power BI. HR tracks reach and makes the Day 90 decision.', slide: 'Slides 14 & 18',
    apply() { closeModal(); ensurePosted(); if (!S.animated.has('daniel-maya')) fastForwardReactions(); S.viewer = 'sam'; S.month = 2; go('insights'); } },
];

function goStep(n) {
  n = Math.max(0, Math.min(STEPS.length - 1, n));
  clearTimeout(typeTimer);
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
  const sample = { badge: 'star', recipients: ['maya'] };
  $('#introRoot').innerHTML = `<div class="intro" id="intro">
    <div class="intro-grid">
      <div>
        <div class="eyebrow"><span class="goeasy-word" style="font-size:20px"><span class="go">go</span><span class="easy" style="color:#fff">easy</span></span> goforum 2026 · Q4 Organizational Challenge</div>
        <h1>From Recognition<br>to <em>Growth</em></h1>
        <p class="lead">A working concept of the goeasy recognition pilot, built on Viva Engage, the tool we already own. Follow Maya from a single shout-out to a clear view of what could come next.</p>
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
        <div class="float-card b"><div class="muted sm strong">EMPLOYEE REACH</div><div style="font-size:34px;font-weight:700;letter-spacing:-.02em;color:#0a5ca8">63%</div><div class="sm muted">recognized at least once · target ≥ 50%</div></div>
        <div class="float-card c"><div style="display:flex;gap:10px;align-items:center">${av('maya', 40)}<div><div class="strong">Maya T.</div><div class="sm muted">Financial Services Rep · 14 months</div></div></div><div class="sm" style="margin-top:10px;color:#3d8a24;font-weight:600">${ic('checkCircle', 14)} Noticed beyond her branch</div></div>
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
function closeModal() { clearTimeout(typeTimer); $('#modalRoot').innerHTML = ''; C = null; }

function openMeMenu() {
  const root = $('#menuRoot');
  if (root.innerHTML) { root.innerHTML = ''; return; }
  root.innerHTML = `<div class="me-menu" role="menu"><h4>View the demo as</h4>
    ${VIEWERS.map(id => `<button class="me-opt ${id === S.viewer ? 'on' : ''}" data-act="switchViewer" data-id="${id}" role="menuitem">${av(id, 36)}<span><span class="t">${esc(P[id].name)}</span><br><span class="s">${esc(P[id].role)}</span></span></button>`).join('')}
    <div style="border-top:1px solid var(--line-2);margin:6px 0"></div>
    <button class="me-opt" data-act="restart">${ic('restart', 18)}<span class="t">Restart demo</span></button>
  </div>`;
}

/* =========================================================
   Events
   ========================================================= */
const outside = body => toast({ title: 'Outside this demo', body, icon: 'info', ms: 2400 });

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
    case 'restart': location.hash = ''; location.reload(); break;
    case 'hidePresenter': S.presenterHidden = true; renderPresenter(); break;
    case 'showPresenter': S.presenterHidden = false; renderPresenter(); break;
    case 'meMenu': openMeMenu(); break;
    case 'switchViewer':
      $('#menuRoot').innerHTML = '';
      S.viewer = id;
      if (id === 'sam') go('insights'); else if (S.route === 'insights') go('recognition'); else render();
      toast({ title: `Now viewing as ${P[id].name}`, body: P[id].role, icon: 'swap' });
      break;
    case 'app': {
      const a = t.dataset.app;
      if (a === 'engage') go('recognition');
      else if (a === 'insights') go('insights');
      else if (a === 'activity' && S.viewer === 'maya' && mayaPost()) teamsToast();
      else outside('The pilot lives in Viva Engage, the Hub and Power BI.');
      break;
    }
    case 'nav': {
      const n = t.dataset.nav;
      if (n === 'recognition' || n === 'home') go('recognition');
      else outside('This demo focuses on the goeasy Recognition community.');
      break;
    }
    case 'openHub': S.hubTab = id || 'menu'; go('hub'); break;
    case 'hubTab': S.hubTab = id; render(); break;
    case 'topic': toast({ title: `#${CATS[t.dataset.cat].tag}`, body: 'In Engage, a topic page lists every post tagged with it.', icon: 'hash', ms: 2800 }); break;
    case 'compose': openComposer(); break;
    case 'like': {
      const p = findPost(id);
      if (p) { p.liked = !p.liked; p.likes += p.liked ? 1 : -1; rerenderPost(id); }
      break;
    }
    case 'focusComment': $(`#post-${id} input[data-comment]`)?.focus(); break;
    case 'sendComment': sendComment(id); break;
    case 'expand': S.expanded.add(id); rerenderPost(id); break;
    case 'share': {
      const p = findPost(id);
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
    case 'cmpBadge': if (C) { C.badge = id; renderComposerBadges(); updateComposer(); } break;
    case 'cmpTopic': if (C) { C.cat = t.dataset.cat; renderComposerTopics(); updateComposer(); } break;
    case 'cmpTopicRemove': if (C) { C.cat = null; renderComposerTopics(); updateComposer(); } break;
    case 'cmpDemo': demoFill(); break;
    case 'cmpPost': if (C && !t.disabled) publishPraise(); break;
    // report
    case 'month': S.month = +id; render(); break;
  }
});

function sendComment(id) {
  const input = $(`#post-${id} input[data-comment]`);
  const v = input?.value.trim();
  if (!v) return;
  const p = findPost(id);
  if (!p) return;
  p.comments.push({ a: S.viewer, t: v });
  S.expanded.add(id);
  input.value = '';
  rerenderPost(id);
}

document.addEventListener('input', e => {
  if (!C) return;
  if (e.target.dataset.f === 'msg') { clearTimeout(typeTimer); C.msg = e.target.value; updateComposer(); }
  if (e.target.id === 'cmpSearch') { C.q = e.target.value; C.ddOpen = true; const pos = e.target.selectionStart; renderComposerTo(); const s = $('#cmpSearch'); s.focus(); s.setSelectionRange(pos, pos); }
});
document.addEventListener('focusin', e => {
  if (C && e.target.id === 'cmpSearch' && !C.ddOpen) { C.ddOpen = true; renderComposerTo(); $('#cmpSearch').focus(); }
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
  const n = m ? +m[1] : 0;
  if (n >= 4) { ensurePosted(); fastForwardReactions(); }
  goStep(n);
}
