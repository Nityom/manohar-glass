import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { collections } from '../content';
import { LinkButton } from '../ui';

export default function Collections() {
  return <section id="collections" className="collections section-space">
    <div className="wrap">
      <div className="section-intro">
        <div><h2 className="display-title">Glass and fitting services</h2></div>
        <p className="section-copy">Browse decorative glass, designer mirrors, toughened glass, hardware, and windows made to fit your opening.</p>
      </div>
      <div className="collections-grid">
        {collections.map((item, index) => <article className="collection" key={item.id} id={item.id}>
          <a href={`#detail-${item.id}`} className="collection-image photo-frame" aria-label={`Explore ${item.title}`}>
            <Image src={`/images/${item.image}.webp`} alt={item.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 650px" />
            <span className="photo-arrow" aria-hidden="true"><ArrowUpRight size={20} strokeWidth={1.4} /></span>
          </a>
          <div className="collection-info" id={`detail-${item.id}`}>
            <p className="collection-number">0{index + 1}</p>
            <div><h3>{item.id === 'reflections' || item.id === 'strength-precision' ? item.services[0] : item.title}</h3><p>{item.text}</p>
              <ul>{item.services.map((service) => <li key={service}>{service}</li>)}</ul>
              <LinkButton href={`/?service=${encodeURIComponent(item.title)}#contact`} variant="text">Enquire about {item.title}</LinkButton>
            </div>
          </div>
        </article>)}
      </div>
      <p className="image-credit">Collection imagery depicts design concepts.</p>
    </div>
  </section>;
}
