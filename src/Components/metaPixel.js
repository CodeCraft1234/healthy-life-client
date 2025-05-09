'use client';

import { useEffect, useState } from 'react';

const MetaPixel = () => {
  const [validPixels, setValidPixels] = useState([]);

  useEffect(() => {
    const fetchPixels = async () => {
      try {
        const response = await fetch('https://shokherbazar-server-three.vercel.app/pixel');
        const data = await response.json();
        
        // Extract pixel IDs from the response
        const pixelIds = data.map(pixel => pixel.pixelId);
        setValidPixels(pixelIds);
      } catch (error) {
        console.error('Error fetching pixel IDs:', error);
      }
    };

    fetchPixels();
  }, []);

  useEffect(() => {
    if (validPixels.length > 0) {
      // Create base Meta Pixel script
      const scriptBase = document.createElement('script');
      scriptBase.innerHTML = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
      `;
      document.head.appendChild(scriptBase);

      // Inject tracking scripts for each valid pixel
      validPixels.forEach(pixel => {
        const initScript = document.createElement('script');
        initScript.innerHTML = `
          fbq('init', '${pixel}');
          fbq('track', 'PageView');
        `;
        document.head.appendChild(initScript);
      });

      // Cleanup scripts when the component unmounts
      return () => {
        document.head.removeChild(scriptBase);
        validPixels.forEach(pixel => {
          const cleanupScript = document.createElement('script');
          cleanupScript.innerHTML = `fbq('untrack', '${pixel}');`;
          document.head.appendChild(cleanupScript);
        });
      };
    }
  }, [validPixels]);

  return null; // This component does not render anything in the UI
};

export default MetaPixel;
