import React, { useLayoutEffect, useRef } from 'react';

interface FitNameProps {
  name?: string;
  className?: string;
}

const MIN_FONT_SIZE_PX = 12;

/** Keeps long names on one line on mobile (< 640px) by shrinking only as much as needed to fit. */
const FitName: React.FC<FitNameProps> = ({ name, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    let active = true;
    let lastWidth = -1;

    const fit = (force = false) => {
      if (!active) return;
      const available = parent.clientWidth;
      if (!force && available === lastWidth) return;
      lastWidth = available;

      el.style.fontSize = '';
      if (window.innerWidth >= 640 || !available) return;

      el.style.maxWidth = 'none';
      const maxSize = parseFloat(getComputedStyle(el).fontSize);
      const naturalWidth = el.getBoundingClientRect().width;

      if (naturalWidth > available) {
        let size = Math.max(MIN_FONT_SIZE_PX, Math.floor((maxSize * available) / naturalWidth));
        el.style.fontSize = `${size}px`;
        while (size > MIN_FONT_SIZE_PX && el.getBoundingClientRect().width > available) {
          size -= 0.5;
          el.style.fontSize = `${size}px`;
        }
      }
      el.style.maxWidth = '';
    };

    fit(true);

    const observer = new ResizeObserver(() => fit());
    observer.observe(parent);
    document.fonts?.ready.then(() => fit(true));

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [name]);

  return (
    <span ref={ref} className={className}>
      {name}
    </span>
  );
};

export default FitName;
