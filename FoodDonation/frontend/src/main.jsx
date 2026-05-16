import React from 'react';
import ReactDOM from 'react-dom/client';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App';

import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import './index.css';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <MantineProvider
        theme={{
          primaryColor: 'green',
          fontFamily: 'Inter, system-ui, sans-serif',
          defaultRadius: 'md',
          colors: {
            green: [
              '#f0fdf4',
              '#dcfce7',
              '#bbf7d0',
              '#86efac',
              '#4ade80',
              '#22c55e',
              '#16a34a',
              '#15803d',
              '#166534',
              '#14532d',
            ],
          },
        }}
      >
        <Notifications position="top-right" />
        <App />
      </MantineProvider>
    </GoogleOAuthProvider>
  </React.StrictMode>
);
