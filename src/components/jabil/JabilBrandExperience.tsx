'use client';

import { HotelPropertyEntry, HotelPropertyFields } from '@/types/contentful';
import Image from 'next/image';
import Link from 'next/link';

export const GLOBAL_STATS = [
  { value: '24/7', label: 'Online account access' },
  { value: '1.8M+', label: 'Customers served' },
  { value: '5', label: 'Southeast states' },
  { value: '1.888', label: 'SETF support line' },
];

const NAV_LINKS = ['Payments', 'Lease', 'Apply', 'Offers', 'Support'];

export type JabilLayout = 'page' | 'mobile' | 'email' | 'kiosk';

interface JabilBrandExperienceProps {
  hotelData: HotelPropertyEntry;
  layout?: JabilLayout;
}

export default function JabilBrandExperience({
  hotelData,
  layout = 'page',
}: JabilBrandExperienceProps) {
  const fields = hotelData?.fields as HotelPropertyFields | undefined;

  if (!fields) {
    return null;
  }

  const isMobile = layout === 'mobile';
  const isEmail = layout === 'email';
  const isKiosk = layout === 'kiosk';

  const stickyTop = isMobile || isEmail ? 'top-0' : 'top-14';

  const heroImageUrl = fields.heroImage?.fields?.file?.url
    ? `https:${fields.heroImage.fields.file.url}?w=1920&h=900&fit=fill`
    : '/placeholder.jpg';

  const capabilityImages =
    fields.roomImages
      ?.map((asset) => {
        const url = asset?.fields?.file?.url;
        return url ? `https:${url}?w=800&h=600&fit=fill` : null;
      })
      .filter(Boolean) as string[] | undefined;

  const sectionY = isMobile || isEmail ? 'py-10' : isKiosk ? 'py-16' : 'py-20 lg:py-28';
  const containerPx = isMobile ? 'px-0' : isEmail ? 'px-4' : 'px-6 lg:px-10';

  return (
    <div className="font-inter bg-white min-h-full text-setf-black">
      <header
        className={`${
          isMobile ? 'relative' : `sticky ${stickyTop}`
        } z-40 bg-white border-b border-setf-border shadow-sm`}
      >
        <div
          className={`max-w-7xl mx-auto ${containerPx} ${
            isMobile ? 'min-h-11 py-1' : 'h-16'
          } flex items-center justify-between gap-3`}
        >
          <div
            className={`font-bold tracking-tight text-setf-red min-w-0 flex-1 truncate ${
              isMobile ? 'text-base' : 'text-2xl'
            }`}
            data-contentful-entry-id={hotelData.sys.id}
            data-contentful-field-id="propertyName"
          >
            {fields.propertyName}
          </div>
          {!isMobile && !isEmail && (
            <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
              {NAV_LINKS.map((label) => (
                <span
                  key={label}
                  className="text-sm font-medium text-gray-600 hover:text-setf-red cursor-default transition-colors"
                >
                  {label}
                </span>
              ))}
            </nav>
          )}
          <Link
            href="https://www.setf.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex shrink-0 font-semibold text-white bg-setf-red hover:bg-setf-red-dark rounded transition-colors ${
              isMobile ? 'text-xs px-2.5 py-1.5' : 'text-sm px-5 py-2.5'
            }`}
          >
            {isMobile ? 'Sign in' : 'Manage your account'}
          </Link>
        </div>
      </header>

      <section
        className={`relative ${
          isMobile ? 'h-[280px]' : isEmail ? 'h-[220px]' : isKiosk ? 'h-[min(70vh,640px)]' : 'h-[min(85vh,720px)]'
        }`}
      >
        <Image
          src={heroImageUrl}
          alt={fields.propertyName}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-setf-black/90 via-setf-black/65 to-setf-red/35" />
        <div
          className={`absolute inset-0 flex ${
            isMobile ? 'items-end' : 'items-center'
          }`}
        >
          <div
            className={`max-w-7xl mx-auto w-full ${
              isMobile ? 'px-5 pb-6 pt-4' : containerPx
            }`}
          >
            <p
              className={`text-white/80 font-semibold tracking-[0.15em] uppercase mb-2 ${
                isMobile ? 'text-[10px] leading-relaxed' : 'text-sm'
              }`}
              data-contentful-entry-id={hotelData.sys.id}
              data-contentful-field-id="roomType"
            >
              {fields.roomType}
            </p>
            <h1
              className={`font-bold text-white mb-3 ${
                isMobile
                  ? 'text-lg leading-snug pr-1'
                  : isEmail
                    ? 'text-2xl'
                    : isKiosk
                      ? 'text-4xl lg:text-5xl max-w-4xl'
                      : 'text-4xl sm:text-5xl lg:text-6xl max-w-4xl'
              }`}
              data-contentful-entry-id={hotelData.sys.id}
              data-contentful-field-id="heroHeadline"
            >
              {fields.heroHeadline}
            </h1>
            {!isMobile && !isEmail && (
              <p
                className="text-lg sm:text-xl text-gray-200 max-w-2xl font-light leading-relaxed"
                data-contentful-entry-id={hotelData.sys.id}
                data-contentful-field-id="location"
              >
                {fields.location}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className={`${sectionY} bg-setf-light`}>
        <div className={`max-w-7xl mx-auto ${containerPx} grid ${isMobile || isEmail ? 'gap-6' : 'lg:grid-cols-12 gap-12'} items-start`}>
          <div className={isMobile || isEmail ? '' : 'lg:col-span-4'}>
            <h2 className={`font-bold text-setf-red tracking-tight ${isMobile ? 'text-3xl' : isEmail ? 'text-4xl' : 'text-5xl lg:text-6xl'}`}>
              Your Toyota,
            </h2>
            <p className={`mt-2 text-gray-600 font-medium ${isMobile ? 'text-sm' : 'text-xl'}`}>
              financed with{' '}
              <span data-contentful-entry-id={hotelData.sys.id} data-contentful-field-id="propertyName">
                {fields.propertyName}
              </span>
            </p>
          </div>
          <div className={isMobile || isEmail ? '' : 'lg:col-span-8'}>
            <p
              className={`text-gray-700 leading-relaxed ${isMobile || isEmail ? 'text-sm' : 'text-lg sm:text-xl'}`}
              data-contentful-entry-id={hotelData.sys.id}
              data-contentful-field-id="roomDescription"
            >
              {fields.roomDescription}
            </p>
          </div>
        </div>
      </section>

      <section className={`${isMobile || isEmail ? 'py-8' : 'py-16'} bg-setf-black text-white`}>
        <div className={`max-w-7xl mx-auto ${containerPx}`}>
          <p className="text-center text-setf-red text-xs font-semibold tracking-[0.2em] uppercase mb-2">
            Southeast Toyota Finance
          </p>
          <h2 className={`text-center font-bold mb-8 ${isMobile ? 'text-lg' : 'text-2xl sm:text-3xl'}`}>
            Financing built around your Toyota
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {GLOBAL_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className={`font-bold text-white ${isMobile ? 'text-2xl' : 'text-3xl sm:text-4xl'}`}>
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-gray-300 uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={sectionY}>
        <div className={`max-w-7xl mx-auto ${containerPx}`}>
          <div className={`text-center max-w-3xl mx-auto ${isMobile ? 'mb-8' : 'mb-16'}`}>
            <p className="text-setf-red text-xs font-semibold tracking-[0.2em] uppercase mb-2">
              Products &amp; services
            </p>
            <h2 className={`font-bold text-setf-black mb-4 ${isMobile ? 'text-xl' : 'text-3xl sm:text-4xl'}`}>
              Solutions for every stage of ownership
            </h2>
            <p
              className={`text-gray-600 leading-relaxed ${isMobile ? 'text-sm' : 'text-lg'}`}
              data-contentful-entry-id={hotelData.sys.id}
              data-contentful-field-id="signatureExperience"
            >
              {fields.signatureExperience}
            </p>
          </div>
          <div className={`grid gap-4 ${isMobile || isEmail ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3 gap-6'}`}>
            {fields.keyAmenities?.map((amenity, index) => (
              <div
                key={index}
                className="group p-6 bg-white border border-setf-border rounded-lg hover:border-setf-red hover:shadow-lg transition-all"
              >
                <div className="w-10 h-1 bg-setf-red mb-4 group-hover:w-14 transition-all" />
                <h3 className={`font-bold text-setf-black leading-snug ${isMobile ? 'text-base' : 'text-lg'}`}>
                  {amenity}
                </h3>
                <p className="mt-2 text-sm text-gray-500">Learn more →</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${isMobile ? 'py-10' : 'py-20'} bg-setf-light border-y border-setf-border`}>
        <div className={`max-w-7xl mx-auto ${containerPx} ${!isMobile && !isEmail ? 'grid lg:grid-cols-2 gap-12 items-center' : 'space-y-6'}`}>
          <div>
            <p className="text-setf-red text-xs font-semibold tracking-[0.2em] uppercase mb-2">
              News &amp; offers
            </p>
            <h2 className={`font-bold text-setf-black mb-4 ${isMobile ? 'text-xl' : 'text-3xl sm:text-4xl'}`}>
              Drive into what&apos;s next
            </h2>
            <p
              className={`text-gray-600 leading-relaxed mb-4 ${isMobile ? 'text-sm' : ''}`}
              data-contentful-entry-id={hotelData.sys.id}
              data-contentful-field-id="neighborhoodVibe"
            >
              {fields.neighborhoodVibe}
            </p>
            <Link
              href="https://www.setf.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-setf-red font-semibold hover:text-setf-red-dark text-sm"
            >
              View offers
              <span className="ml-2" aria-hidden>→</span>
            </Link>
          </div>
          {capabilityImages && capabilityImages.length > 0 && (
            <div className="grid grid-cols-2 gap-3">
              {capabilityImages.slice(0, 4).map((src, index) => (
                <div
                  key={src}
                  className={`relative overflow-hidden rounded-lg bg-gray-200 ${
                    index === 0 ? 'col-span-2 h-40' : 'h-28'
                  }`}
                >
                  <Image src={src} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className={sectionY}>
        <div className={`max-w-7xl mx-auto ${containerPx}`}>
          <div
            className={`bg-setf-black text-white rounded-2xl relative overflow-hidden ${
              isMobile ? 'p-6' : 'p-10 lg:p-16'
            }`}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-setf-red/25 rounded-full -mr-32 -mt-32" />
            <div className="relative z-10 max-w-3xl">
              <p className="text-setf-red text-xs font-semibold tracking-[0.2em] uppercase mb-2">
                Customer support
              </p>
              <h2 className={`font-bold mb-4 ${isMobile ? 'text-xl' : 'text-3xl'}`}>
                We&apos;re here when you need us
              </h2>
              <p
                className={`text-gray-200 mb-3 ${isMobile ? 'text-sm' : 'text-lg'}`}
                data-contentful-entry-id={hotelData.sys.id}
                data-contentful-field-id="location"
              >
                {fields.location}
              </p>
              <p className={`text-gray-300 leading-relaxed ${isMobile ? 'text-sm' : ''}`}>
                Call{' '}
                <a href="tel:18886881166" className="text-white underline">
                  1.888.688.1166
                </a>{' '}
                Mon–Fri, 8am–6pm ET.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={`${isMobile ? 'py-8' : 'py-16'} border-t border-setf-border bg-white`}>
        <div className={`max-w-7xl mx-auto ${containerPx} text-center`}>
          <h2 className={`font-bold text-setf-black mb-4 ${isMobile ? 'text-lg' : 'text-2xl sm:text-3xl'}`}>
            Ready to manage your account?
          </h2>
          <Link
            href="https://www.setf.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex bg-setf-red text-white font-semibold rounded hover:bg-setf-red-dark transition-colors ${
              isKiosk ? 'px-12 py-5 text-xl' : isMobile ? 'px-6 py-3 text-sm' : 'px-10 py-4 text-lg'
            }`}
          >
            Visit setf.com
          </Link>
        </div>
      </section>

      <footer className={`bg-setf-black text-gray-400 text-center ${isMobile ? 'py-4 text-xs' : 'py-8 text-sm'}`}>
        <p>
          Content powered by Contentful ·{' '}
          <Link
            href="https://www.setf.com/"
            className="text-setf-red hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Southeast Toyota Finance
          </Link>
        </p>
      </footer>
    </div>
  );
}