'use client';

import { ContentfulLivePreview } from '@contentful/live-preview';
import { isLivePreviewActive } from '@/lib/contentful-config';

let initialized = false;

export function isContentfulPreviewEnabled(previewQueryParam?: string | null): boolean {
  return isLivePreviewActive(previewQueryParam);
}

/** Must run before any `useContentfulLiveUpdates` hook (including on first paint after refresh). */
export function initContentfulPreview(): void {
  if (initialized || typeof window === 'undefined') {
    return;
  }
  if (!isLivePreviewActive(null)) {
    return;
  }
  ContentfulLivePreview.init({
    locale: 'en-US',
    enableInspectorMode: true,
    enableLiveUpdates: true,
  });
  initialized = true;
}

initContentfulPreview();