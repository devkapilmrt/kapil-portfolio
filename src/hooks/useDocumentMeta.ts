import { useEffect } from 'react';
import { siteConfig } from '@/config/site.config';

interface PageMeta {
  title: string;
  description: string;
  path: string;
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
export function useDocumentMeta({ title, description, path }: PageMeta) {
  useEffect(() => {
    document.title = title;

    const url = new URL(path, siteConfig.canonicalUrl).toString();

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setCanonical(url);
  }, [description, path, title]);
}
