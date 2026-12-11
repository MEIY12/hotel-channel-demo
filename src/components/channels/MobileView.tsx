'use client';

import { useEffect, useRef, useState } from 'react';
import LuxuryView from '@/components/channels/LuxuryView';
import { SetfPresentationProvider } from '@/components/setf/SetfPresentationContext';
import { HotelPropertyEntry } from '@/types/contentful';

/** Corporate brand artboard (matches SetfCorporateHome max width). */
const CORPORATE_ARTBOARD_WIDTH = 1200;

interface MobileViewProps {
  hotelData: HotelPropertyEntry;
}

export default function MobileView({ hotelData }: MobileViewProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.328);
  const [scaledHeight, setScaledHeight] = useState(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    const sync = () => {
      const width = viewport.clientWidth;
      const nextScale = width > 0 ? width / CORPORATE_ARTBOARD_WIDTH : 0.328;
      setScale(nextScale);
      setScaledHeight(content.offsetHeight * nextScale);
    };

    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(viewport);
    ro.observe(content);
    return () => ro.disconnect();
  }, [hotelData]);

  return (
    <div
      ref={viewportRef}
      className="-mx-5 w-[calc(100%+2.5rem)] shrink-0 overflow-hidden"
      style={{ height: scaledHeight || undefined }}
    >
      <div
        ref={contentRef}
        className="origin-top-left"
        style={{
          width: CORPORATE_ARTBOARD_WIDTH,
          transform: `scale(${scale})`,
        }}
      >
        <SetfPresentationProvider offerImageMode="fit">
          <LuxuryView hotelData={hotelData} />
        </SetfPresentationProvider>
      </div>
    </div>
  );
}