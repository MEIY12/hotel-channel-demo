import { createClient, type Entry, type EntrySkeletonType } from 'contentful';
import {
  DEFAULT_HOTEL_PROPERTY_ENTRY_ID,
  shouldUseContentfulPreviewApi,
} from '@/lib/contentful-config';
import { resolveHotelPropertyEntry } from '@/lib/jabil-content-copy';
import type { HotelPropertyEntry, HotelPropertyFields } from '@/types/contentful';

interface HotelPropertySkeleton extends EntrySkeletonType {
  contentTypeId: 'hotelProperty';
  fields: HotelPropertyFields;
}

function toHotelPropertyEntry(entry: Entry<HotelPropertySkeleton>): HotelPropertyEntry {
  return resolveHotelPropertyEntry(entry as unknown as HotelPropertyEntry);
}

const previewApi = shouldUseContentfulPreviewApi();

const contentfulClient = createClient({
  space: process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID!,
  accessToken: previewApi
    ? process.env.NEXT_PUBLIC_CONTENTFUL_PREVIEW_TOKEN!
    : process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN!,
  environment: process.env.NEXT_PUBLIC_CONTENTFUL_ENVIRONMENT || 'master',
  host: previewApi ? 'preview.contentful.com' : 'cdn.contentful.com',
});

async function fetchHotelEntryById(entryId: string): Promise<HotelPropertyEntry | null> {
  const entry = await contentfulClient.getEntry<HotelPropertySkeleton>(entryId);
  const ctId = entry.sys.contentType.sys.id;
  if (ctId !== 'hotelProperty') {
    console.warn(
      `getHotelProperty: entry ${entryId} is content type "${ctId}", expected "hotelProperty"`
    );
    return null;
  }
  return toHotelPropertyEntry(entry);
}

export async function getHotelProperty(
  entryId?: string
): Promise<HotelPropertyEntry | null> {
  try {
    if (entryId) {
      return await fetchHotelEntryById(entryId);
    }

    const pinned = await fetchHotelEntryById(DEFAULT_HOTEL_PROPERTY_ENTRY_ID);
    if (pinned) {
      return pinned;
    }

    const defaultEntries = await contentfulClient.getEntries<HotelPropertySkeleton>({
      content_type: 'hotelProperty',
      order: ['-sys.createdAt'],
      limit: 1,
      // @ts-expect-error CDA supports fields.defaultProperty
      'fields.defaultProperty': true,
    });

    if (defaultEntries.items.length > 0) {
      return toHotelPropertyEntry(defaultEntries.items[0]);
    }

    const entries = await contentfulClient.getEntries<HotelPropertySkeleton>({
      content_type: 'hotelProperty',
      limit: 1,
    });

    return entries.items[0] ? toHotelPropertyEntry(entries.items[0]) : null;
  } catch (error) {
    console.error('Error fetching hotel property:', error);
    return null;
  }
}