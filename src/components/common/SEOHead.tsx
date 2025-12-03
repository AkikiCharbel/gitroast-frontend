import { useEffect } from 'react';
import type { ReactElement } from 'react';

import { APP_DESCRIPTION, APP_NAME, APP_URL } from '@/lib/constants';
import type { Analysis } from '@/types/analysis';

interface SEOHeadProps {
  title?: string;
  description?: string;
  analysis?: Analysis;
}

/**
 * SEO Head component for managing document metadata
 * Updates document title and meta tags
 */
export function SEOHead({ title, description, analysis }: SEOHeadProps): ReactElement | null {
  const pageTitle = analysis
    ? `${analysis.username} scored ${analysis.overall_score}/100 on ${APP_NAME}`
    : title
      ? `${title} | ${APP_NAME}`
      : APP_NAME;

  const pageDescription = analysis
    ? `See how ${analysis.username}'s GitHub profile scores: ${analysis.first_impression.slice(0, 150)}...`
    : description ?? APP_DESCRIPTION;

  const ogImage = analysis
    ? `${APP_URL}/api/og/${analysis.id}`
    : `${APP_URL}/og-default.png`;

  useEffect(() => {
    // Update document title
    document.title = pageTitle;

    // Update or create meta tags
    updateMetaTag('description', pageDescription);
    updateMetaTag('og:title', pageTitle);
    updateMetaTag('og:description', pageDescription);
    updateMetaTag('og:image', ogImage);
    updateMetaTag('og:url', window.location.href);
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', pageTitle);
    updateMetaTag('twitter:description', pageDescription);
    updateMetaTag('twitter:image', ogImage);
  }, [pageTitle, pageDescription, ogImage]);

  return null;
}

/**
 * Helper function to update or create a meta tag
 */
function updateMetaTag(name: string, content: string): void {
  const isOgTag = name.startsWith('og:');
  const isTwitterTag = name.startsWith('twitter:');
  const attribute = isOgTag || isTwitterTag ? 'property' : 'name';

  let element = document.querySelector(`meta[${attribute}="${name}"]`);

  if (element === null) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}
