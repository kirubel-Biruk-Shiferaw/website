// Prefix an internal path with the site's base path (e.g. "/website/").
export function url(path: string): string {
  if (/^(https?:|mailto:)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
