const PROJECT_ID = "28e92c5f-450a-4038-b21f-2da145dc097b";
const HOSTING_SUFFIXES = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];

export function isPreviewHostname(hostname: string) {
  const host = hostname.toLowerCase();
  const labels = host.split(".");
  const first = labels[0] ?? "";
  const hostedPreview = HOSTING_SUFFIXES.some((suffix) => host.endsWith(suffix));

  if (hostedPreview && /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(first)) return true;
  if (hostedPreview && first === `project--${PROJECT_ID}-dev`) return true;
  if (
    hostedPreview &&
    labels.length === 4 &&
    /^live--[0-9a-f-]{36}(?:-thr_[a-z0-9]+)?$/.test(first)
  ) return true;
  if (host === "lovableproject.com" || host.endsWith(".lovableproject.com")) return true;
  if (host === "lovableproject-dev.com" || host.endsWith(".lovableproject-dev.com")) return true;
  return host === "beta.lovable.dev" || host.endsWith(".beta.lovable.dev");
}

export function canRegisterOfflineApp(environment: {
  production: boolean;
  hostname: string;
  framed: boolean;
  search: string;
}) {
  return environment.production &&
    !environment.framed &&
    !isPreviewHostname(environment.hostname) &&
    new URLSearchParams(environment.search).get("sw") !== "off";
}
