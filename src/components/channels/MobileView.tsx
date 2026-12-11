'use client';

import SetfCorporateHome from '@/components/setf/SetfCorporateHome';
import { HotelPropertyEntry } from '@/types/contentful';

/** Phone screen (~393px) ≈ 1200px corporate layout × scale */
const CORPORATE_ARTBOARD_WIDTH = 1200;
const PHONE_SCALE = 0.328;

interface MobileViewProps {
  hotelData: HotelPropertyEntry;
}

export default function MobileView({ hotelData }: MobileViewProps) {
  return (
    <div className="-mx-5 shrink-0" style={{ width: CORPORATE_ARTBOARD_WIDTH * PHONE_SCALE }}>
      <div style={{ width: CORPORATE_ARTBOARD_WIDTH, zoom: PHONE_SCALE }}>
        <SetfCorporateHome hotelData={hotelData} stickyTopClass="top-0" />
      </div>
    </div>
  );
}