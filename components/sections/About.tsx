import Image from 'next/image';

export default function About() {
  return <section id="about" className="about section-space">
    <div className="wrap about-layout">
      <div className="about-image photo-frame"><Image src="/images/edges.webp" alt="Fine platinum highlights along layered polished glass edges" fill sizes="(max-width: 740px) 100vw, 50vw" /></div>
      <div className="about-content">
        <h2 className="display-title">Glasswork in Wardha</h2>
        <p className="section-copy">Mohan Glass Decor cuts and finishes glass in Wardha. Visit our showroom to compare samples for mirrors, decorative glass, etching, and UV printing, or bring the dimensions of an opening you need fitted.</p>
        <p className="about-signature eyebrow">Mohan Glass Decor · Wardha</p>
      </div>
    </div>
  </section>;
}
