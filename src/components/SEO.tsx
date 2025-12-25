import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

const BASE_URL = 'https://www.enkhfinance.mn';
const DEFAULT_IMAGE = `${BASE_URL}/og-image.png`;
const SITE_NAME = 'Энх Файнанс ББСБ';

export function SEO({
  title,
  description = 'Энх Файнанс ББСБ - Монголын тэргүүлэгч банк бус санхүүгийн байгууллага. Автомашины зээл, шуурхай зээл, бизнесийн зээл, итгэлцлийн үйлчилгээ.',
  keywords = 'Энх Файнанс, ББСБ, зээл, автомашины зээл, шуурхай зээл, бизнесийн зээл, итгэлцэл, Enkh Finance, NBFI, loan, Mongolia',
  image = DEFAULT_IMAGE,
  url = BASE_URL,
  type = 'website',
  noIndex = false,
}: SEOProps) {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} | Зээл, Итгэлцлийн Үйлчилгээ | Enkh Finance NBFI`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="mn_MN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Canonical */}
      <link rel="canonical" href={url} />
    </Helmet>
  );
}
