import { appStore } from 'Lib/appStore';
import { getCurentUserLogin } from 'Page/Auth/Login/currentUserHelper';
import { ReactNode, useEffect, useState } from 'react';

export default function ReloadPrivileges({ children }: { children: ReactNode }) {
  const [isReloaded, setIsReloaded] = useState(false);

  useEffect(() => {
    const store = appStore.get();
    if (!store.loginResponse?.token) {
      return;
    }

    // Check if page is reloaded
    if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
      setIsReloaded(true);
    }
  }, []);

  useEffect(() => {
    if (isReloaded) {
      const fetchUserData = async () => {
       await getCurentUserLogin();
      };
      fetchUserData();
    }
  }, [isReloaded]);

  return <>{children}</>;
}
