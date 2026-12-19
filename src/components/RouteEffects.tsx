import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ACTIVITY_ROUTES } from '../routes';

const SITE_NAME = 'South Weber 1st Ward';

const PAGE_TITLES: Record<string, string> = {
  '/info': 'General Info',
  '/program': 'Sacrament Program',
  '/activities': 'Activities',
  ...Object.fromEntries(
    ACTIVITY_ROUTES.map(({ path, label }) => [`/activities/${path}`, label]),
  ),
};

/** Scrolls to the top and updates the browser tab title on every page change. */
const RouteEffects = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const page = PAGE_TITLES[pathname.replace(/\/$/, '')];
    document.title = page ? `${page} · ${SITE_NAME}` : SITE_NAME;
  }, [pathname]);

  return null;
};

export default RouteEffects;
