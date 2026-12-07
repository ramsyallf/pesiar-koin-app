'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from '@/context/AppContext';
import { RewardCelebrationModal } from '@/components/ui/RewardCelebrationModal';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        {children}
        <RewardCelebrationModal />
      </AppProvider>
    </MotionConfig>
  );
}
