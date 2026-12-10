// supabase/functions/coach/profile.ts
// Turning whatever the app has into a small, clamped profile the model can trust.
//
// Two sources, in order:
//   1. member_profile — written once by the app and refreshed whenever the plan changes.
//   2. pump_backups  — the optional cloud copy of the phone's localStorage.
//
// The app's own blob shape is fixed in the bundle (v29-5.js): { sex, age, w, h, act, goal, n, T, plan }
// and the weight log lives under its own key, gymawi_w. Both are parsed defensively here,
// because a missing or half-written blob must never break a chat.

export type Profile = {
  sex?: 'm' | 'f' | null;
  age?: number | null;
  height_cm?: number | null;
  weight_kg?: number | null;
  goal?: 'cut' | 'keep' | 'bulk' | null;
  activity?: string | null;
  level?: string | null;
  days?: number | null;
  injuries?: string | null;
  targets?: { cal?: number; pro?: number; carb?: number; fat?: number } | null;
  weights?: [string, number][] | null;
};

export function num(v: unknown, lo: number, hi: number): number | null {
  const n = typeof v === 'string' ? Number(v.replace(',', '.')) : Number(v);
  return Number.isFinite(n) && n >= lo && n <= hi ? n : null;
}

function actLabel(a: unknown): string | null {
  switch (String(a)) {
    case '1.375': return 'تمرين 1-3 أيام';
    case '1.55': return 'تمرين 4-5 أيام';
    case '1.725': return 'تمرين يومي ومجهود';
    case '1.2': return 'شبه خامل';
    default: return typeof a === 'string' ? a.slice(0, 40) : null;
  }
}

function parseMaybe(v: unknown): any {
  if (typeof v === 'string') {
    try { return JSON.parse(v); } catch { return null; }
  }
  return v ?? null;
}

/** pull [date, kg] pairs out of whatever the weight log looks like */
export function weightsFrom(raw: any): [string, number][] {
  const out: [string, number][] = [];
  const push = (d: any, w: any) => {
    const n = num(w, 30, 300);
    if (n) out.push([String(d ?? '').slice(0, 10), n]);
  };
  const walk = (v: any, depth = 0) => {
    if (depth > 4 || v == null) return;
    if (Array.isArray(v)) {
      if (v.length >= 2 && typeof v[1] !== 'object' && num(v[1], 30, 300)) { push(v[0], v[1]); return; }
      for (const x of v) walk(x, depth + 1);
      return;
    }
    if (typeof v === 'object') {
      const w = v.w ?? v.kg ?? v.weight ?? v.value;
      if (w !== undefined) push(v.d ?? v.date ?? v.day ?? v.t ?? v.ts, w);
      else for (const k of Object.keys(v)) walk(v[k], depth + 1);
    }
  };
  walk(raw);
  return out.slice(-10);
}

/** clamp anything the app sends before it becomes a stored profile */
export function sanitizeProfile(raw: any): Profile | null {
  if (!raw || typeof raw !== 'object') return null;
  const p: Profile = {};
  if (raw.sex === 'm' || raw.sex === 'f') p.sex = raw.sex;
  p.age = num(raw.age, 13, 90);
  p.height_cm = num(raw.height_cm ?? raw.h, 120, 230);
  p.weight_kg = num(raw.weight_kg ?? raw.w, 30, 300);
  if (raw.goal === 'cut' || raw.goal === 'keep' || raw.goal === 'bulk') p.goal = raw.goal;
  if (typeof raw.activity === 'string') p.activity = raw.activity.slice(0, 40);
  if (typeof raw.level === 'string') p.level = raw.level.slice(0, 20);
  p.days = num(raw.days, 1, 7);
  if (typeof raw.injuries === 'string') p.injuries = raw.injuries.slice(0, 300);
  const tg = raw.targets ?? raw.T; // the app calls it T in its own blob
  if (tg && typeof tg === 'object') {
    const t: any = {};
    const cal = num(tg.cal, 800, 6000);
    const pro = num(tg.pro, 0, 400);
    const carb = num(tg.carb, 0, 900);
    const fat = num(tg.fat, 0, 300);
    if (cal) t.cal = Math.round(cal);
    if (pro) t.pro = Math.round(pro);
    if (carb) t.carb = Math.round(carb);
    if (fat) t.fat = Math.round(fat);
    if (Object.keys(t).length) p.targets = t;
  }
  if (Array.isArray(raw.weights)) {
    p.weights = raw.weights
      .slice(-10)
      .map((x: any) => (Array.isArray(x) ? [String(x[0] || '').slice(0, 10), num(x[1], 30, 300)] : null))
      .filter((x: any) => x && x[1]) as [string, number][];
  }
  // a profile of nothing but nulls is not a profile
  for (const k of Object.keys(p) as (keyof Profile)[]) {
    if (p[k] === null || p[k] === undefined) delete p[k];
  }
  return Object.keys(p).length ? p : null;
}

/** best-effort read of the optional cloud backup (pump_backups.data holds JSON strings) */
export function profileFromBackup(data: any): Profile | null {
  const g = parseMaybe(data?.gymawi);
  if (!g || typeof g !== 'object') return null;
  const w = weightsFrom(parseMaybe(data?.gymawi_w));
  const last = w.length ? w[w.length - 1][1] : null;
  return sanitizeProfile({
    sex: g.sex,
    age: g.age,
    height_cm: g.h ?? g.ht,
    weight_kg: last ?? g.w ?? g.wt,
    goal: g.goal,
    activity: actLabel(g.act),
    days: g.days,
    injuries: g.inj,
    targets: g.T,
    weights: w,
  });
}
