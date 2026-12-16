export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function normalizePathname(pathname: string): string {
  let clean = pathname.trim() || '/';
  if (clean === '/index.php') {
    return '/';
  }
  if (clean.startsWith('/index.php/')) {
    clean = clean.slice('/index.php'.length);
  }
  if (!clean.startsWith('/')) {
    clean = `/${clean}`;
  }
  if (clean !== '/' && !clean.endsWith('/')) {
    clean = `${clean}/`;
  }
  if (clean === '/home/') {
    return '/';
  }
  return clean;
}
