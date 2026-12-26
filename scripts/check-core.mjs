// The rules for data/updates.json, as one pure function with no dependencies.
// checkUpdates(value, { now, bytes, newerThan, previous }) returns a list of problems. An empty list means the file is good.

export const SCHEMA = 1;
export const MAX_BYTES = 200000;

// Links may only go to these hosts. A new host is added here by hand, on purpose.
export const HOSTS = [
  'arxiv.org', 'blog.google', 'ccs.getmonero.org', 'claude.com', 'cryptography-letter.ai', 'cuprate.org', 'cyber.gouv.fr',
  'gist.github.com', 'github.com', 'hexagonmath.org', 'libera.monerologs.net', 'magicgrants.org', 'monero.observer',
  'mrelay.p2pool.observer', 'ncsc.gov.uk', 'openai.com', 'projectbullrun.org', 'repo.getmonero.org',
  'reports.zksecurity.xyz', 'www.anthropic.com', 'www.bsi.bund.de', 'www.eff.org', 'www.getmonero.org',
  'www.nist.gov', 'www.nsa.gov', 'www.whitehouse.gov',
];

// At github.com and gist.github.com anybody can make a page, so links there, and the repositories in `prs`, may only
// name these accounts. A new account is added here by hand, on purpose.
export const ACCOUNTS = [
  'anthropics', 'apple', 'ArticMine', 'brainchainz', 'cake-tech', 'Cuprate', 'deverickapollo', 'jeffro256', 'monero-oxide',
  'monero-project', 'plowsof', 'SChernykh', 'seraphis-migration', 'tevador', 'trailofbits', 'WeebDataHoarder', 'xmrig',
];

const s = (max, min = 1) => ({ t: 'string', max, min });
const oneOf = (...v) => ({ t: 'enum', v });
const num = (min, max) => ({ t: 'number', min, max });
const list = (of, min, max) => ({ t: 'list', of, min, max });
const obj = (f) => ({ t: 'object', f });
const nil = (of) => ({ t: 'null', of });
const opt = (of) => ({ ...of, opt: true });          // a key that a file may do without
const day = { t: 'day' }, time = { t: 'time' }, bool = { t: 'bool' }, link = { t: 'link' }, id = { t: 'id' };
const links = list(link, 1, 4), someLinks = list(link, 0, 4);
const tone = oneOf('done', 'lean', 'open');
const point = obj({ text: s(320), links: someLinks });

export const SHAPE = obj({
  schema: num(SCHEMA, SCHEMA),
  checkedAt: time,
  fork: obj({ set: bool, date: nil(day), height: nil(num(3000000, 9999999)), label: s(40), text: s(240), points: list(point, 0, 8), href: link }),
  head: obj({ title: list(s(80), 1, 5), lede: s(900) }),
  brief: list(obj({ title: s(30), text: s(260) }), 4, 4),
  stages: list(obj({ id, name: s(24), state: s(40), tone, text: s(200), to: oneOf('decisions', 'work', 'changes', 'when', 'curves'), links }), 5, 5),
  story: list(obj({ on: day, label: s(24), title: s(50), text: s(320), links }), 8, 24),
  decisions: list(obj({ id, state: tone, title: s(80), text: s(400), by: s(60), links }), 12, 50),
  poll: obj({ on: day, href: link, columns: list(s(20), 4, 4), rows: list(obj({ id, text: s(140), votes: list(num(0, 200), 4, 4) }), 1, 10) }),
  activation: list(obj({ who: s(30), month: num(0, 12), text: s(80) }), 0, 40),
  targets: list(obj({ at: day, label: s(24), kind: oneOf('meeting', 'due', 'target', 'outside'), approx: bool, text: s(240), links }), 3, 30),
  meetings: list(obj({ at: time, name: s(60), href: link }), 0, 6),
  changes: list(obj({ id: oneOf('ring', 'curves', 'turnstile', 'addresses', 'seeds', 'fees', 'headers', 'relay', 'blocks', 'audits', 'postquantum'), name: s(50), state: s(40), tone, text: s(200), who: list(s(30), 1, 6), href: link, points: list(point, 1, 20) }), 11, 11),
  strength: list(obj({ id, name: s(50), today: num(1, 256), next: num(1, 256), note: s(200, 0), links }), 2, 4),
  compare: list(obj({ name: s(60), today: s(60), next: s(60), values: list(num(0, 100000), 2, 2), links }), 3, 12),
  curves: list(obj({ name: s(40), value: s(80), text: s(200), links }), 5, 20),
  prs: list(obj({ repo: { t: 'repo' }, number: num(1, 99999), title: s(90), state: oneOf('open', 'draft', 'merged', 'closed'), last: s(220) }), 10, 60),
  milestone: obj({ closed: num(0, 9999), open: num(0, 9999), href: link }),
  releases: list(obj({ id: oneOf('latest', 'next', 'fork', 'test'), name: s(40), value: s(30), text: s(200), links }), 4, 4),
  repos: list(obj({ name: s(50), role: s(60), state: s(300), href: link, events: list(obj({ on: day, text: s(140), kind: oneOf('opened', 'merged', 'tagged', 'closed', 'comment') }), 0, 40) }), 4, 14),
  channels: { t: 'map', max: 12, of: s(40) },
  messages: list(obj({ at: time, channel: { t: 'channel' }, who: s(30), text: s(260), href: link }), 10, 120),
  people: list(obj({ name: s(30), github: { t: 'handle' }, role: s(50), lead: bool, text: s(260), links }), 10, 50),
  outside: list(obj({ on: day, who: s(60), kind: oneOf('agency', 'lab', 'paper', 'letter', 'browser'), text: s(300), links }), 4, 40),
  ready: list(obj({ name: s(50), state: s(30), tone, text: s(200), on: day, links }), 3, 24),
  funding: list(obj({ who: s(30), what: s(80), raised: num(0, 100000), goal: num(0, 100000), on: day, links }), 0, 20),
  sources: list(obj({ name: s(40), text: s(60), href: link }), 3, 12),
  phases: opt(list(obj({ fork: s(12), brings: s(60), state: s(30), next: bool, links }), 3, 6)),
  curveText: opt(obj({ lede: s(240), cost: s(160), pair: s(300), note: s(200, 0), names: list(s(20), 3, 3), links })),
  drawings: opt(obj({ addresses: list(obj({ text: s(16), tone }), 2, 3), audits: list(obj({ text: s(12), tone }), 3, 6) })),
  protocols: opt(list(obj({
    id: oneOf('fcmp', 'seraphis', 'jamtis', 'carrot', 'cuprate'), state: s(40), tone, when: s(50), line: s(90), now: s(500), links,
    figures: list(obj({ id, name: s(40), value: s(40), note: s(120, 0), links }), 0, 20),
    parts: list(obj({ name: s(24), length: num(1, 1000), text: s(120) }), 0, 8),
    tiers: list(obj({ name: s(24), can: s(120), cannot: s(120, 0) }), 0, 8),
  }), 5, 5)),
  versions: opt(list(obj({
    id: oneOf('monero', 'p2pool', 'xmrig', 'monero-node', 'superbrain', 'superpay', 'monerospace', 'superstress', 'superatomic'),
    name: s(30), value: s(16), on: day, note: s(120, 0), links,
  }), 3, 12)),
  sizes: opt(obj({ full: num(100, 5000), pruned: num(20, 2000), on: day, note: s(160, 0), links })),
});

export const RE = {
  id: /^[a-z0-9]+(?:-[a-z0-9]+)*$/, day: /^20\d\d-\d\d-\d\d$/, time: /^20\d\d-\d\d-\d\dT\d\d:\d\d:00Z$/,
  repo: /^[A-Za-z0-9][\w-]{0,38}\/[A-Za-z0-9][\w.-]{0,59}$/, handle: /^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,38}))?$/,
  // angle brackets, at-signs, backslashes, control characters, and invisible or direction-changing characters
  bad: /[<>@\\\p{Cc}\p{Cf}\p{Cs}\p{Default_Ignorable_Code_Point}\u2028\u2029\u2800\ufffc\ufffd]/u,
  // letters that are not Latin (but for µ and ℓ), loose accents, wide forms, and spaces of another kind
  strange: /(?![\p{Script=Latin}µℓ])\p{L}|[\p{M}\p{Nl}\u3000-\u303f\uff00-\uffef]|(?! )\p{Z}/u,
  // a word that no sentence has: 60 characters, or 26 letters and digits with a digit among them
  long: /\S{60,}|(?=[A-Za-z]*\d)[A-Za-z0-9]{26,}/,
  // what reads like the name of a website, and the files that only look like one. A text may name the hosts above
  site: /(?<![\p{L}\p{N}.-])[\p{L}\p{N}.-]*[\p{L}\p{N}-]\.\p{L}{2,}/gu, file: /\.(?:cpp|hpp|json|toml|yml|txt|cmake)$/i,
  fork: /^(?:v\d{1,3}|Later)$/, version: /^\d+(?:\.\d+){1,3}$/,
};
const realDay = (v) => RE.day.test(v) && Number.isFinite(Date.parse(v)) && new Date(v + 'T00:00:00Z').toISOString().slice(0, 10) === v;
const realTime = (v) => RE.time.test(v) && Number.isFinite(Date.parse(v)) && new Date(v).toISOString().slice(0, 19) + 'Z' === v;

// A link leads to a page to read, never to a file to save. At the hosts where anybody can leave something, and at those that also
// hand out files under plain names, only these pages count. Elsewhere the name at the end of the address decides.
const PAGES = {
  'github.com': /^\/[\w-]+(?:\/[\w.-]+(?:\/(?:issues|pulls|discussions|milestones|releases|tags|(?:issues|pull|discussions|milestone)\/\d+|commit\/[0-9a-f]{7,40}|releases\/(?:latest|tag\/[\w.+-]+)|(?:blob|tree)\/[\w.+/-]+))?)?\/?$/,
  'gist.github.com': /^\/[\w-]+(?:\/[0-9a-f]{20,40})?\/?$/,
  'repo.getmonero.org': /^\/monero-project\/[\w.-]+(?:\/-\/(?:merge_requests|issues)\/\d+)?\/?$/, // anybody can open a project there
  'mrelay.p2pool.observer': /^\/e\/[\w-]{8,64}\/?$/, // a message. Its files come from anybody
  'libera.monerologs.net': /^\/(?:[\w-]+(?:\/20\d{6})?\/?)?$/, // a channel, or one day of it
  'arxiv.org': /^\/(?:abs|html|pdf)\/\d{4}\.\d{4,5}(?:v\d+)?(?:\.pdf)?\/?$/,
  'hexagonmath.org': /^\/(?:pdf\/)?\d{4}\.\d{4,5}(?:v\d+)?\/?$/,
};
const TO_READ = /\.(?:html?|pdf|txt)$/i, ENDING = /\.(?=[a-z\d]{1,12}$)\d*[a-z][a-z\d]*$/i; // with a letter in it: 0.18.5.1 has none
function leadsToAPage(u) {
  let path; try { path = decodeURIComponent(u.pathname); } catch { return false; }
  if (u.search && !(u.hostname === 'gist.github.com' && /^\?permalink_comment_id=\d+$/.test(u.search))) return false;
  if (PAGES[u.hostname]) return PAGES[u.hostname].test(path);
  const name = path.split('/').filter(Boolean).at(-1) ?? '';
  return !ENDING.test(name) || TO_READ.test(name);
}

function linkProblem(v) {
  if (typeof v !== 'string') return 'is not a link';
  if (v.length > 300 || !/^https:\/\/[\x21-\x7e]+$/.test(v) || /["'<>\\^`{|}]/.test(v)) return 'is not a plain https link';
  let u; try { u = new URL(v); } catch { return 'is not a link'; }
  if (u.username || u.password || u.port) return 'has a login or a port in it';
  if (!HOSTS.includes(u.hostname)) return 'goes to a host that is not on the list: ' + u.hostname;
  if (!v.startsWith('https://' + u.hostname + '/')) return 'is not written plainly';
  if (/^(gist\.)?github\.com$/.test(u.hostname) && !ACCOUNTS.includes(u.pathname.split('/')[1])) return 'goes to a GitHub account that is not on the list: ' + u.pathname.split('/')[1];
  if (!leadsToAPage(u)) return 'leads to a file and not to a page';
  return '';
}

function walk(rule, v, at, out) {
  const bad = (m) => { if (out.length < 60) out.push(at + ' ' + m); };
  switch (rule.t) {
    case 'string': if (typeof v !== 'string') return bad('is not text'); if (v.length < rule.min || v.length > rule.max) bad('has ' + v.length + ' characters, allowed ' + rule.min + ' to ' + rule.max); if (v !== v.trim() && !/\.title\[\d\]$/.test(at)) bad('starts or ends with a space'); if (RE.bad.test(v)) bad('has a character that is not allowed'); if (/https?:\/\/|www\./i.test(v)) bad('has a web address in its text'); if (RE.long.test(v)) bad('has a word that is too long'); if (RE.strange.test(v)) bad('has a letter or a space of another kind'); for (const [name] of v.matchAll(RE.site)) if (!RE.file.test(name) && !HOSTS.includes(name.toLowerCase()) && !HOSTS.includes('www.' + name.toLowerCase())) bad('names a website that is not on the list: ' + name); return;
    case 'enum': if (!rule.v.includes(v)) bad('is not one of ' + rule.v.join(', ')); return;
    case 'number': if (typeof v !== 'number' || !Number.isFinite(v) || v < rule.min || v > rule.max) bad('is not a number from ' + rule.min + ' to ' + rule.max); return;
    case 'bool': if (typeof v !== 'boolean') bad('is not true or false'); return;
    case 'null': if (v !== null) walk(rule.of, v, at, out); return;
    case 'day': if (typeof v !== 'string' || !realDay(v)) bad('is not a day like 2026-12-25'); return;
    case 'time': if (typeof v !== 'string' || !realTime(v)) bad('is not a time like 2026-12-25T11:33:00Z'); return;
    case 'link': { const p = linkProblem(v); if (p) bad(p); return; }
    case 'id': case 'repo': case 'handle': if (typeof v !== 'string' || !RE[rule.t].test(v)) bad('is not a valid ' + rule.t); else if (rule.t === 'repo' && !ACCOUNTS.includes(v.split('/')[0])) bad('is at a GitHub account that is not on the list: ' + v.split('/')[0]); return;
    case 'channel': if (typeof v !== 'string') bad('is not a channel'); return;
    case 'map': if (!v || typeof v !== 'object' || Array.isArray(v)) return bad('is not a set of names'); if (Object.keys(v).length > rule.max) bad('has too many names'); for (const k of Object.keys(v)) { if (!RE.id.test(k)) bad('has a bad name'); walk(rule.of, v[k], at + '.' + k, out); } return;
    case 'list': if (!Array.isArray(v)) return bad('is not a list'); if (v.length < rule.min || v.length > rule.max) bad('has ' + v.length + ' records, allowed ' + rule.min + ' to ' + rule.max); v.slice(0, rule.max).forEach((x, i) => walk(rule.of, x, at + '[' + i + ']', out)); return;
    case 'object': if (!v || typeof v !== 'object' || Array.isArray(v)) return bad('is not a record'); for (const k of Object.keys(rule.f)) if (Object.hasOwn(v, k)) walk(rule.f[k], v[k], at + '.' + k, out); else if (!rule.f[k].opt) bad('has no ' + k); for (const k of Object.keys(v)) if (!Object.hasOwn(rule.f, k)) bad('has an unknown key: ' + String(k).slice(0, 30)); return;
  }
}

const count = (d) => Object.values(d).reduce((n, v) => n + (Array.isArray(v) ? v.length : 0), 0);

export function checkUpdates(d, { now = Date.now(), bytes = 0, newerThan = '', previous = null } = {}) {
  const out = [];
  if (bytes > MAX_BYTES) out.push('the file has ' + bytes + ' bytes, allowed ' + MAX_BYTES);
  walk(SHAPE, d, 'file', out);
  if (out.length) return out;                       // the rules below need the right shape
  const t = Date.parse(d.checkedAt), max = now + 10 * 60000;
  if (t > max) out.push('checkedAt is in the future');
  if (newerThan && !(t > Date.parse(newerThan))) out.push('checkedAt is not later than ' + newerThan);
  if (previous && t < Date.parse(previous.checkedAt)) out.push('checkedAt is older than the last good version');
  if (previous && count(d) < 0.7 * count(previous)) out.push('has ' + count(d) + ' records, far fewer than the last good version');
  // a fork date needs a primary source, and never stands beside "not set"
  if (!d.fork.set && (d.fork.date !== null || d.fork.height !== null)) out.push('fork has a date or height while set is false');
  if (d.fork.set) { if (d.fork.date === null) out.push('fork is set without a date'); if (![d.fork.href, new URL(d.fork.href).href].every((to) => /^https:\/\/(www\.getmonero\.org\/\d{4}\/|github\.com\/monero-project\/monero\/releases\/tag\/)/.test(to))) out.push('fork is set without a primary source'); }
  const plain = (v) => v.normalize('NFKC').toLowerCase();
  const twice = (name, keys) => { const seen = new Set(); for (const k of keys) { if (seen.has(k)) out.push(name + ' has the same record twice: ' + k); seen.add(k); } };
  for (const k of ['stages', 'decisions', 'changes', 'strength', 'releases']) twice(k, d[k].map((x) => x.id));
  twice('prs', d.prs.map((x) => x.repo + '#' + x.number));
  for (const k of ['people', 'repos', 'ready', 'compare', 'curves']) twice(k, d[k].map((x) => plain(x.name)));
  // a key that a file may do without stays once it is there
  if (previous) for (const k of Object.keys(SHAPE.f)) if (Object.hasOwn(previous, k) && !Object.hasOwn(d, k)) out.push('has lost ' + k);
  // a list may get shorter, but not by more than half at once. Not asked of what goes by itself: messages, meetings, targets, funding, events
  const few = (name, old, list) => { if (old && list && list.length < 0.5 * old.length) out.push(name + ' has ' + list.length + ' records, less than half of the last good version'); };
  if (previous) {
    for (const k of ['story', 'decisions', 'activation', 'strength', 'compare', 'curves', 'prs', 'repos', 'people', 'outside', 'ready', 'sources', 'phases', 'versions']) few(k, previous[k], d[k]);
    few('fork.points', previous.fork.points, d.fork.points);
    for (const old of previous.changes) few('the points of ' + old.id, old.points, d.changes.find((x) => x.id === old.id)?.points ?? []);
    for (const old of previous.protocols ?? []) for (const k of ['figures', 'parts', 'tiers']) few(k + ' of ' + old.id, old[k], d.protocols?.find((x) => x.id === old.id)?.[k]);
  }
  if (previous?.phases?.some((x) => x.next) && d.phases && !d.phases.some((x) => x.next)) out.push('phases has lost its next fork');
  // and nothing in them has one name with two states
  if (d.protocols) for (const p of d.protocols) for (const k of ['figures', 'parts', 'tiers']) twice(k + ' of ' + p.id + ' by name', p[k].map((x) => plain(x.name)));
  if (d.drawings) for (const k of ['addresses', 'audits']) twice(k, d.drawings[k].map((x) => plain(x.text)));
  if (d.curveText) twice('the names of the curves', d.curveText.names.map(plain));
  const { versions = [], sizes } = d, checked = d.checkedAt.slice(0, 10);
  twice('versions', versions.map((x) => x.id));
  versions.forEach((x, i) => {
    if (!RE.version.test(x.value)) out.push(`versions[${i}].value is not a version like 0.18.5.5`);
    if (x.on > checked) out.push(`versions[${i}].on is after the check`);
  });
  if (sizes && sizes.pruned >= sizes.full) out.push('sizes.pruned is not smaller than sizes.full');
  if (sizes && sizes.on > checked) out.push('sizes.on is after the check');
  // the date of the fork is told in more than one place, and they agree
  const next = d.phases?.find((x) => x.next), when = (...ids) => (d.protocols ?? []).filter((x) => ids.includes(x.id)).map((x) => x.when);
  if (d.fork.set && [d.fork.label, next?.state ?? '', ...when('fcmp')].some((x) => /no date/i.test(x))) out.push('a fork date is set beside "no date"');
  if (!d.fork.set && [d.fork.label, ...(next ? [next.state] : []), ...when('fcmp', 'seraphis', 'jamtis', 'carrot')].some((x) => !/^no date set/i.test(x))) out.push('no fork date is set, and a place that tells it does not begin with "no date set"');
  if (d.phases && !d.phases.every((x) => RE.fork.test(x.fork))) out.push('phases has a fork that is not named like v17 or Later');
  if (d.phases) { twice('phases', d.phases.map((x) => plain(x.fork))); if (d.phases.filter((x) => x.next).length > 1) out.push('phases has more than one next fork'); }
  if (d.protocols) { twice('protocols', d.protocols.map((x) => x.id)); for (const p of d.protocols) twice('figures of ' + p.id, p.figures.map((x) => x.id)); }
  const sorted = (name, days) => { for (let i = 1; i < days.length; i++) if (days[i] < days[i - 1]) { out.push(name + ' is not in order of time, see record ' + i); return; } };
  sorted('story', d.story.map((x) => x.on)); sorted('targets', d.targets.map((x) => x.at)); sorted('meetings', d.meetings.map((x) => x.at)); sorted('messages', d.messages.map((x) => x.at)); sorted('outside', d.outside.map((x) => x.on));
  for (const r of d.repos) sorted('events of ' + r.name, r.events.map((x) => x.on));
  const past = (name, v) => { if (Date.parse(v) > max) out.push(name + ' is in the future: ' + v); };
  d.messages.forEach((x) => { past('a message', x.at); if (!Object.hasOwn(d.channels, x.channel)) out.push('a message names an unknown channel: ' + x.channel); });
  d.outside.forEach((x) => past('an outside statement', x.on)); d.story.forEach((x) => past('a story step', x.on)); d.repos.forEach((r) => r.events.forEach((x) => past('an event', x.on)));
  d.funding.forEach((x) => { if (!(x.goal > 0)) out.push('funding for ' + x.who + ' has no goal'); });
  return out;
}

// One record a line, so a day's change reads as a few lines.
export function format(d) {
  const one = (v) => JSON.stringify(v), keys = Object.keys(d);
  return '{\n' + keys.map((k) => {
    const v = d[k], end = k === keys[keys.length - 1] ? '\n' : ',\n';
    if (k === 'changes') return '"changes": [\n' + v.map((c) => { const { points, ...rest } = c; return '  ' + one(rest).slice(0, -1) + ', "points": [\n' + points.map((p) => '    ' + one(p)).join(',\n') + '\n  ]}'; }).join(',\n') + '\n]' + end;
    if (k === 'repos') return '"repos": [\n' + v.map((c) => { const { events, ...rest } = c; return '  ' + one(rest).slice(0, -1) + ', "events": [' + (events.length ? '\n' + events.map((p) => '    ' + one(p)).join(',\n') + '\n  ' : '') + ']}'; }).join(',\n') + '\n]' + end;
    if (k === 'protocols') return '"protocols": [\n' + v.map((c) => { const { figures, ...rest } = c; return '  ' + one(rest).slice(0, -1) + ', "figures": [' + (figures.length ? '\n' + figures.map((p) => '    ' + one(p)).join(',\n') + '\n  ' : '') + ']}'; }).join(',\n') + '\n]' + end;
    if (Array.isArray(v)) return one(k) + ': [' + (v.length ? '\n' + v.map((x) => '  ' + one(x)).join(',\n') + '\n' : '') + ']' + end;
    return one(k) + ': ' + one(v) + end;
  }).join('') + '}\n';
}
