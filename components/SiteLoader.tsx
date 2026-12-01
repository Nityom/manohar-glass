'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function SiteLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const finish = () => setReady(true);
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    const timeout = window.setTimeout(finish, 5000);
    return () => {
      window.removeEventListener('load', finish);
      window.clearTimeout(timeout);
    };
  }, []);

  return <div className={`site-loader${ready ? ' is-ready' : ''}`} aria-hidden="true">
    <div className="site-loader-mark">
      <Image src="/images/logo.png" alt="" width={145} height={120} priority className="site-loader-logo" />
    </div>
  </div>;
}
