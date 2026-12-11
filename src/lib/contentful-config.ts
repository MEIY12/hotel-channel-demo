/** SETF Omnichannel space — same entry the Vercel demo uses (images.ctfassets.net/efbak8cbxpwu/...). */
export const DEFAULT_HOTEL_PROPERTY_ENTRY_ID =
  process.env.NEXT_PUBLIC_CONTENTFUL_DEFAULT_ENTRY_ID ?? 'HIEwPR99qlEPlqCotuTNR';

export const CONTENTFUL_SPACE_ID = process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID ?? '';

export function hasPreviewAccessToken(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_CONTENTFUL_PREVIEW_TOKEN?.trim());
}

/** Server-side: only use Preview API when explicitly enabled and a preview token exists. */
export function shouldUseContentfulPreviewApi(): boolean {
  return (
    process.env.CONTENTFUL_USE_PREVIEW_API === 'true' &&
    hasPreviewAccessToken() &&
    Boolean(CONTENTFUL_SPACE_ID)
  );
}

/** Client: live preview + inspector only when env flag is on and URL has ?preview=1 */
export function isLivePreviewActive(previewQueryParam: string | null | undefined): boolean {
  if (process.env.NEXT_PUBLIC_CONTENTFUL_PREVIEW !== 'true') {
    return false;
  }
  if (!hasPreviewAccessToken()) {
    return false;
  }
  if (previewQueryParam !== undefined) {
    return previewQueryParam === '1';
  }
  if (typeof window !== 'undefined') {
    return new URLSearchParams(window.location.search).get('preview') === '1';
  }
  return false;
}