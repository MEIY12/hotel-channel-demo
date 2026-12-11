'use client';

import SetfMobileApp from '@/components/setf/SetfMobileApp';
import { HotelPropertyEntry } from '@/types/contentful';

interface MobileViewProps {
  hotelData: HotelPropertyEntry;
}

export default function MobileView({ hotelData }: MobileViewProps) {
  return <SetfMobileApp hotelData={hotelData} />;
}