
import MetaPixel from '@/Components/metaPixel';
import AuthProvider from '../path-to-your-provider/AuthProvider'; // Adjust path accordingly
import '../styles/globals.css'; 

function MyApp({ Component, pageProps }) {
  return (
    <AuthProvider>
      <MetaPixel /> 
      <Component {...pageProps} /> 
    </AuthProvider>
  );
}

export default MyApp;
