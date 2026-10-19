'use client';

import { ContentfulLivePreview } from '@contentful/live-preview';

let initialized = false;

export function isContentfulPreviewEnabled(): boolean {
  return process.env.NEXT_PUBLIC_CONTENTFUL_PREVIEW === 'true';
}

/** Must run before any `useContentfulLiveUpdates` hook (including on first paint after refresh). */
export function initContentfulPreview(): void {
  if (initialized || typeof window === 'undefined' || !isContentfulPreviewEnabled()) {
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
