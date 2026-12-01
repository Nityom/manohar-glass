import { ArrowUp } from 'lucide-react';
import { collections, email, navigation } from './content';
import { Brand } from './ui';

export default function Footer() {
  return <footer className="footer">
    <div className="wrap">
      <div className="footer-grid">
        <div><Brand footer /><p className="footer-tagline">Clear vision. Beautiful reflections.</p></div>
        <nav aria-label="Footer navigation"><p className="eyebrow">Explore</p>{navigation.slice(1).map(([name, href]) => <a key={href} href={href}>{name}</a>)}</nav>
        <nav aria-label="Service collections"><p className="eyebrow">Collections</p>{collections.map((item) => <a key={item.id} href={`#${item.id}`}>{item.title}</a>)}</nav>
        <div className="footer-contact"><p className="eyebrow">Get in touch</p><a href="tel:+919422141442">+91 94221 41442</a><a href={`mailto:${email}`}>{email}</a><p>Wardha, Maharashtra</p></div>
      </div>
      <div className="footer-meta"><p>© {new Date().getFullYear()} Mohan Glass Decor</p><a href="#home" className="flex items-center gap-2">Back to top <ArrowUp size={15} strokeWidth={1.6} aria-hidden="true" /></a></div>
    </div>
    <div className="footer-word" aria-hidden="true">MOHAN GLASS DECOR</div>
  </footer>;
}
