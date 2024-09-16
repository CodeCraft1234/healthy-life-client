import AuthProvider from '../path-to-your-provider/AuthProvider'; // Adjust path accordingly
import '../styles/globals.css'; 

function MyApp({ Components, pageProps }) {
  return (
    <AuthProvider>
      <Components {...pageProps} />
    </AuthProvider>
  );
}

export default MyApp;
