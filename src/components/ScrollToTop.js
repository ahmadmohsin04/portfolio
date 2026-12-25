import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/* A new page opens at its top, or at the section its link names. Within
   the page the move is animated, so it is clear where you have gone. */
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef(null);

  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = samePage && !calm ? 'smooth' : 'instant';
    const target = hash && document.getElementById(hash.slice(1));

    if (target) target.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [pathname, hash, key]);

  return null;
};

export default ScrollToTop;
