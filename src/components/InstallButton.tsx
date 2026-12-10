import { Download } from "lucide-react";
import { useEffect, useState } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

type NavigatorWithStandalone = Navigator & { standalone?: boolean };

// Capture the prompt as early as possible, even before the button mounts.
let savedPrompt: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    savedPrompt = event as InstallPromptEvent;
    listeners.forEach((l) => l());
  });
}

export function InstallButton() {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(savedPrompt);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const standaloneQuery = window.matchMedia("(display-mode: standalone)");
    const updateInstalled = () =>
      setInstalled(standaloneQuery.matches || Boolean((navigator as NavigatorWithStandalone).standalone));
    const sync = () => setPromptEvent(savedPrompt);
    const onInstalled = () => {
      savedPrompt = null;
      setInstalled(true);
      setPromptEvent(null);
    };
    updateInstalled();
    sync();
    listeners.add(sync);
    window.addEventListener("appinstalled", onInstalled);
    standaloneQuery.addEventListener("change", updateInstalled);
    return () => {
      listeners.delete(sync);
      window.removeEventListener("appinstalled", onInstalled);
      standaloneQuery.removeEventListener("change", updateInstalled);
    };
  }, []);

  if (installed) return null;

  const install = async () => {
    const available = promptEvent ?? savedPrompt;
    if (!available) return;
    try {
      await available.prompt();
      const choice = await available.userChoice;
      // A prompt event can only be used once.
      savedPrompt = null;
      setPromptEvent(null);
      if (choice.outcome === "accepted") setInstalled(true);
    } catch {
      /* unsupported: do nothing */
    }
  };

  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={() => void install()}
        className="flex w-full items-center justify-center gap-3 rounded-2xl border border-primary/20 bg-card-soft py-4 font-display text-lg text-primary-deep shadow-soft transition active:scale-[.98]"
      >
        <Download aria-hidden /> تثبيت التطبيق
      </button>
    </div>
  );
}
