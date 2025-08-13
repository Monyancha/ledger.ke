// app/providers.jsx
'use client';

import { useEffect } from 'react';
import { SessionProvider, useSession, signOut } from 'next-auth/react';
import AppProvider from './app-provider';
import { showNotification } from '@mantine/notifications';

function AutoLogoutController() {
  const { data: session } = useSession();

  useEffect(() => {
    if (!session?.expires) return;

    const expiresAt   = new Date(session.expires).getTime();
    const now         = Date.now();
    const msRemaining = expiresAt - now;

    if (msRemaining <= 0) {
      // already expired
      showNotification({
        title:  'Session Expired',
        message:'Your session has expired. Please log in again.',
        color:  'red',
      });
      signOut({ callbackUrl: '/' });
      return;
    }

    const timer = setTimeout(() => {
      showNotification({
        title:  'Session Expired',
        message:'Your session has expired. Please log in again.',
        color:  'red',
      });
      signOut({ callbackUrl: '/' });
    }, msRemaining);

    return () => clearTimeout(timer);
  }, [session]);

  return null;
}

export default function Providers({ children }) {
  return (
    <SessionProvider>
      <AppProvider>
        {/* <Notifications /> is already rendered inside AppProvider */}
        <AutoLogoutController />
        {children}
      </AppProvider>
    </SessionProvider>
  );
}
