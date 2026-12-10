import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Landmark, ArrowRight } from "lucide-react";
import { Footer, Page } from "@/components/AppShell";
import { MOSQUES } from "@/data/mosques";

export const Route = createFileRoute("/mosques/")({
  head: () => ({
    meta: [
      { title: "أوقات الإقامة في مساجد شحير" },
      { name: "description", content: "ابحث عن مسجدك في شحير وضواحيها واعرف أوقات الإقامة اليومية." },
      { property: "og:title", content: "أوقات الإقامة في مساجد شحير" },
      { property: "og:description", content: "أوقات الإقامة لمساجد وجوامع شحير وضواحيها." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Mosques,
});

const norm = (s: string) => s.replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim();

function Mosques() {
  const [q, setQ] = useState("");
  const list = MOSQUES.filter((m) => norm(m.name).includes(norm(q)));
  return (
    <Page>
      <header className="bg-hero rounded-3xl p-5 text-primary-foreground shadow-soft">
        <Link to="/" className="inline-flex items-center gap-1 text-sm opacity-90"><ArrowRight className="size-4" />الرئيسية</Link>
        <h1 className="mt-2 font-display text-2xl">أوقات الإقامة في المساجد</h1>
        <label className="mt-4 flex items-center gap-2 rounded-2xl bg-card px-4 py-3 text-foreground">
          <Search className="size-5 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن اسم المسجد أو الجامع"
            className="w-full bg-transparent outline-none placeholder:text-muted-foreground" />
        </label>
      </header>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {list.map((m, i) => (
          <Link key={m.id} to="/mosques/$id" params={{ id: m.id }} style={{ animationDelay: `${i * 25}ms` }}
            className="animate-rise flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl border bg-card-soft p-3 text-center shadow-soft active:scale-95">
            {m.image ? <img src={m.image} alt={m.name} loading="lazy" className="size-14 rounded-2xl object-cover shadow-sm" /> : <span className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground"><Landmark className="size-7" /></span>}
            <span className="font-bold leading-snug">{m.name}</span>
          </Link>
        ))}
      </div>
      {list.length === 0 && <p className="mt-10 text-center text-muted-foreground">لا توجد نتائج</p>}
      <Footer />
    </Page>
  );
}
