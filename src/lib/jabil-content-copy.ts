import type { HotelPropertyEntry } from '@/types/contentful';

/** Use CMS fields from the SETF Omnichannel space (no client-side copy override). */
export function resolveHotelPropertyEntry(entry: HotelPropertyEntry): HotelPropertyEntry {
  return entry;
}

/** @deprecated Jabil demo override removed — kept for import compatibility. */
export function applyJabilContentCopy(entry: HotelPropertyEntry): HotelPropertyEntry {
  return entry;
}