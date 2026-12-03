import { projects } from '../data/projects.js';

export const SITE_URL = 'https://www.onxstudio.com';
export const SITE_NAME = 'ONX Studio';
export const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;
export const PUBLISHED = '2026-12-03';

const HOME_TITLE = 'ONX Studio Video Editing Agency';
const HOME_DESCRIPTION =
  'ONX Studio edits, grades, and designs motion for brands and creators. Commercials, reels, long-form, and AI-assisted post, delivered worldwide from India.';

const organization = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: DEFAULT_IMAGE,
  image: DEFAULT_IMAGE,
  email: 'theonxstudio@gmail.com',
  telephone: '+91-84269-80385',
  description: HOME_DESCRIPTION,
  areaServed: 'Worldwide',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'IN',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  sameAs: ['https://wa.me/918426980385'],
};

function absolute(path) {
  if (!path || path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

function normalize(pathname) {
  if (!pathname) return '/';
  const path = pathname.split('?')[0].split('#')[0];
  if (path.length > 1 && path.endsWith('/')) return path.slice(0, -1);
  return path || '/';
}

function page({
  title,
  description,
  path,
  noindex = false,
  type = 'website',
  video = null,
  jsonLd = null,
  status = 200,
}) {
  return {
    title,
    description,
    canonical: absolute(path),
    robots: noindex ? 'noindex, follow' : 'index, follow',
    type,
    image: DEFAULT_IMAGE,
    video,
    jsonLd,
    status,
  };
}

export function pageSeo(pathname) {
  const path = normalize(pathname);

  if (path === '/') {
    return page({
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      path: '/',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: SITE_NAME,
            description: HOME_DESCRIPTION,
            publisher: { '@id': `${SITE_URL}/#organization` },
            inLanguage: 'en',
          },
          organization,
        ],
      },
    });
  }

  if (path === '/work') {
    return page({
      title: 'Selected Work, ONX Studio',
      description:
        'Watch selected work from ONX Studio: commercials, reels, color grades, and motion pieces cut for brands and creators.',
      path,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Selected work by ONX Studio',
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: project.title,
          url: `${SITE_URL}/work/${project.slug}`,
        })),
      },
    });
  }

  if (path === '/contact') {
    return page({
      title: 'Start a Project, ONX Studio',
      description:
        'Start a video project with ONX Studio. Send a brief and we reply within one business day. Email theonxstudio@gmail.com or call +91 84269 80385.',
      path,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact ONX Studio',
        url: absolute(path),
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      },
    });
  }

  if (path === '/resources') {
    return page({
      title: 'Resources, ONX Studio',
      description:
        'Studio resources from ONX Studio, including workflow notes and project briefs. New guides are on the way.',
      path,
      noindex: true,
    });
  }

  if (path.startsWith('/work/')) {
    const slug = decodeURIComponent(path.slice('/work/'.length));
    const project = projects.find((item) => item.slug === slug);

    if (!project) {
      return page({
        title: 'Project Not Found, ONX Studio',
        description: 'That project is not on ONX Studio. Browse the selected work or return home.',
        path,
        noindex: true,
        status: 404,
      });
    }

    const description = `${project.title} is an ${project.category.toLowerCase()} by ONX Studio. ${project.tag}. Video editing, color, and motion for brands and creators.`;
    const videoUrl = absolute(project.videoUrl);

    return page({
      title: `${project.title}, ONX Studio`,
      description,
      path,
      type: 'video.other',
      video: videoUrl,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` },
              { '@type': 'ListItem', position: 3, name: project.title, item: absolute(path) },
            ],
          },
          {
            '@type': 'VideoObject',
            name: project.title,
            description,
            thumbnailUrl: DEFAULT_IMAGE,
            contentUrl: videoUrl,
            embedUrl: absolute(path),
            uploadDate: PUBLISHED,
            publisher: {
              '@type': 'Organization',
              name: SITE_NAME,
              logo: { '@type': 'ImageObject', url: DEFAULT_IMAGE },
            },
          },
        ],
      },
    });
  }

  return page({
    title: 'Page Not Found, ONX Studio',
    description: 'This page is not on ONX Studio. Browse the work or head back home.',
    path,
    noindex: true,
    status: 404,
  });
}

export function jsonLdString(data) {
  if (!data) return '';
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
