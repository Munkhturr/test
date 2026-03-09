import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description?: string;
}

export function useSEO({ title, description }: SEOProps) {
  useEffect(() => {
    // Update document title
    document.title = `${title} | Энх Файнанс ББСБ`;

    // Update meta description
    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', description);
    }

    // Cleanup - reset to default on unmount
    return () => {
      document.title = 'Энх Файнанс ББСБ | Enkh Finance NBFI';
    };
  }, [title, description]);
}
