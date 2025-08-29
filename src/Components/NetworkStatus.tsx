import appEmitter, { AppEmitTypes } from 'Lib/event-emitter';
import React, { useState, useEffect, ReactNode } from 'react';

interface NetworkStatusProps {
  children: ReactNode; // Accepts children elements
}

export default function NetworkStatus({ children }: NetworkStatusProps) {
  const [isNetworkAvailable, setIsNetworkAvailable] = useState<boolean>(
    navigator.onLine
  );

  const [isApiUnavailable, setApiUnavailable] = useState<boolean>(false);

  // Monitor network status
  useEffect(() => {
    const handleOnline = () => setIsNetworkAvailable(true);
    const handleOffline = () => setIsNetworkAvailable(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // UNAUTHENTICATED
    appEmitter.on(AppEmitTypes.API_UN_AVAILABLE, () => {
      setApiUnavailable(true);
    });

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <>
      {isApiUnavailable && (
        <div
          className='fixed top-0 bottom-0 w-full z-10'
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
          <div className='flex items-center justify-center h-screen text-white'>
            <div className='text-center'>
              <h2 className='text-2xl font-bold'>API Server Unavailable</h2>
              <p className='text-lg'>Please try again after some time.</p>
            </div>
          </div>
        </div>
      )}
      {!isNetworkAvailable && (
        <div
          className='fixed top-0 bottom-0 w-full z-10'
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
          <div className='flex items-center justify-center h-screen text-white'>
            <div className='text-center'>
              <h2 className='text-2xl font-bold'>Network Unavailable</h2>
              <p className='text-lg'>Please check your internet connection.</p>
            </div>
          </div>
        </div>
      )}
      {children}
    </>
  );
}
