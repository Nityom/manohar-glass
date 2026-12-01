'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function SiteLoader() {
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let loaded = document.readyState === 'complete';
    let elapsed = 0;
    let dismissTimeout: number | undefined;
    const markLoaded = () => { loaded = true; };
    window.addEventListener('load', markLoaded, { once: true });
    const interval = window.setInterval(() => {
      elapsed += 50;
      const next = loaded && elapsed >= 1200 ? 100 : Math.min(90, Math.round(90 * (1 - Math.exp(-elapsed / 800))));
      setProgress(next);
      if (next === 100 || elapsed >= 5000) {
        window.clearInterval(interval);
        setProgress(100);
        dismissTimeout = window.setTimeout(() => setReady(true), 350);
      }
    }, 50);
    return () => {
      window.removeEventListener('load', markLoaded);
      window.clearInterval(interval);
      window.clearTimeout(dismissTimeout);
    };
  }, []);

  return <div className={`site-loader${ready ? ' is-ready' : ''}`} aria-hidden="true">
    <div className="site-loader-content">
      <div className="site-loader-mark">
        <svg className="site-loader-frame" viewBox="0 0 200 200" aria-hidden="true">
          <rect className="site-loader-frame-track" x="1" y="1" width="198" height="198" />
          <rect className="site-loader-frame-progress" x="1" y="1" width="198" height="198" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - progress} />
        </svg>
        <Image src="/images/logo.png" alt="" width={145} height={120} priority className="site-loader-logo" />
      </div>
      <p className="site-loader-progress">{progress}<span>%</span></p>
    </div>
  </div>;
}
