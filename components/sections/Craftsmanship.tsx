'use client';

import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { craft } from '../content';

export default function Craftsmanship() {
  const [step, setStep] = useState(0);
  const current = craft[step];
  return <section id="craftsmanship" className="craft section-space">
    <div className="wrap">
      <div className="section-intro">
        <div><h2 className="display-title">From cut to fitting</h2></div>
        <p className="section-copy">See how we cut, polish, finish, and fit glass to the measurements of your project.</p>
      </div>
      <div className="craft-layout">
        <div className="craft-image photo-frame">
          <Image key={current.image} src={`/images/${current.image}.webp`} alt={current.alt} fill sizes="(max-width: 800px) 100vw, 58vw" />
          <div className="craft-image-caption"><span className="eyebrow">Step 0{step + 1} / 04</span><span>Process illustration</span></div>
        </div>
        <div className="craft-list" role="group" aria-label="Craftsmanship stages">
          {craft.map((item, index) => <div className={`craft-step${index === step ? ' craft-active' : ''}`} key={item.name}>
            <button type="button" onClick={() => setStep(index)} aria-expanded={step === index} aria-controls={`step-${index}`}>
              <span className="eyebrow">0{index + 1}</span><span>{item.name}</span><ChevronRight size={19} strokeWidth={1.4} aria-hidden="true" />
            </button>
            <p id={`step-${index}`} hidden={index !== step}>{item.text}</p>
          </div>)}
        </div>
      </div>
    </div>
  </section>;
}
