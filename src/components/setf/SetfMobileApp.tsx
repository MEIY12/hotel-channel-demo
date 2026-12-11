'use client';

import { HotelPropertyEntry, HotelPropertyFields } from '@/types/contentful';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useRef, useState } from 'react';
import SetfDrivenHeadline from '@/components/setf/SetfDrivenHeadline';

const OFFER_TILES: Array<
  | { titleKey: 'roomType'; bodyKey: 'roomDescription'; fallbackTitle: string }
  | { title: string; bodyKey: 'neighborhoodVibe' | 'signatureExperience'; fallbackTitle: string }
> = [
  { titleKey: 'roomType', bodyKey: 'roomDescription', fallbackTitle: 'Toyotathon is On!' },
  { title: 'Lease or buy?', bodyKey: 'neighborhoodVibe', fallbackTitle: 'Lease or buy?' },
  { title: 'Our way to show appreciation', bodyKey: 'signatureExperience', fallbackTitle: 'Our way to show appreciation' },
];

const TAB_ITEMS = [
  { id: 'home', label: 'Home', active: true },
  { id: 'pay', label: 'Pay', active: false },
  { id: 'offers', label: 'Offers', active: false },
  { id: 'tools', label: 'Tools', active: false },
  { id: 'account', label: 'Account', active: false },
] as const;

const SERVICE_ICONS = ['card', 'calendar', 'dollar', 'car', 'shield', 'tag'] as const;

function ServiceIcon({ type }: { type: (typeof SERVICE_ICONS)[number] }) {
  const cls = 'w-6 h-6 text-setf-red';
  switch (type) {
    case 'card':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="M3 10h18" />
        </svg>
      );
    case 'calendar':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <rect x="4" y="5" width="16" height="16" rx="2" />
          <path d="M8 3v4M16 3v4M4 11h16M9 15l2 2 4-4" />
        </svg>
      );
    case 'dollar':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v8M9 11h6" />
        </svg>
      );
    case 'car':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <path d="M5 16l1.2-4.5h11.6L19 16M6 16h12M5 16v2h2v-2M17 16v2h2v-2M7 11h10" />
          <circle cx="8" cy="18" r="1" />
          <circle cx="16" cy="18" r="1" />
        </svg>
      );
    case 'shield':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <path d="M4 10l2-5h12l2 5-8 4.5-8-4.5z" />
          <circle cx="12" cy="14" r="2" />
        </svg>
      );
  }
}

function TabIcon({ id, active }: { id: (typeof TAB_ITEMS)[number]['id']; active: boolean }) {
  const stroke = active ? '#c00' : '#9ca3af';
  const common = { fill: 'none', stroke, strokeWidth: 1.75, viewBox: '0 0 24 24', className: 'w-6 h-6', 'aria-hidden': true as const };
  switch (id) {
    case 'home':
      return (
        <svg {...common}>
          <path d="M4 11.5L12 5l8 6.5V19a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1v-7.5z" />
        </svg>
      );
    case 'pay':
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="M3 10h18" />
        </svg>
      );
    case 'offers':
      return (
        <svg {...common}>
          <path d="M4 10l2-6h12l2 6-8 5-8-5z" />
          <circle cx="12" cy="14" r="2.5" />
        </svg>
      );
    case 'tools':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="7" height="7" rx="1.5" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="9" r="3.5" />
          <path d="M6 19c0-3.3 2.7-5 6-5s6 1.7 6 5" />
        </svg>
      );
  }
}

interface SetfMobileAppProps {
  hotelData: HotelPropertyEntry;
}

export default function SetfMobileApp({ hotelData }: SetfMobileAppProps) {
  const fields = hotelData.fields as HotelPropertyFields;
  const entryId = hotelData.sys.id;
  const services = fields.keyAmenities?.slice(0, 6) ?? [];
  const offerImages = fields.roomImages?.slice(0, 3) ?? [];
  const [activeOffer, setActiveOffer] = useState(0);
  const offerScrollRef = useRef<HTMLDivElement>(null);

  const heroAssetUrl = fields.heroImage?.fields?.file?.url
    ? `https:${fields.heroImage.fields.file.url}`
    : null;

  const getOfferImageUrl = (index: number) => {
    if (index === 0 && heroAssetUrl) return heroAssetUrl;
    const path = offerImages[index]?.fields?.file?.url;
    return path ? `https:${path}` : null;
  };

  const onOffersScroll = useCallback(() => {
    const el = offerScrollRef.current;
    if (!el || offerImages.length === 0) return;
    const cardWidth = el.clientWidth * 0.84;
    const index = Math.round(el.scrollLeft / Math.max(cardWidth, 1));
    setActiveOffer(Math.min(Math.max(index, 0), offerImages.length - 1));
  }, [offerImages.length]);

  const heroImageUrl = fields.heroImage?.fields?.file?.url
    ? `https:${fields.heroImage.fields.file.url}?w=900&h=700&fit=fill`
    : null;

  return (
    <div className="-mx-5 min-h-0 flex flex-col bg-[#f5f5f7] text-[#222]">
      <section className="relative shrink-0 h-[250px] overflow-hidden">
        {heroImageUrl ? (
          <Image src={heroImageUrl} alt="" fill priority className="object-cover object-[50%_22%]" sizes="400px" />
        ) : (
          <div className="absolute inset-0 bg-neutral-600" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/50" />

        <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-1 pb-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/setf/setf-toyota-mark.svg"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0"
            />
            <p className="text-white font-bold text-[11px] leading-[1.2] tracking-tight">
              Southeast Toyota
              <br />
              Finance
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center rounded-full bg-black/35 backdrop-blur-sm p-0.5 text-[10px] font-bold">
              <span className="rounded-full bg-white text-[#222] px-2.5 py-1">EN</span>
              <span className="text-white/85 px-2 py-1">ES</span>
            </div>
            <button type="button" className="relative p-1.5 text-white/95" aria-label="Notifications">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" aria-hidden>
                <path d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 00-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5" />
                <path d="M10 20a2 2 0 004 0" />
              </svg>
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-setf-red border border-white" aria-hidden />
            </button>
          </div>
        </div>

        <div className="relative z-10 px-4 pt-3 pb-20">
          <SetfDrivenHeadline size="md" onDark className="text-[1.35rem] leading-tight mb-2.5" />
          <p
            className="text-[13px] leading-snug text-white/92 max-w-[95%]"
            data-contentful-entry-id={entryId}
            data-contentful-field-id="heroHeadline"
          >
            {fields.heroHeadline}
          </p>
        </div>
      </section>

      <div className="relative z-20 -mt-14 mx-4 rounded-2xl bg-white p-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-[#eee]">
        <h2 className="text-lg font-bold text-[#222] mb-1.5">Log in to your account</h2>
        <p
          className="text-xs text-[#666] leading-relaxed mb-4"
          data-contentful-entry-id={entryId}
          data-contentful-field-id="location"
        >
          {fields.location}
        </p>
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-setf-red text-white font-semibold text-sm py-3.5 shadow-md active:opacity-95"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
            <rect x="7" y="3" width="10" height="18" rx="2" />
            <path d="M12 12v2" />
          </svg>
          Log in with Face ID
        </button>
        <div className="flex items-center justify-between mt-4 text-xs">
          <button type="button" className="text-[#666] font-medium">
            Use password
          </button>
          <Link href="https://www.setf.com/" className="text-setf-red font-bold">
            Register for an account
          </Link>
        </div>
      </div>

      <section className="px-4 pt-6 pb-2">
        <h2 className="text-xl font-bold text-[#222] mb-4">Account services</h2>
        <div className="grid grid-cols-3 gap-3">
          {services.map((label, index) => (
            <Link
              key={`${label}-${index}`}
              href="https://www.setf.com/"
              className="flex flex-col items-center justify-center gap-2.5 rounded-[20px] bg-white py-5 px-2 shadow-[0_2px_12px_rgba(0,0,0,0.06)] active:scale-[0.98] transition-transform min-h-[112px]"
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-2xl bg-[#fdeaea]">
                <ServiceIcon type={SERVICE_ICONS[index] ?? 'card'} />
              </span>
              <span className="text-[11px] font-bold text-center leading-snug text-[#222] px-0.5">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      {offerImages.length > 0 && (
        <section className="pt-6 pb-4 flex-1">
          <div className="flex items-center justify-between px-4 mb-3">
            <h2 className="text-xl font-bold text-[#222]">Offers &amp; programs</h2>
            <Link href="https://www.setf.com/" className="text-sm font-bold text-setf-red">
              See all
            </Link>
          </div>

          <div
            ref={offerScrollRef}
            onScroll={onOffersScroll}
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory px-4 pb-1 scrollbar-hide [-webkit-overflow-scrolling:touch]"
          >
            {OFFER_TILES.map((tile, index) => {
              const imageUrl = getOfferImageUrl(index);
              const title =
                'titleKey' in tile
                  ? String(fields[tile.titleKey] || tile.fallbackTitle)
                  : tile.fallbackTitle;
              const body = fields[tile.bodyKey] || '';
              const titleField = 'titleKey' in tile ? tile.titleKey : undefined;

              return (
                <Link
                  key={`offer-${index}`}
                  href="https://www.setf.com/"
                  className="snap-center shrink-0 w-[84%] max-w-[320px] rounded-[20px] bg-white overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-[#eee]"
                >
                  <div className="relative h-[132px] bg-[#f0f0f0]">
                    {imageUrl ? (
                      <Image
                        src={`${imageUrl}?w=640&fit=scale`}
                        alt=""
                        fill
                        className="object-cover object-center"
                        sizes="320px"
                      />
                    ) : null}
                  </div>
                  <div className="p-4">
                    <h3
                      className="text-[15px] font-bold text-[#222] mb-1.5 leading-snug"
                      {...(titleField
                        ? {
                            'data-contentful-entry-id': entryId,
                            'data-contentful-field-id': titleField,
                          }
                        : {})}
                    >
                      {title}
                    </h3>
                    <p
                      className="text-xs text-[#666] leading-relaxed line-clamp-3"
                      data-contentful-entry-id={entryId}
                      data-contentful-field-id={tile.bodyKey}
                    >
                      {body}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-4" aria-hidden>
            {offerImages.map((_, index) => (
              <span
                key={index}
                className={`h-1.5 rounded-full transition-all ${
                  activeOffer === index ? 'w-6 bg-setf-red' : 'w-1.5 bg-[#d1d1d6]'
                }`}
              />
            ))}
          </div>
        </section>
      )}

      <nav
        className="sticky bottom-0 z-30 mt-auto grid grid-cols-5 border-t border-[#e5e5ea] bg-white/95 backdrop-blur-md px-1 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
        aria-label="Main"
      >
        {TAB_ITEMS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className="flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium"
          >
            <TabIcon id={tab.id} active={tab.active} />
            <span className={tab.active ? 'text-setf-red' : 'text-[#9ca3af]'}>{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}