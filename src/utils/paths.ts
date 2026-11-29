const basePath = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function withBase(path: string): string {
  return `${basePath}${path.replace(/^\/+/, '')}`;
}

export function withLocale(path: string, locale: 'en-US' | 'th'): string {
  return withBase(locale === 'th' ? `/th${path === '/' ? '/' : path}` : path);
}
