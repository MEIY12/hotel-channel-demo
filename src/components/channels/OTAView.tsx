'use client';

import { HotelPropertyEntry, HotelPropertyFields } from '@/types/contentful';
import Image from 'next/image';
import { useState } from 'react';

interface OTAViewProps {
  hotelData: HotelPropertyEntry;
}

const TABS = [
  'All resources',
  'News & offers',
  'Account & access',
  'Payments & billing',
  'Lease-end',
];

const PORTAL_WELCOME =
  'Welcome back, Lana. Search articles, browse topics, or jump to common tasks for your Southeast Toyota Finance account.';

const PORTAL_CARD_BODIES = [
  'Toyotathon and year-end financing from Southeast Toyota Finance — how to compare lease and loan offers before you visit the dealer.',
  'How holiday Toyota events combine incentives, dealer discounts, and SETF financing — and what to review before you commit.',
  'Mileage, wear-and-use, disposition fees, and buyouts explained — so you can choose the right path before your lease ends.',
];

const QUICK_LINKS = [
  { label: 'Payments', icon: 'card' },
  { label: 'Register', icon: 'register' },
  { label: 'Lease-end', icon: 'car' },
  { label: 'Statements', icon: 'statements' },
  { label: 'Account settings', icon: 'settings' },
  { label: 'Toyotathon', icon: 'sparkle' },
] as const;

function QuickIcon({ type }: { type: (typeof QUICK_LINKS)[number]['icon'] }) {
  const cls = 'w-6 h-6 text-setf-red';
  switch (type) {
    case 'card':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M2 10h20" />
        </svg>
      );
    case 'register':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <circle cx="10" cy="8" r="3.5" />
          <path d="M4 19c0-3.3 2.7-5 6-5s6 1.7 6 5" />
          <path d="M17 11v6M14 14h6" />
        </svg>
      );
    case 'car':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <path d="M5 16l1-5h12l1 5M6 16h12M4 16v2h16v-2M7 11h10" />
          <circle cx="8" cy="18" r="1" />
          <circle cx="16" cy="18" r="1" />
        </svg>
      );
    case 'statements':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <path d="M7 4h10v16H7z" />
          <path d="M9 8h6M9 12h6M9 16h4" />
        </svg>
      );
    case 'settings':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      );
    case 'sparkle':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <path d="M12 3l1.4 4.2L17.6 8.6l-4.2 1.4L12 14.2l-1.4-4.2L6.4 8.6l4.2-1.4L12 3z" />
          <path d="M5 18l.6 1.8L7.4 20l-1.8.6L5 22.4l-.6-1.8L2.6 20l1.8-.6L5 18z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function OTAView({ hotelData }: OTAViewProps) {
  const fields = hotelData.fields as HotelPropertyFields;
  const [activeTab, setActiveTab] = useState(0);

  const cardTitles = [
    "Drive into What's Next with SETF",
    'Holiday Sales Event: More Ways to Save',
    'Understanding Your Lease Options',
  ];

  const cardBodies = PORTAL_CARD_BODIES;

  const cardImages = fields.roomImages || [];

  const getCardImageUrl = (index: number) => {
    if (index === 0) {
      const heroPath = fields.heroImage?.fields?.file?.url;
      if (heroPath) return `https:${heroPath}`;
    }
    const asset = cardImages[index];
    const path = asset?.fields?.file?.url;
    return path ? `https:${path}` : null;
  };

  return (
    <div className="font-inter bg-setf-light min-h-screen text-setf-black">
      {/* Help & support hero */}
      <section className="relative bg-[#141414] text-white overflow-hidden pt-14">
        <div
          className="absolute -top-24 -left-16 w-[420px] h-[420px] rounded-full bg-setf-red/35 blur-3xl pointer-events-none"
          aria-hidden
        />

        <div className="relative max-w-4xl mx-auto px-6 pt-10 pb-6 text-center">
          <h1 className="text-3xl sm:text-[2.35rem] font-bold tracking-tight mb-5">
            Help &amp; support center
          </h1>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto mb-8">{PORTAL_WELCOME}</p>

          <div className="max-w-xl mx-auto mb-10">
            <label className="sr-only" htmlFor="setf-support-search">
              Search help
            </label>
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
              </span>
              <input
                id="setf-support-search"
                type="search"
                placeholder="Search help articles, payments, lease-end..."
                className="w-full rounded-full bg-white py-3.5 pl-12 pr-5 text-sm text-gray-800 placeholder:text-gray-500 shadow-md outline-none"
              />
            </div>
          </div>
        </div>

        <div className="relative max-w-3xl mx-auto px-6 pb-12 grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-6">
          {QUICK_LINKS.map((link) => (
            <button key={link.label} type="button" className="flex flex-col items-center gap-2.5 group">
              <span className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <QuickIcon type={link.icon} />
              </span>
              <span className="text-xs text-white/90 text-center leading-tight">{link.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Resource tabs */}
      <div className="border-b border-setf-border bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 flex gap-6 sm:gap-10 overflow-x-auto">
          {TABS.map((tab, index) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(index)}
              className={`py-4 text-sm font-medium whitespace-nowrap border-b-[3px] transition-colors ${
                activeTab === index
                  ? 'border-setf-red text-setf-red'
                  : 'border-transparent text-setf-gray hover:text-setf-black'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Resource cards */}
      <section className="py-10 lg:py-12">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          {activeTab === 0 ? (
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {cardTitles.map((title, index) => {
                const img = getCardImageUrl(index);
                const body = cardBodies[index] || cardBodies[0];
                const fieldId =
                  index === 0 ? 'roomDescription' : index === 1 ? 'neighborhoodVibe' : 'signatureExperience';

                return (
                  <article
                    key={`${title}-${index}`}
                    className="bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col"
                  >
                    <div className="bg-gray-100">
                      {img ? (
                        <>
                          <Image
                            src={`${img}?w=800&fit=scale`}
                            alt=""
                            width={800}
                            height={450}
                            className="w-full h-auto max-h-48 object-contain mx-auto md:hidden"
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                          <div className="relative hidden md:block h-52 sm:h-56">
                            <Image
                              src={`${img}?w=720&h=432&fit=fill`}
                              alt=""
                              fill
                              className="object-cover object-center"
                              sizes="33vw"
                            />
                          </div>
                        </>
                      ) : (
                        <div className="h-40 md:h-52 bg-gradient-to-br from-setf-red/20 to-gray-300" />
                      )}
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3
                        className="text-lg font-bold text-setf-red mb-3 leading-snug"
                        data-contentful-entry-id={hotelData.sys.id}
                        data-contentful-field-id="keyAmenities"
                      >
                        {title}
                      </h3>
                      <p
                        className="text-sm text-setf-gray leading-relaxed flex-1"
                        data-contentful-entry-id={hotelData.sys.id}
                        data-contentful-field-id={fieldId}
                      >
                        {body}
                      </p>
                      <button
                        type="button"
                        className="mt-5 text-sm font-semibold text-setf-red hover:text-setf-red-dark text-left inline-flex items-center gap-1"
                      >
                        Learn more
                        <span aria-hidden>→</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-setf-border p-8 max-w-3xl shadow-sm">
              <h2 className="text-xl font-bold text-setf-black mb-3">{TABS[activeTab]}</h2>
              <p className="text-sm text-setf-gray leading-relaxed">{fields.location}</p>
              <p
                className="text-sm text-setf-gray leading-relaxed mt-4"
                data-contentful-entry-id={hotelData.sys.id}
                data-contentful-field-id="roomType"
              >
                {fields.roomType}
              </p>
            </div>
          )}
        </div>
      </section>

      <footer className="py-6 bg-white border-t border-setf-border text-center text-xs text-setf-gray">
        <p>
          <span data-contentful-entry-id={hotelData.sys.id} data-contentful-field-id="propertyName">
            {fields.propertyName}
          </span>{' '}
          customer portal · Inspired by{' '}
          <a href="https://www.setf.com/" className="text-setf-red hover:underline" target="_blank" rel="noreferrer">
            setf.com
          </a>
        </p>
      </footer>
    </div>
  );
}