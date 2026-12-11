import { useCallback, useEffect, useState } from 'react';

export type NavSection =
  | 'home'
  | 'about'
  | 'services'
  | 'solutions'
  | 'projects'
  | 'careers'
  | 'contact';

export type RoutePath =
  | '/'
  | '/about-us'
  | '/company-profile'
  | '/our-team'
  | '/our-services'
  | '/ai-ml-solutions'
  | '/data-science'
  | '/projects-portfolio'
  | '/careers'
  | '/internship-opportunities'
  | '/hr-employee-info'
  | '/news-updates'
  | '/faq'
  | '/contact-us'
  | '/privacy-legal';

export interface RouteMeta {
  path: RoutePath;
  title: string;
  section: NavSection;
}

export const ROUTES: Record<RoutePath, RouteMeta> = {
  '/': {
    path: '/',
    title: 'Home — AIML Labs Private Limited',
    section: 'home',
  },
  '/about-us': {
    path: '/about-us',
    title: 'About Us — AIML Labs Private Limited',
    section: 'about',
  },
  '/company-profile': {
    path: '/company-profile',
    title: 'Company Profile — AIML Labs Private Limited',
    section: 'about',
  },
  '/our-team': {
    path: '/our-team',
    title: 'Our Team — AIML Labs Private Limited',
    section: 'about',
  },
  '/our-services': {
    path: '/our-services',
    title: 'Our Services — AIML Labs Private Limited',
    section: 'services',
  },
  '/ai-ml-solutions': {
    path: '/ai-ml-solutions',
    title: 'AI & Machine Learning Solutions — AIML Labs Private Limited',
    section: 'solutions',
  },
  '/data-science': {
    path: '/data-science',
    title: 'Data Science — AIML Labs Private Limited',
    section: 'solutions',
  },
  '/projects-portfolio': {
    path: '/projects-portfolio',
    title: 'Projects & Portfolio — AIML Labs Private Limited',
    section: 'projects',
  },
  '/careers': {
    path: '/careers',
    title: 'Careers — AIML Labs Private Limited',
    section: 'careers',
  },
  '/internship-opportunities': {
    path: '/internship-opportunities',
    title: 'Internship Opportunities — AIML Labs Private Limited',
    section: 'careers',
  },
  '/hr-employee-info': {
    path: '/hr-employee-info',
    title: 'Recruitment & HR Desk — AIML Labs Private Limited',
    section: 'careers',
  },
  '/news-updates': {
    path: '/news-updates',
    title: 'News & Updates — AIML Labs Private Limited',
    section: 'about',
  },
  '/faq': {
    path: '/faq',
    title: 'FAQ — AIML Labs Private Limited',
    section: 'about',
  },
  '/contact-us': {
    path: '/contact-us',
    title: 'Contact Us — AIML Labs Private Limited',
    section: 'contact',
  },
  '/privacy-legal': {
    path: '/privacy-legal',
    title: 'Privacy Policy & Legal — AIML Labs Private Limited',
    section: 'about',
  },
};

export function normalizeRoute(rawPath: string): RoutePath {
  const cleaned = rawPath.replace(/\/+$/, '') || '/';
  if (cleaned in ROUTES) {
    return cleaned as RoutePath;
  }
  return '/';
}

export function useAppRouter() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizeRoute(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = ROUTES[currentPath].title;
  }, [currentPath]);

  const navigate = useCallback((path: RoutePath) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return {
    currentPath,
    routeMeta: ROUTES[currentPath],
    navigate,
  };
}
