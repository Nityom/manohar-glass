import { ArrowUpRight } from 'lucide-react';
import { email, showroom, whatsApp, workshop } from '../content';
import { LinkButton } from '../ui';
import EnquiryForm from './EnquiryForm';

export default function Contact() {
  const showroomMap = process.env.SHOWROOM_MAP_URL || 'https://www.google.com/maps/dir/?api=1&destination=20.7473464%2C78.5985952';
  const workshopMap = process.env.WORKSHOP_MAP_URL;
  return <section id="contact" className="contact section-space">
    <div className="wrap">
      
      <div className="contact-header"><h2 className="display-title">Request a glass quote</h2><p className="section-copy">Send us the measurements, material, or finish you have in mind. We’ll continue the conversation on WhatsApp.</p></div>
      <div className="contact-grid">
        <div className="contact-details">
          <div className="contact-names">
            <div><p>Mohan S. Jumde <span>· Proprietor</span></p><a href="tel:+919422141442">+91 94221 41442 <ArrowUpRight size={14} aria-hidden="true" /></a></div>
            <div><p>Chetan S. Jumde</p><a href="tel:+919372141442">+91 93721 41442 <ArrowUpRight size={14} aria-hidden="true" /></a></div>
          </div>
          <a className="contact-email" href={`mailto:${email}`}>{email} <ArrowUpRight size={14} aria-hidden="true" /></a>
          <div className="contact-addresses">
            <div><h3 className="eyebrow">Showroom</h3><address>{showroom}.</address><LinkButton href={showroomMap} variant="text" external>{process.env.SHOWROOM_MAP_URL ? 'Get directions' : 'Directions to Gandhi Hospital'}</LinkButton></div>
            <div><h3 className="eyebrow">Workshop</h3><address>{workshop}.</address><LinkButton href={workshopMap || 'tel:+919422141442'} variant="text" external={!!workshopMap}>{workshopMap ? 'Get directions' : 'Call for workshop directions'}</LinkButton></div>
          </div>
          <LinkButton href={whatsApp} variant="outline" external>WhatsApp us</LinkButton>
        </div>
        <EnquiryForm />
      </div>
    </div>
  </section>;
}
