'use client';

import { HotelPropertyEntry, HotelPropertyFields } from '@/types/contentful';
import Image from 'next/image';
import Link from 'next/link';
import SetfDrivenHeadline from '@/components/setf/SetfDrivenHeadline';
import { useSetfPresentation } from '@/components/setf/SetfPresentationContext';

const PRIMARY_NAV = ['Account services', 'Offers & programs', 'Tools & resources'];

const DISCOVER_CARDS: Array<
  | { headingKey: 'roomType'; bodyKey: 'roomDescription'; fallbackHeading: string; fallbackTeaser: string }
  | { heading: string; bodyKey: 'neighborhoodVibe' | 'signatureExperience'; fallbackTeaser: string }
> = [
  {
    headingKey: 'roomType',
    bodyKey: 'roomDescription',
    fallbackHeading: 'Toyotathon is On!',
    fallbackTeaser: 'Event ends Jan 4',
  },
  {
    heading: 'Lease or buy?',
    bodyKey: 'neighborhoodVibe',
    fallbackTeaser: 'Review a side-by-side comparison between both options so you can make a smart choice.',
  },
  {
    heading: 'Our way to show appreciation',
    bodyKey: 'signatureExperience',
    fallbackTeaser: 'Military Members may receive a $500 Rebate.',
  },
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
  const { offerImageMode } = useSetfPresentation();
  const fitOfferImages = offerImageMode === 'fit';
  const offerImages = fields.roomImages?.slice(0, 3) ?? [];

  const heroImageUrl = fields.heroImage?.fields?.file?.url
    ? `https:${fields.heroImage.fields.file.url}?w=1920&h=1200&fit=fill`
    : null;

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

      {/* Single hero band: masthead + login + discover cards (setf.com homepage-masthead) */}
      <section className="relative bg-[#1a1a1a] min-h-[680px] sm:min-h-[720px] lg:min-h-[760px]">
        {heroImageUrl ? (
          <Image
            src={heroImageUrl}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_18%] sm:object-[50%_15%] lg:object-[55%_12%]"
          />
        ) : (
          <div className="absolute inset-0 bg-neutral-600" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/15 to-transparent" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 lg:px-6 min-h-[680px] sm:min-h-[720px] lg:min-h-[760px]">
          <div className="pt-24 sm:pt-32 pb-[420px] sm:pb-[440px] lg:pb-0 lg:absolute lg:left-4 lg:right-4 lg:top-[50%] grid lg:grid-cols-[minmax(0,1fr)_340px] gap-6 lg:gap-10 items-start">
            <div className="text-white max-w-xl lg:pr-4">
              <SetfDrivenHeadline size="lg" onDark className="mb-4" />
              <p
                className="text-base sm:text-lg leading-relaxed text-white/95 drop-shadow-sm"
                data-contentful-entry-id={entryId}
                data-contentful-field-id="heroHeadline"
              >
                {fields.heroHeadline}
              </p>
            </div>

            <div className="bg-white/92 backdrop-blur-sm rounded-sm shadow-[0_12px_40px_rgba(0,0,0,0.2)] p-6 lg:p-7 border border-white/60">
              <h2 className="text-lg font-bold text-[#222] mb-5">Log in to your account</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#666] mb-1">Username</label>
                  <div className="h-11 border border-[#ccc] rounded-sm bg-white" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#666] mb-1">Password</label>
                  <div className="h-11 border border-[#ccc] rounded-sm bg-white flex items-center justify-end pr-3">
                    <span className="text-[#999] text-sm" aria-hidden>
                      👁
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  className="w-full h-12 bg-setf-red hover:bg-setf-red-dark text-white font-bold text-sm tracking-wide transition-colors flex items-center justify-center gap-2"
                >
                  Log In <span aria-hidden>→</span>
                </button>
              </div>
              <p className="mt-4 text-xs text-center">
                <Link
                  href="https://www.setf.com/"
                  className="text-[#222] font-semibold underline underline-offset-2"
                  target="_blank"
                  rel="noreferrer"
                >
                  Register for an Account
                </Link>
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-4 right-4 lg:left-6 lg:right-6 pb-8 lg:pb-10 pt-6 border-t border-white/20">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-5">
              More to discover at Southeast Toyota Finance
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {DISCOVER_CARDS.map((card, index) => {
                const heading =
                  'headingKey' in card
                    ? String(fields[card.headingKey] || card.fallbackHeading)
                    : card.heading;
                const body = fields[card.bodyKey] || card.fallbackTeaser;
                const teaser =
                  'headingKey' in card && index === 0 ? card.fallbackTeaser : body;
                const displayBody = index === 0 ? teaser : body;
                const headingField = 'headingKey' in card ? card.headingKey : undefined;

                return (
                  <Link
                    key={`${heading}-${index}`}
                    href="https://www.setf.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/30 bg-white/10 backdrop-blur-md p-5 text-white hover:bg-white/15 transition-colors min-h-[120px] flex flex-col"
                  >
                    <h3
                      className="text-base sm:text-lg font-bold mb-2"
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
                      className="text-sm text-white/85 leading-relaxed flex-1"
                      data-contentful-entry-id={entryId}
                      data-contentful-field-id={card.bodyKey}
                    >
                      {displayBody}
                    </p>
                  </Link>
                );
              })}
            </div>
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

      {fitOfferImages && offerImages.length > 0 && (
        <section className={`py-10 lg:py-14 ${fitOfferImages ? 'bg-[#f5f5f5]' : 'bg-white border-t border-[#e8e8e8]'}`}>
          <div className="max-w-[1200px] mx-auto px-4 lg:px-6">
            <h2 className="text-xl font-bold text-[#222] mb-4 lg:mb-8">
              {fitOfferImages ? 'Offers & resources' : 'Offers & programs'}
            </h2>
            <div className={`grid gap-4 ${fitOfferImages ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3 lg:gap-6'}`}>
              {DISCOVER_CARDS.map((card, index) => {
                const assetUrl = offerImages[index]?.fields?.file?.url;
                if (!assetUrl) return null;

                const heading =
                  'headingKey' in card
                    ? String(fields[card.headingKey] || card.fallbackHeading)
                    : card.heading;
                const body = fields[card.bodyKey] || card.fallbackTeaser;
                const teaser = 'headingKey' in card && index === 0 ? card.fallbackTeaser : body;
                const displayBody = index === 0 ? teaser : body;
                const headingField = 'headingKey' in card ? card.headingKey : undefined;
                const imageBase = `https:${assetUrl}`;

                return (
                  <Link
                    key={`offer-${heading}-${index}`}
                    href="https://www.setf.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-white rounded-lg overflow-hidden border border-[#e8e8e8] shadow-sm hover:shadow-md transition-shadow"
                  >
                    {fitOfferImages ? (
                      <div className="bg-neutral-100 px-2 py-2">
                        <Image
                          src={`${imageBase}?w=900&fit=scale`}
                          alt=""
                          width={900}
                          height={506}
                          className="w-full h-auto max-h-[176px] object-contain mx-auto"
                          sizes="400px"
                        />
                      </div>
                    ) : (
                      <div className="relative aspect-[16/10] bg-neutral-100">
                        <Image
                          src={`${imageBase}?w=720&h=450&fit=fill&f=faces`}
                          alt=""
                          fill
                          className="object-cover object-center"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                    )}
                    <div className="p-4 lg:p-5">
                      <h3
                        className="text-base font-bold text-setf-red mb-2 leading-snug"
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
                        className="text-sm text-[#555] leading-relaxed"
                        data-contentful-entry-id={entryId}
                        data-contentful-field-id={card.bodyKey}
                      >
                        {displayBody}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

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