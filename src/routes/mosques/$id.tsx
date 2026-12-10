import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Landmark, Home } from "lucide-react";
import { Footer, Page, useNow } from "@/components/AppShell";
import { MOSQUES, type Offsets } from "@/data/mosques";
import { getTimes, addMinutes, iqamaRemaining, countdown, format12, minutesLabel, gregorian, hijri, weekday } from "@/lib/prayer";

export const Route = createFileRoute("/mosques/$id")({
  loader: ({ params }) => {
    const mosque = MOSQUES.find((m) => m.id === params.id);
    if (!mosque) throw notFound();
    return { mosque };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `أوقات الإقامة - ${loaderData.mosque.name}` : "مسجد غير موجود" },
      { name: "description", content: loaderData ? `أوقات الإقامة اليومية في ${loaderData.mosque.name} بشحير.` : "" },
      { property: "og:title", content: loaderData ? `أوقات الإقامة - ${loaderData.mosque.name}` : "مسجد" },
      { property: "og:description", content: "أوقات الإقامة محسوبة من أذان اليوم." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MosquePage,
});

const ROWS: { key: keyof Offsets; name: string }[] = [
  { key: "fajr", name: "الفجر" }, { key: "dhuhr", name: "الظهر" }, { key: "asr", name: "العصر" },
  { key: "maghrib", name: "المغرب" }, { key: "isha", name: "العشاء" },
];

function MosquePage() {
  const { mosque } = Route.useLoaderData();
  const now = useNow(1000);
  const times = now ? getTimes(now) : null;
  return (
    <Page>
      <header className="bg-hero animate-rise relative overflow-hidden rounded-3xl p-5 text-center text-primary-foreground shadow-soft">
        {mosque.image && (
          <>
            <img src={mosque.image} alt="" aria-hidden className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(160deg, color-mix(in oklab, var(--primary-deep) 78%, transparent), color-mix(in oklab, var(--primary) 60%, transparent) 65%, color-mix(in oklab, var(--primary-deep) 86%, transparent))" }} />
          </>
        )}
        <div className="relative">
        <div className="flex justify-between text-sm">
          <Link to="/mosques" className="inline-flex items-center gap-1"><ArrowRight className="size-4" />المساجد</Link>
          <Link to="/" className="inline-flex items-center gap-1"><Home className="size-4" />الرئيسية</Link>
        </div>
        {mosque.image ? <img src={mosque.image} alt={mosque.name} className="mx-auto mt-3 size-20 rounded-2xl object-cover ring-2 ring-primary-foreground/40" /> : <span className="mx-auto mt-3 grid size-16 place-items-center rounded-2xl bg-primary-foreground/15"><Landmark className="size-9" /></span>}
        <h1 className="mt-3 font-display text-2xl">{mosque.name}</h1>
        {now && <p className="mt-2 text-sm opacity-90">{weekday(now)} • {gregorian(now)}<br />{hijri(now)}</p>}
        </div>
      </header>
      <div className="animate-rise mt-5 overflow-hidden rounded-2xl border bg-card shadow-soft">
        <table className="w-full table-fixed text-center" aria-label="أوقات الإقامة">
          <colgroup><col className="w-[16%]" /><col className="w-[23%]" /><col className="w-[28%]" /><col className="w-[33%]" /></colgroup>
          <thead className="bg-primary-deep text-primary-foreground">
            <tr className="text-xs font-bold sm:text-sm">
              <th scope="col" className="px-1 py-3 sm:px-3">الصلاة</th>
              <th scope="col" className="px-1 py-3 sm:px-3">وقت الإقامة</th>
              <th scope="col" className="px-1 py-3 sm:px-3">بعد الأذان</th>
              <th scope="col" className="px-1 py-3 sm:px-3">المتبقي للإقامة</th>
            </tr>
          </thead>
          <tbody>
        {ROWS.map((r) => {
          const mins = mosque.offsets[r.key];
          const iq = times ? addMinutes(times[r.key], mins) : null;
          const f = iq ? format12(iq) : null;
          const remaining = now ? iqamaRemaining(now, r.key, mins) : null;
          return (
            <tr key={r.key} className="border-t even:bg-muted">
              <th scope="row" className="px-1 py-4 text-xs font-bold text-primary sm:px-3 sm:text-base">{r.name}</th>
              <td className="px-1 py-4 sm:px-3">
                <span className="inline-flex items-baseline justify-center gap-1 whitespace-nowrap">
                  <span dir="ltr" className="text-lg font-extrabold tabular-nums sm:text-2xl">{f ? f.time : "--"}</span>
                  <span className="text-xs text-muted-foreground sm:text-sm">{f?.period}</span>
                </span>
              </td>
              <td className="px-1 py-4 text-xs leading-relaxed text-muted-foreground sm:px-3 sm:text-sm">بعد الأذان بـ{minutesLabel(mins)}</td>
              <td className="px-1 py-4 sm:px-3">
                <span role="timer" aria-label={`المتبقي لإقامة ${r.name}`} className="flex min-h-10 items-center justify-center rounded-lg bg-secondary px-1 py-2 text-xs font-bold text-secondary-foreground sm:text-base">
                  {remaining?.phase ? <span role="status">{remaining.phase === "iqama" ? "حان وقت الإقامة" : remaining.phase === "prayer" ? "حان وقت الصلاة" : "انتهى وقت الصلاة"}</span> : <span dir="ltr" className="whitespace-nowrap tabular-nums">{remaining ? countdown(remaining.remainingMs) : "--:--:--"}</span>}
                </span>
              </td>
            </tr>
          );
        })}
          </tbody>
        </table>
      </div>
      <Footer />
    </Page>
  );
}
