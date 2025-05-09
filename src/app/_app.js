import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

import '../styles/globals.css';
import AuthProvider from '@/Components/AuthProvider';
import MetaPixel from '@/Components/metaPixel';

function MyApp({ Component, pageProps }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <MetaPixel />
        <Component {...pageProps} />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default MyApp;
