import data from "@/data/prayer-times.json";

export type PrayerKey = "fajr" | "sunrise" | "dhuhr" | "asr" | "maghrib" | "isha";
export const PRAYERS: { key: PrayerKey; name: string }[] = [
  { key: "fajr", name: "الفجر" },
  { key: "sunrise", name: "الشروق" },
  { key: "dhuhr", name: "الظهر" },
  { key: "asr", name: "العصر" },
  { key: "maghrib", name: "المغرب" },
  { key: "isha", name: "العشاء" },
];

const table = data as Record<string, Record<string, string[]>>;

/** مواقيت يوم من جدول شحير (HH:MM بنظام 24 ساعة). 29 فبراير يأخذ مواقيت 28 فبراير. */
export function getTimes(date: Date): Record<PrayerKey, string> {
  const month = table[String(date.getMonth() + 1)] ?? {};
  const row = month[String(date.getDate())] ?? month["28"] ?? [];
  const keys = PRAYERS.map((p) => p.key);
  return Object.fromEntries(keys.map((k, i) => [k, row[i] ?? "00:00"])) as Record<PrayerKey, string>;
}

export function addMinutes(hhmm: string, mins: number): string {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  const t = (h * 60 + m + mins + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}

export function format12(hhmm: string): { time: string; period: string } {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return { time: `${h12}:${String(m).padStart(2, "0")}`, period: h < 12 ? "ص" : "م" };
}

export function minutesLabel(n: number): string {
  if (n === 1) return "دقيقة";
  if (n === 2) return "دقيقتين";
  return n >= 3 && n <= 10 ? `${n} دقائق` : `${n} دقيقة`;
}

export function atTime(date: Date, hhmm: string): Date {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  const d = new Date(date);
  d.setHours(h, m, 0, 0);
  return d;
}

/** Advance through today's iqama/prayer/end phases, then target tomorrow. */
export function iqamaRemaining(now: Date, key: Exclude<PrayerKey, "sunrise">, offset: number) {
  const today = atTime(now, addMinutes(getTimes(now)[key], offset));
  const elapsed = now.getTime() - today.getTime();
  if (elapsed >= 0 && elapsed < 60_000) {
    return { due: true, remainingMs: 0, phase: "iqama" as const };
  }
  if (elapsed >= 60_000 && elapsed < 16 * 60_000) {
    return { due: false, remainingMs: 0, phase: "prayer" as const };
  }
  if (elapsed >= 16 * 60_000 && elapsed < 31 * 60_000) {
    return { due: false, remainingMs: 0, phase: "ended" as const };
  }
  if (elapsed < 0) {
    return { due: false, remainingMs: -elapsed };
  }
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const next = atTime(tomorrow, addMinutes(getTimes(tomorrow)[key], offset));
  return { due: false, remainingMs: next.getTime() - now.getTime() };
}

/** Keep the current adhan visible for two minutes before advancing. */
export function adhanStatus(now: Date) {
  for (const p of PRAYERS) {
    if (p.key === "sunrise") continue;
    const at = atTime(now, getTimes(now)[p.key]);
    const elapsed = now.getTime() - at.getTime();
    if (elapsed >= 0 && elapsed < 120_000) return { ...p, at, due: true };
  }
  return { ...nextPrayer(now), due: false };
}

/** الصلاة القادمة (بدون الشروق) انطلاقًا من اللحظة الحالية. */
export function nextPrayer(now: Date): { key: PrayerKey; name: string; at: Date } {
  for (let offset = 0; offset < 2; offset++) {
    const day = new Date(now);
    day.setDate(day.getDate() + offset);
    const times = getTimes(day);
    for (const p of PRAYERS) {
      if (p.key === "sunrise") continue;
      const at = atTime(day, times[p.key]);
      if (at > now) return { ...p, at };
    }
  }
  const t = getTimes(now);
  return { key: "fajr", name: "الفجر", at: atTime(now, t.fajr) };
}

export const gregorian = (d: Date) =>
  new Intl.DateTimeFormat("ar-EG-u-nu-latn", { day: "numeric", month: "long", year: "numeric" }).format(d) + "م";
export const hijri = (d: Date) =>
  new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "long", year: "numeric" })
    .format(d).replace(/\s?هـ$/, "") + " هـ";
export const weekday = (d: Date) => new Intl.DateTimeFormat("ar", { weekday: "long" }).format(d);

export function countdown(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
}
