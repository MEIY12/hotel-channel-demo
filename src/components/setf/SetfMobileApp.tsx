'use client';

import { HotelPropertyEntry, HotelPropertyFields } from '@/types/contentful';
import Image from 'next/image';
import Link from 'next/link';
import SetfDrivenHeadline from '@/components/setf/SetfDrivenHeadline';

const QUICK_ACTIONS = [
  { label: 'Pay bill', icon: '💳' },
  { label: 'Statements', icon: '📄' },
  { label: 'Lease-end', icon: '🚗' },
  { label: 'Offers', icon: '✨' },
];

interface SetfMobileAppProps {
  hotelData: HotelPropertyEntry;
}

export default function SetfMobileApp({ hotelData }: SetfMobileAppProps) {
  const fields = hotelData.fields as HotelPropertyFields;
  const entryId = hotelData.sys.id;

  const heroImageUrl = fields.heroImage?.fields?.file?.url
    ? `https:${fields.heroImage.fields.file.url}?w=800&h=600&fit=fill`
    : null;

  const offerCards = fields.roomImages?.slice(0, 3) ?? [];

  return (
    <div className="font-inter bg-[#f5f5f5] text-[#222] -mx-5 min-h-0">
      <header className="sticky top-0 z-30 bg-white border-b border-[#e8e8e8] px-4 h-11 flex items-center justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/setf/setf-logo-fullcolor-2.svg" alt="SETF" className="h-5" />
        <Link href="https://www.setf.com/" className="text-[10px] font-bold text-setf-red uppercase tracking-wide">
          Sign in
        </Link>
      </header>

      <div className="relative h-52 bg-neutral-300">
        {heroImageUrl && (
          <Image
            src={heroImageUrl}
            alt=""
            fill
            className="object-cover object-[50%_20%]"
            sizes="400px"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <SetfDrivenHeadline size="sm" onDark className="text-white mb-2" />
          <p
            className="text-[11px] leading-snug text-white/90 line-clamp-3"
            data-contentful-entry-id={entryId}
            data-contentful-field-id="heroHeadline"
          >
            {fields.heroHeadline}
          </p>
        </div>
      </div>

      <div className="bg-white px-3 py-4 border-b border-[#e8e8e8]">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action.label}
              type="button"
              className="shrink-0 flex flex-col items-center gap-1.5 w-[72px]"
            >
              <span className="w-12 h-12 rounded-full bg-[#f5f5f5] border border-[#e5e5e5] flex items-center justify-center text-lg">
                {action.icon}
              </span>
              <span className="text-[10px] font-semibold text-[#444] text-center leading-tight">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      <section className="mt-3 bg-white border-y border-[#e8e8e8]">
        <div className="px-4 py-3 border-b border-[#f0f0f0]">
          <h2 className="text-sm font-bold text-[#222]">Account services</h2>
        </div>
        <ul className="divide-y divide-[#f0f0f0]">
          {fields.keyAmenities?.map((item) => (
            <li key={item}>
              <Link
                href="https://www.setf.com/"
                className="flex items-center justify-between px-4 py-3.5 active:bg-[#fafafa]"
              >
                <span className="text-sm font-medium text-[#222]">{item}</span>
                <span className="text-setf-red text-lg leading-none" aria-hidden>
                  ›
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-3 px-3 pb-2">
        <h2 className="text-sm font-bold text-[#222] mb-3 px-1">Offers &amp; resources</h2>
        <div className="space-y-3">
          {offerCards.map((asset, index) => {
            const url = asset?.fields?.file?.url;
            const img = url ? `https:${url}?w=640&h=320&fit=fill` : null;
            const titles = [fields.roomType, 'Lease or buy?', 'Our way to show appreciation'];
            const bodies = [fields.roomDescription, fields.neighborhoodVibe, fields.signatureExperience];
            return (
              <Link
                key={asset?.sys?.id ?? index}
                href="https://www.setf.com/"
                className="block bg-white rounded-lg overflow-hidden border border-[#e8e8e8] shadow-sm active:opacity-95"
              >
                <div className="relative h-28 bg-neutral-200">
                  {img && <Image src={img} alt="" fill className="object-cover" sizes="400px" />}
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-bold text-setf-red mb-1">{titles[index] || 'Learn more'}</h3>
                  <p className="text-xs text-[#555] leading-relaxed line-clamp-2">{bodies[index]}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-3 mx-3 mb-6 p-4 bg-white rounded-lg border border-[#e8e8e8]">
        <p className="text-xs font-bold uppercase tracking-wide text-[#888] mb-1">Customer support</p>
        <p className="text-sm font-semibold text-[#222] mb-2">Mon–Fri, 8am–6pm ET</p>
        <a href="tel:18886881166" className="text-xl font-bold text-setf-red">
          1.888.688.1166
        </a>
        <p
          className="text-xs text-[#666] mt-3 leading-relaxed"
          data-contentful-entry-id={entryId}
          data-contentful-field-id="location"
        >
          {fields.location}
        </p>
      </section>
    </div>
  );
}