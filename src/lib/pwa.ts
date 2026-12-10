import { Capacitor } from "@capacitor/core";
import { registerSW } from "virtual:pwa-register";
import { canRegisterOfflineApp } from "./pwa-guards";

async function unregisterAppWorkers() {
  if (!("serviceWorker" in navigator)) return;
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.allSettled(registrations.map(async (registration) => {
    const worker = registration.active ?? registration.waiting ?? registration.installing;
    if (worker && new URL(worker.scriptURL).pathname === "/sw.js") await registration.unregister();
  }));
}

async function warmOfflinePages(registration?: ServiceWorkerRegistration) {
  if (!("caches" in window)) return;
  const scope = registration?.scope ?? `${window.location.origin}/`;
  const cache = await caches.open(`workbox-runtime-${scope}`);
  const pages = [...new Set(["/", "/mosques", window.location.pathname])];
  await Promise.allSettled(pages.map(async (page) => {
    const response = await fetch(page, { cache: "reload" });
    if (response.ok) await cache.put(page, response);
  }));
}

export function setupOfflineApp() {
  if (Capacitor.isNativePlatform()) return;
  const allowed = canRegisterOfflineApp({
    production: import.meta.env.PROD,
    hostname: window.location.hostname,
    framed: window.self !== window.top,
    search: window.location.search,
  });
  if (!allowed) {
    void unregisterAppWorkers();
    return;
  }

  let registration: ServiceWorkerRegistration | undefined;
  const updateSW = registerSW({
    immediate: true,
    onRegisteredSW(_workerUrl, currentRegistration) {
      registration = currentRegistration;
      void warmOfflinePages(registration);
    },
  });
  const onOnline = () => {
    void updateSW().finally(() => warmOfflinePages(registration));
  };
  window.addEventListener("online", onOnline);
  return () => window.removeEventListener("online", onOnline);
}
