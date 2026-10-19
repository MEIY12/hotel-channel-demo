/** Build a Contentful Images API URL sized for sharp display on large screens. */
export function contentfulImageUrl(
  fileUrl: string | undefined,
  options: { width?: number; quality?: number; format?: 'webp' | 'jpg' | 'png' } = {}
): string | null {
  if (!fileUrl) return null;

  const { width = 2560, quality = 90, format = 'webp' } = options;
  const base = fileUrl.startsWith('http') ? fileUrl : `https:${fileUrl}`;
  const url = new URL(base);

  url.searchParams.set('w', String(width));
  url.searchParams.set('q', String(quality));
  url.searchParams.set('fm', format);

  return url.toString();
}
