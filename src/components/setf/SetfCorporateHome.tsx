'use client';

import { HotelPropertyEntry, HotelPropertyFields } from '@/types/contentful';
import Image from 'next/image';
import Link from 'next/link';

const PRIMARY_NAV = ['Account services', 'Offers & programs', 'Tools & resources'];

const HOMEPAGE_CARDS: Array<
  | { headingKey: 'roomType'; bodyKey: 'roomDescription'; fallbackHeading: string }
  | { heading: string; bodyKey: 'neighborhoodVibe' | 'signatureExperience' }
> = [
  { headingKey: 'roomType', bodyKey: 'roomDescription', fallbackHeading: 'Toyotathon is On!' },
  { heading: 'Lease or buy?', bodyKey: 'neighborhoodVibe' },
  { heading: 'Our way to show appreciation', bodyKey: 'signatureExperience' },
];

interface SetfCorporateHomeProps {
  hotelData: HotelPropertyEntry;
  stickyTopClass?: string;
}

export default function SetfCorporateHome({
  hotelData,
  stickyTopClass = 'top-14',
}: SetfCorporateHomeProps) {
  const fields = hotelData.fields as HotelPropertyFields;
  const entryId = hotelData.sys.id;

  const heroImageUrl = fields.heroImage?.fields?.file?.url
    ? `https:${fields.heroImage.fields.file.url}?w=1920&h=1100&fit=fill`
    : null;

  const cardImages =
    fields.roomImages
      ?.map((a) => (a?.fields?.file?.url ? `https:${a.fields.file.url}?w=950&h=900&fit=fill` : null))
      .filter(Boolean) as string[] | undefined;

  return (
    <div className="font-inter bg-white text-[#222] min-h-full">
      <header className={`sticky ${stickyTopClass} z-40 bg-white border-b border-[#e8e8e8]`}>
        <div className="max-w-[1200px] mx-auto px-4 lg:px-6 h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <button type="button" className="lg:hidden text-xs font-bold tracking-widest text-[#222]" aria-label="Menu">
              MENU
            </button>
            <Link href="https://www.setf.com/" target="_blank" rel="noopener noreferrer" className="shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/setf/setf-logo-fullcolor-2.svg"
                alt="Southeast Toyota Finance"
                className="h-8 w-auto max-w-[200px]"
              />
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {PRIMARY_NAV.map((label) => (
              <span
                key={label}
                className="px-4 py-2 text-[11px] font-bold tracking-[0.08em] text-[#222] uppercase cursor-default hover:text-setf-red"
              >
                {label}
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0 text-[11px] font-bold tracking-wide">
            <span className="hidden sm:inline text-setf-red">EN</span>
            <span className="hidden sm:inline text-[#999]">|</span>
            <span className="hidden sm:inline text-[#666]">ES</span>
            <Link
              href="https://www.setf.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 text-[11px] font-bold uppercase tracking-wider text-setf-red border-b-2 border-setf-red pb-0.5"
            >
              Sign in
            </Link>
          </div>
        </div>
      </header>

      <section className="relative bg-[#f4f4f4]">
        <div className="relative w-full aspect-[1440/560] max-h-[560px] min-h-[320px]">
          {heroImageUrl ? (
            <Image src={heroImageUrl} alt="" fill className="object-cover object-center" priority sizes="100vw" />
          ) : (
            <div className="absolute inset-0 bg-neutral-300" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 to-transparent" />
        </div>

        <div className="max-w-[1200px] mx-auto px-4 lg:px-6 -mt-24 sm:-mt-32 lg:-mt-40 relative z-10 pb-10">
          <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">
            <div className="pt-4 lg:pt-8 text-white lg:text-[#222]">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight mb-4">
                We&apos;re <em className="text-[#F5A12B] not-italic font-bold">driven</em> to help you.
              </h1>
              <p
                className="text-base sm:text-lg leading-relaxed max-w-xl text-white/95 lg:text-[#444]"
                data-contentful-entry-id={entryId}
                data-contentful-field-id="heroHeadline"
              >
                {fields.heroHeadline}
              </p>
            </div>

            <div className="bg-white rounded-sm shadow-[0_8px_32px_rgba(0,0,0,0.12)] p-6 lg:p-7 border border-[#e5e5e5]">
              <h2 className="text-lg font-bold text-[#222] mb-5">Log in to your account</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#666] mb-1">Username</label>
                  <div className="h-11 border border-[#ccc] rounded-sm bg-[#fafafa]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#666] mb-1">Password</label>
                  <div className="h-11 border border-[#ccc] rounded-sm bg-[#fafafa]" />
                </div>
                <button
                  type="button"
                  className="w-full h-12 bg-setf-red hover:bg-setf-red-dark text-white font-bold text-sm tracking-wide uppercase transition-colors"
                >
                  Sign in
                </button>
              </div>
              <p className="mt-4 text-xs text-center">
                <Link
                  href="https://www.setf.com/"
                  className="text-setf-red font-semibold underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Register for online access
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1a1a1a] text-white py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Explore offers &amp; tools</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {HOMEPAGE_CARDS.map((card, index) => {
              const heading =
                'headingKey' in card
                  ? String(fields[card.headingKey] || card.fallbackHeading)
                  : card.heading;
              const body = fields[card.bodyKey];
              const img = cardImages?.[index];
              const headingField = 'headingKey' in card ? card.headingKey : undefined;

              return (
                <Link
                  key={`${heading}-${index}`}
                  href="https://www.setf.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col bg-[#262626] rounded overflow-hidden hover:ring-2 hover:ring-setf-red/80 transition-shadow"
                >
                  <div className="relative h-44 sm:h-48 bg-[#333]">
                    {img ? (
                      <Image
                        src={img}
                        alt=""
                        fill
                        className="object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3
                      className="text-lg font-bold text-white mb-2"
                      {...(headingField
                        ? {
                            'data-contentful-entry-id': entryId,
                            'data-contentful-field-id': headingField,
                          }
                        : {})}
                    >
                      {heading}
                    </h3>
                    <p
                      className="text-sm text-white/75 leading-relaxed flex-1"
                      data-contentful-entry-id={entryId}
                      data-contentful-field-id={card.bodyKey}
                    >
                      {body}
                    </p>
                    <span className="mt-4 text-setf-red text-sm font-semibold inline-flex items-center gap-1">
                      Learn more <span aria-hidden>→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-6">
          <h2 className="text-2xl font-bold text-[#222] mb-2">Account services</h2>
          <p className="text-[#555] mb-10 max-w-2xl" data-contentful-entry-id={entryId} data-contentful-field-id="location">
            {fields.location}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {fields.keyAmenities?.map((item) => (
              <Link
                key={item}
                href="https://www.setf.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-5 py-4 border border-[#e5e5e5] rounded-sm hover:border-setf-red hover:shadow-sm transition-all group"
              >
                <span className="font-semibold text-[#222] group-hover:text-setf-red">{item}</span>
                <span className="text-setf-red" aria-hidden>
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f4f4] border-t border-[#e5e5e5] py-10">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#666] uppercase mb-1">Customer support</p>
            <p className="text-lg font-bold text-[#222]">Need help with your account?</p>
          </div>
          <a href="tel:18886881166" className="text-2xl sm:text-3xl font-bold text-[#222] hover:text-setf-red transition-colors">
            1.888.688.1166
          </a>
          <p className="text-sm text-[#666]">Mon–Fri from 8am to 6pm ET</p>
        </div>
      </section>

      <footer className="bg-[#1a1a1a] text-[#aaa] py-10 text-center text-xs">
        <p>
          Demo experience modeled on{' '}
          <Link href="https://www.setf.com/" className="text-white hover:text-setf-red" target="_blank" rel="noreferrer">
            setf.com
          </Link>{' '}
          · Content from Contentful
        </p>
      </footer>
    </div>
  );
}