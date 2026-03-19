import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function useScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }

    const targetId = decodeURIComponent(location.hash.slice(1));

    window.requestAnimationFrame(() => {
      const element = document.getElementById(targetId);

      if (element) {
        element.scrollIntoView();
      } else {
        window.scrollTo(0, 0);
      }
    });
  }, [location.hash, location.pathname]);
}
