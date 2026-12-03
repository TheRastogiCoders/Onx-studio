import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { jsonLdString, pageSeo } from '../lib/seo';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!content) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = pageSeo(pathname);
    document.title = seo.title;
    setMeta('name', 'description', seo.description);
    setMeta('name', 'robots', seo.robots);
    setMeta('name', 'googlebot', seo.robots);
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', seo.canonical);
    setMeta('property', 'og:type', seo.type);
    setMeta('property', 'og:image', seo.image);
    setMeta('property', 'og:image:alt', 'ONX Studio logo');
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
    setMeta('name', 'twitter:image', seo.image);
    setMeta('name', 'twitter:image:alt', 'ONX Studio logo');
    setMeta('property', 'og:video', seo.video);
    setMeta('property', 'og:video:type', seo.video ? 'video/mp4' : '');

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', seo.canonical);

    let script = document.getElementById('seo-jsonld');
    if (seo.jsonLd) {
      if (!script) {
        script = document.createElement('script');
        script.id = 'seo-jsonld';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = jsonLdString(seo.jsonLd);
    } else {
      script?.remove();
    }
  }, [pathname]);

  return null;
}
