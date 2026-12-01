'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useRef, useState, type KeyboardEvent } from 'react';
import { gallery } from '../content';

export default function Gallery() {
  const [current, setCurrent] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const currentImage = gallery[current];
  const shift = (amount: number) => setCurrent((index) => (index + amount + gallery.length) % gallery.length);

  function browse(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      shift(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return <section id="gallery" className="gallery section-space">
    <div className="wrap">
      <div className="section-intro">
        <div><h2 className="display-title">Glass in interiors</h2></div>
        <p className="section-copy">See design concepts for glass partitions, mirrors, and printed finishes in kitchens and bathrooms.</p>
      </div>
      <div className="gallery-grid">
        {gallery.map((item, index) => <button type="button" className="gallery-tile photo-frame" key={item.image} onClick={() => { setCurrent(index); viewer.current?.showModal(); }} aria-label={`View ${item.title}`}>
          <Image src={`/images/${item.image}.webp`} alt={item.alt} fill sizes="(max-width: 600px) 50vw, (max-width: 900px) 48vw, 34vw" />
          <span className="gallery-caption"><span>{item.title}</span><ArrowUpRight size={19} strokeWidth={1.5} aria-hidden="true" /></span>
        </button>)}
      </div>
    </div>
    <dialog ref={viewer} className="gallery-viewer" aria-label="Glass concept gallery" onKeyDown={browse} onClick={(event) => { if (event.target === event.currentTarget) viewer.current?.close(); }}>
      <button type="button" className="viewer-close icon-button" onClick={() => viewer.current?.close()} aria-label="Close gallery"><X size={23} strokeWidth={1.5} /></button>
      <figure className="viewer-figure">
        <div className="viewer-image"><Image src={`/images/${currentImage.image}.webp`} alt={currentImage.alt} fill sizes="90vw" /></div>
        <figcaption aria-live="polite"><span>{currentImage.title}</span><span className="eyebrow">Concept image / {current + 1} of {gallery.length}</span></figcaption>
      </figure>
      <button type="button" className="viewer-prev icon-button" onClick={() => shift(-1)} aria-label="Previous image"><ArrowLeft size={21} strokeWidth={1.5} /></button>
      <button type="button" className="viewer-next icon-button" onClick={() => shift(1)} aria-label="Next image"><ArrowRight size={21} strokeWidth={1.5} /></button>
    </dialog>
  </section>;
}
