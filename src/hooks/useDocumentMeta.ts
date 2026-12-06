import { useEffect } from 'react';
import { siteConfig } from '@/config/site.config';

interface PageMeta {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function setCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }

  element.setAttribute('href', href);
}

/**
 * Keeps per-route title, description, Open Graph/Twitter tags and canonical URL
 * in sync without pulling in a head-management dependency.
 */
export function useDocumentMeta({ title, description, path, noindex = false }: PageMeta) {
  useEffect(() => {
    document.title = title;

    const url = new URL(path, siteConfig.canonicalUrl).toString();

    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', `${siteConfig.name} — Portfolio`);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', siteConfig.ogImage);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', siteConfig.ogImage);
    setCanonical(url);
  }, [description, noindex, path, title]);
}
