import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronRight, ChevronLeft, Sunrise, Sun, CloudSun, Sunset, Moon, MoonStar, Landmark, CalendarDays } from "lucide-react";
import { Footer, Page, useNow } from "@/components/AppShell";
import { InstallButton } from "@/components/InstallButton";
import { PRAYERS, getTimes, format12, adhanStatus, countdown, gregorian, hijri, weekday, type PrayerKey } from "@/lib/prayer";
import heroBg from "@/assets/shahir-dusk-2.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "مواقيت الأذان والإقامة بمدينة شحير وضواحيها" },
      { name: "description", content: "مواقيت الصلاة اليومية لمدينة شحير وضواحيها مع عداد الصلاة القادمة وأوقات الإقامة في المساجد." },
      { property: "og:title", content: "مواقيت الأذان والإقامة بمدينة شحير" },
      { property: "og:description", content: "مواقيت الصلاة اليومية لمدينة شحير وضواحيها." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ICONS: Record<PrayerKey, typeof Sun> = { fajr: MoonStar, sunrise: Sunrise, dhuhr: Sun, asr: CloudSun, maghrib: Sunset, isha: Moon };

function Index() {
  const now = useNow();
  const [offset, setOffset] = useState(0);
  const base = now ?? new Date(2026, 0, 1);
  const day = new Date(base.getFullYear(), base.getMonth(), base.getDate() + offset);
  const times = getTimes(day);
  const next = now ? adhanStatus(now) : null;
  const isToday = offset === 0;
  const clock = now ? format12(`${now.getHours()}:${now.getMinutes()}`) : null;

  return (
    <Page>
      <header className="bg-hero animate-rise relative overflow-hidden rounded-3xl p-5 text-primary-foreground shadow-soft">
        <img src={heroBg.url} alt="" aria-hidden className="absolute inset-0 size-full object-cover opacity-75" />
        <div className="title-photo-overlay absolute inset-0" />
        <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl leading-tight">
              مواقيت الأذان والإقامة
              <span className="mt-1 block text-lg opacity-90">بمدينة شحير وضواحيها</span>
            </h1>
          </div>
          <div className="rounded-2xl bg-primary-foreground/10 px-3 py-2 text-center">
            <div className="text-xl font-extrabold tabular-nums">
              <span dir="ltr">{now && clock ? `${clock.time}:${String(now.getSeconds()).padStart(2, "0")}` : "--:--"}</span>
              {clock && <span className="mr-1 text-sm">{clock.period}</span>}
            </div>
          </div>
        </div>
        {now && next && (
          <div className="mt-5 rounded-2xl bg-primary-foreground/10 p-4 text-center">
            <p className="font-display text-lg">{next.due ? `صلاة ${next.name}` : `الوقت المتبقي لصلاة ${next.name}`}</p>
            {next.due ? <p role="status" className="animate-adhan mt-1 font-display text-2xl">حان وقت الأذان</p> : <p className="mt-1 text-3xl font-extrabold tabular-nums" dir="ltr">{countdown(next.at.getTime() - now.getTime())}</p>}
          </div>
        )}
        </div>
      </header>

      <section className="mt-4 flex items-center justify-between gap-2 rounded-2xl border bg-card p-2 shadow-soft">
        <button aria-label="اليوم السابق" onClick={() => setOffset((o) => o - 1)} className="grid size-11 place-items-center rounded-xl bg-secondary text-secondary-foreground active:scale-95">
          <ChevronRight />
        </button>
        <div className="text-center">
          <p className="flex items-center justify-center gap-1 font-bold text-primary"><CalendarDays className="size-4" />{now ? weekday(day) : "…"}</p>
          <p className="text-sm">{now ? gregorian(day) : ""}</p>
          <p className="text-xs text-muted-foreground">{now ? hijri(day) : ""}</p>
        </div>
        <button aria-label="اليوم التالي" onClick={() => setOffset((o) => o + 1)} className="grid size-11 place-items-center rounded-xl bg-secondary text-secondary-foreground active:scale-95">
          <ChevronLeft />
        </button>
      </section>
      {!isToday && (
        <button onClick={() => setOffset(0)} className="mx-auto mt-2 block text-sm font-bold text-primary underline">العودة إلى اليوم</button>
      )}

      <h2 className="mt-6 mb-3 font-display text-lg text-primary-deep">مواقيت الأذان</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {PRAYERS.map((p, i) => {
          const Icon = ICONS[p.key];
          const f = format12(times[p.key]);
          const active = isToday && next?.key === p.key && next.at.getDate() === day.getDate();
          return (
            <div key={p.key} style={{ animationDelay: `${i * 50}ms` }}
              className={`animate-rise rounded-2xl border p-4 shadow-soft transition ${active ? "bg-hero text-primary-foreground ring-2 ring-accent" : "bg-card-soft"}`}>
              <div className="flex items-center justify-between">
                <span className="font-bold">{p.name}</span>
                <Icon className={`size-5 ${active ? "" : "text-primary"}`} />
              </div>
              <p className="mt-3 text-3xl font-extrabold tabular-nums">
                {f.time}<span className="mr-1 text-sm font-medium opacity-75">{f.period}</span>
              </p>
              {active && <p className="mt-1 text-xs">القادمة</p>}
            </div>
          );
        })}
      </div>

      <Link to="/mosques" className="bg-hero mt-6 flex items-center justify-center gap-3 rounded-2xl py-4 font-display text-lg text-primary-foreground shadow-soft active:scale-[.98]">
        <Landmark /> أوقات الإقامة في المساجد
      </Link>
      <InstallButton />
      <Footer />
    </Page>
  );
}
