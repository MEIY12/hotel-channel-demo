'use client';

import { HotelPropertyEntry, HotelPropertyFields } from '@/types/contentful';
import Image from 'next/image';
import Link from 'next/link';
import SetfCorporateHome from '@/components/setf/SetfCorporateHome';
import SetfDrivenHeadline from '@/components/setf/SetfDrivenHeadline';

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

  if (layout === 'page') {
    return <SetfCorporateHome hotelData={hotelData} />;
  }

  const isMobile = layout === 'mobile';
  const isEmail = layout === 'email';
  const isKiosk = layout === 'kiosk';
  const stickyTop = isMobile || isEmail ? 'top-0' : 'top-14';

  const heroImageUrl = fields.heroImage?.fields?.file?.url
    ? `https:${fields.heroImage.fields.file.url}?w=1200&h=800&fit=fill`
    : null;

  return (
    <div className="font-inter bg-white min-h-full text-[#222]">
      <header className={`sticky ${stickyTop} z-40 bg-white border-b border-[#e8e8e8]`}>
        <div className="px-4 h-12 flex items-center justify-between">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/setf/setf-logo-fullcolor-2.svg" alt="SETF" className="h-6" />
          <Link href="https://www.setf.com/" className="text-xs font-bold text-setf-red uppercase">
            Sign in
          </Link>
        </div>
      </header>

      <div className="relative h-48 bg-neutral-200">
        {heroImageUrl && <Image src={heroImageUrl} alt="" fill className="object-cover" />}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <SetfDrivenHeadline size="sm" onDark className="text-white" />
          <p
            className="text-xs mt-2 opacity-90 line-clamp-3"
            data-contentful-entry-id={hotelData.sys.id}
            data-contentful-field-id="heroHeadline"
          >
            {fields.heroHeadline}
          </p>
        </div>
      </div>

      {isEmail ? (
        <div className="p-4">
          <SetfDrivenHeadline size="md" className="mb-3" />
          <p
            className="text-sm text-gray-700"
            data-contentful-entry-id={hotelData.sys.id}
            data-contentful-field-id="heroHeadline"
          >
            {fields.heroHeadline}
          </p>
          <Link
            href="https://www.setf.com/"
            className="inline-block mt-4 bg-setf-red text-white px-6 py-3 text-sm font-bold"
          >
            Manage your account
          </Link>
        </div>
      ) : (
        <div className={isKiosk ? 'p-8 space-y-4' : 'p-4 space-y-3'}>
          {fields.keyAmenities?.slice(0, 4).map((item) => (
            <Link
              key={item}
              href="https://www.setf.com/"
              className="block p-4 border border-[#e5e5e5] rounded font-semibold text-sm hover:border-setf-red"
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}