import { Facebook, Instagram } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import whatsappAsset from "@/assets/whatsapp.svg";


function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block w-5 h-5 bg-primary-foreground ${className ?? ""}`}
      style={{
        maskImage: `url("${whatsappAsset}")`,
        WebkitMaskImage: `url("${whatsappAsset}")`,
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
        maskSize: "contain",
        WebkitMaskSize: "contain",
      }}
    />
  );
}


export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

export function Footer() {
  return (
    <footer className="mt-10 pb-6 text-center text-xs text-muted-foreground">
      <div className="mx-auto mb-3 h-px w-24 bg-border" />
      برمجة <span className="font-bold text-primary">عبدالرحمن بن جوهر</span>
      <span className="mx-2">•</span>
      للتواصل: <a href="tel:782775525" className="font-bold text-primary" dir="ltr">782775525</a>
      <div className="mt-3 flex justify-center gap-3">
        {SOCIAL.map(({ label, href, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
            className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft active:scale-95">
            <Icon className="size-5" />
          </a>
        ))}
      </div>
    </footer>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return <div className="mx-auto min-h-screen max-w-2xl px-4 pt-4">{children}</div>;
}

const SOCIAL = [
  { label: "واتساب", href: "https://wa.me/967782775525", Icon: WhatsAppIcon },
  { label: "فيسبوك", href: "https://www.facebook.com/profile.php?id=100070742439038&mibextid=ZbWKwL", Icon: Facebook },
  { label: "انستقرام", href: "https://www.instagram.com/abdoaljohry?bqrl=MTZmdnh5c2IzbGhnaA==", Icon: Instagram },
];
