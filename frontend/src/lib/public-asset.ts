/** Resolve public media without escaping or duplicating the deployment folder. */
export function resolvePublicAsset(
  asset: string,
  base = import.meta.env.BASE_URL,
  location = typeof window === "undefined" ? undefined : window.location,
): string {
  if (/^(?:data:|blob:)/i.test(asset)) return asset;
  let path = asset;
  if (/^(?:https?:)?\/\//i.test(asset)) {
    if (!location) return asset;
    const url = new URL(asset, location.origin);
    if (url.origin !== location.origin) return asset;
    path = `${url.pathname}${url.search}${url.hash}`;
  }
  // Also protect a root-based build uploaded to the clinic's subdirectory.
  const deploymentBase = location?.pathname.match(/^\/laser-treatments(?:\/|$)/)
    ? "/laser-treatments/"
    : `/${base.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");
  if (deploymentBase !== "/" && path.startsWith(deploymentBase)) return path;
  return `${deploymentBase}${path.replace(/^\/+/, "")}`;
}