import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { MantineProvider } from '@mantine/core';
import { emotionTransform, MantineEmotionProvider } from '@mantine/emotion';

import ScrollToTop from './Components/ScrollToTop';
import TrackRedirectLinks from './Components/TrackRedirectLinks';
import AppRoutes from './Lib/Routes/AppRoutes';
import NetworkStatus from 'Components/NetworkStatus';
import ReloadPrivileges from 'Components/ReloadPrivileges';
import { theme } from 'Lib/theme';

function App() {
  return (
    <NetworkStatus>
      <div className='App'>
        <ToastContainer />
        <MantineProvider theme={theme} stylesTransform={emotionTransform}>
          <MantineEmotionProvider>
          <ScrollToTop />
          <TrackRedirectLinks />
          <ReloadPrivileges>
            <AppRoutes />
          </ReloadPrivileges>
          </MantineEmotionProvider>
        </MantineProvider>
      </div>
    </NetworkStatus>
  );
}

export default App;
