'use client';

import { HotelPropertyEntry, HotelPropertyFields } from '@/types/contentful';
import { useContentfulLiveUpdates } from '@contentful/live-preview/react';
import Image from 'next/image';
import Link from 'next/link';
import { contentfulImageUrl } from '@/lib/contentful-image';

interface KioskViewProps {
  hotelData: HotelPropertyEntry;
}

const FOOTER_STAT = { value: '30+', label: 'Countries worldwide' };

function AmenityCheck({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-3 text-sm text-white/85 leading-snug">
      <span
        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/35"
        aria-hidden
      >
        <svg className="h-2.5 w-2.5 text-white/90" viewBox="0 0 12 12" fill="none">
          <path
            d="M2.5 6l2.5 2.5L9.5 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>{children}</span>
    </li>
  );
}

export default function KioskView({ hotelData }: KioskViewProps) {
  const updatedData = useContentfulLiveUpdates(hotelData) as HotelPropertyEntry;
  const fields = updatedData.fields as HotelPropertyFields;

  const heroImageUrl = contentfulImageUrl(fields.heroImage?.fields?.file?.url, {
    width: 2560,
    quality: 90,
  });

  const amenities = fields.keyAmenities?.slice(0, 4) || [];

  return (
    <div className="font-inter relative min-h-[calc(100vh-3.5rem)] text-white antialiased overflow-hidden bg-[#0a1628]">
      {heroImageUrl && (
        <>
          <Image
            src={heroImageUrl}
            alt=""
            fill
            aria-hidden
            className="object-cover object-center scale-105 blur-lg opacity-60"
            priority
            quality={90}
            sizes="100vw"
          />
          <Image
            src={heroImageUrl}
            alt=""
            fill
            aria-hidden
            className="object-contain object-center opacity-90"
            priority
            quality={90}
            sizes="100vw"
          />
        </>
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/95 via-[#0a1628]/75 to-[#0a1628]/55 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/90 via-transparent to-[#0a1628]/40 pointer-events-none" />

      <div className="relative z-10 flex flex-col min-h-[calc(100vh-3.5rem)] px-8 lg:px-14 py-10 lg:py-12">
        <div className="flex-1 grid lg:grid-cols-[1fr_min(22rem,34%)] gap-10 lg:gap-14 items-start max-w-7xl">
          <div className="space-y-8 lg:space-y-10 max-w-2xl">
            <header className="space-y-4">
              <p className="text-[11px] tracking-[0.35em] uppercase text-jabil-sky">Welcome to</p>
              <p
                className="font-serif text-4xl lg:text-5xl font-semibold tracking-tight"
                data-contentful-entry-id={updatedData.sys.id}
                data-contentful-field-id="propertyName"
              >
                {fields.propertyName}
              </p>
              <p
                className="text-lg lg:text-xl italic leading-relaxed text-jabil-sky"
                data-contentful-entry-id={updatedData.sys.id}
                data-contentful-field-id="heroHeadline"
              >
                {fields.heroHeadline}
              </p>
              <div className="h-1 w-14 rounded-full bg-jabil-sky" aria-hidden />
            </header>

            <div className="space-y-5">
              <h2
                className="text-xl lg:text-2xl font-semibold text-white"
                data-contentful-entry-id={updatedData.sys.id}
                data-contentful-field-id="roomType"
              >
                {fields.roomType}
              </h2>
              <p
                className="text-sm lg:text-base text-white/75 leading-relaxed lg:leading-loose"
                data-contentful-entry-id={updatedData.sys.id}
                data-contentful-field-id="roomDescription"
              >
                {fields.roomDescription}
              </p>
            </div>

            {amenities.length > 0 && (
              <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-4 pt-1">
                {amenities.map((item) => (
                  <AmenityCheck key={item}>{item}</AmenityCheck>
                ))}
              </ul>
            )}

            <div className="pt-2 space-y-4">
              <div className="flex flex-wrap gap-4">
                <Link
                  href="https://www.jabil.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-[10rem] items-center justify-center bg-jabil-blue px-8 py-3.5 text-sm font-bold tracking-[0.12em] text-white transition-colors hover:bg-jabil-blue-dark"
                >
                  LEARN MORE
                </Link>
                <Link
                  href="https://www.jabil.com/about-us/locations.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-[10rem] items-center justify-center border border-white/50 px-8 py-3.5 text-sm font-bold tracking-[0.12em] text-white transition-colors hover:border-white hover:bg-white/5"
                >
                  VIEW SITES
                </Link>
              </div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/30">
                Touch screen to interact
              </p>
            </div>
          </div>

          <aside
            className="lg:mt-6 rounded-sm border border-white/10 bg-white/[0.07] backdrop-blur-xl backdrop-saturate-150 p-8 lg:p-9 shadow-[0_12px_48px_rgba(0,0,0,0.35),inset_0_1px_0_0_rgba(255,255,255,0.1)] border-l-4 border-l-jabil-sky"
          >
            <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-jabil-sky mb-4">
              Innovation spotlight
            </p>
            <h3 className="font-serif text-2xl text-white mb-5">Signature experience</h3>
            <p
              className="text-sm text-white/75 leading-relaxed"
              data-contentful-entry-id={updatedData.sys.id}
              data-contentful-field-id="signatureExperience"
            >
              {fields.signatureExperience}
            </p>
            <p className="mt-6 text-sm text-white/90 underline underline-offset-4 decoration-jabil-sky/80">
              Tap to explore solutions
            </p>
          </aside>
        </div>

        <footer className="mt-auto pt-10 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 max-w-7xl">
            <div className="flex items-center gap-6 shrink-0">
              <div>
                <p className="text-3xl lg:text-4xl font-light tabular-nums tracking-tight">
                  {FOOTER_STAT.value}
                </p>
                <p className="text-xs text-white/45 mt-0.5">{FOOTER_STAT.label}</p>
              </div>
              <div className="hidden sm:block h-10 w-px bg-white/20" aria-hidden />
            </div>
            <p
              className="text-sm text-white/60 leading-relaxed sm:flex-1"
              data-contentful-entry-id={updatedData.sys.id}
              data-contentful-field-id="location"
            >
              {fields.location}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
