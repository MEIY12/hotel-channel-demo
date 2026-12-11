'use client';

import { createContext, useContext, type ReactNode } from 'react';

export type OfferImageMode = 'crop' | 'fit';

const SetfPresentationContext = createContext<{ offerImageMode: OfferImageMode }>({
  offerImageMode: 'crop',
});

export function SetfPresentationProvider({
  offerImageMode,
  children,
}: {
  offerImageMode: OfferImageMode;
  children: ReactNode;
}) {
  return (
    <SetfPresentationContext.Provider value={{ offerImageMode }}>{children}</SetfPresentationContext.Provider>
  );
}

export function useSetfPresentation() {
  return useContext(SetfPresentationContext);
}