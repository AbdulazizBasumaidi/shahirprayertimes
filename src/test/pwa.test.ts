import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { canRegisterOfflineApp, isPreviewHostname } from "@/lib/pwa-guards";

const production = { production: true, framed: false, search: "" };

describe("app manifest", () => {
  it("uses the requested name, standalone display, and required icon sizes", () => {
    const manifest = JSON.parse(readFileSync("public/manifest.json", "utf8")) as {
      name: string;
      display: string;
      start_url: string;
      icons: { sizes: string }[];
    };
    expect(manifest.name).toBe("مواقيت الأذان والإقامة لمساجد مدينة شحير وضواحيها");
    expect(manifest.display).toBe("standalone");
    expect(manifest.start_url).toBe("/");
    expect(manifest.icons.map((icon) => icon.sizes)).toEqual(["192x192", "512x512"]);
  });
});

describe("offline app registration", () => {
  it("allows the published site and custom domains", () => {
    expect(canRegisterOfflineApp({ ...production, hostname: "shahirprayertimes.lovable.app" })).toBe(true);
    expect(canRegisterOfflineApp({ ...production, hostname: "prayer.example.com" })).toBe(true);
  });

  it("recognizes main, draft, commit, branded, and development previews", () => {
    const id = "28e92c5f-450a-4038-b21f-2da145dc097b";
    const hosts = [
      `id-preview--${id}.lovable.app`,
      `id-preview-6--${id}.lovable.app`,
      `id-preview-abcdef1234--${id}.lovable.app`,
      `preview-2--shahirprayertimes.lovable.app`,
      `live--${id}.workspace.lovable.app`,
      `live--${id}-thr_abc123.workspace.lovable.app`,
      `project--${id}-dev.lovable.app`,
      "anything.lovableproject.com",
      "anything.lovableproject-dev.com",
      "beta.lovable.dev",
    ];
    expect(hosts.map(isPreviewHostname)).toEqual(hosts.map(() => true));
  });

  it("never registers in development, an iframe, or with the kill switch", () => {
    expect(canRegisterOfflineApp({ ...production, production: false, hostname: "localhost" })).toBe(false);
    expect(canRegisterOfflineApp({ ...production, framed: true, hostname: "prayer.example.com" })).toBe(false);
    expect(canRegisterOfflineApp({ ...production, search: "?sw=off", hostname: "prayer.example.com" })).toBe(false);
  });
});
