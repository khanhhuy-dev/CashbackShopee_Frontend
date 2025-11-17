'use client';

import React, { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import authStore from '@/src/store/authStore';

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    authStore.getState().hydrate();
  }, []);

  return (
    <>
      {children}
      <Toaster position="top-right" />
    </>
  );
}
