'use client';

import { HotelPropertyEntry, HotelPropertyFields } from '@/types/contentful';
import Image from 'next/image';
import Link from 'next/link';
import SetfDrivenHeadline from '@/components/setf/SetfDrivenHeadline';

const TAB_ITEMS = [
  { id: 'home', label: 'Home', active: true },
  { id: 'pay', label: 'Pay', active: false },
  { id: 'offers', label: 'Offers', active: false },
  { id: 'tools', label: 'Tools', active: false },
  { id: 'account', label: 'Account', active: false },
] as const;

const SERVICE_ICONS = ['card', 'calendar', 'dollar'] as const;

function ServiceIcon({ type }: { type: (typeof SERVICE_ICONS)[number] }) {
  const cls = 'w-7 h-7 text-setf-red';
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
          <path d="M8 3v4M16 3v4M4 11h16" />
        </svg>
      );
  }
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8M9 11h6" />
    </svg>
  );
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
  const services = fields.keyAmenities?.slice(0, 3) ?? [];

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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/setf/setf-logo-fullcolor-2.svg"
            alt="Southeast Toyota Finance"
            className="h-6 w-auto max-w-[140px] brightness-0 invert"
          />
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

      <section className="px-4 pt-5 pb-3 flex-1">
        <h2 className="text-base font-bold text-[#222] mb-3">Account services</h2>
        <div className="grid grid-cols-3 gap-2.5">
          {services.map((label, index) => (
            <Link
              key={label}
              href="https://www.setf.com/"
              className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-white border border-[#e8e8ed] py-4 px-1 shadow-sm active:scale-[0.98] transition-transform"
            >
              <ServiceIcon type={SERVICE_ICONS[index] ?? 'card'} />
              <span className="text-[10px] font-semibold text-center leading-tight text-[#333] px-0.5">{label}</span>
            </Link>
          ))}
        </div>
      </section>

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