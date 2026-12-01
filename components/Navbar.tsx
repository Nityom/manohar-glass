'use client';

import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navigation } from './content';
import SoundToggle from './SoundToggle';
import ThemeToggle from './ThemeToggle';
import { Brand, LinkButton } from './ui';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState('#home');
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const sections = navigation.map(([, link]) => document.querySelector<HTMLElement>(link));
    const update = () => {
      setScrolled(window.scrollY > 22);
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        const last = sections.at(-1);
        if (last) {
          setCurrent(`#${last.id}`);
          return;
        }
      }
      const marker = window.scrollY + 160;
      const active = sections.findLast((section) => {
        if (!section) return false;
        const top = section.getBoundingClientRect().top + window.scrollY;
        return top <= marker;
      });
      if (active) setCurrent(`#${active.id}`);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => { if (query.matches) menu.current?.close(); };
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  function openMenu() {
    if (!menu.current || menu.current.open) return;
    menu.current.showModal();
    setOpen(true);
  }

  function closeMenu() {
    menu.current?.close();
  }

  function handleDialogClick(event: React.MouseEvent<HTMLDialogElement>) {
    const target = event.target as HTMLElement;
    if (target.closest('a')) {
      closeMenu();
      return;
    }

    // Fallback light-dismiss for browsers without native dialog closedby="any" (e.g. Safari).
    const dialog = menu.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype || event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) closeMenu();
  }

  return <>
    <header className={`site-header${scrolled ? ' site-header-scrolled' : ''}`}>
      <div className="header-inner wrap flex items-center justify-between">
        <Brand />
        <nav className="desktop-nav" aria-label="Primary">
          {navigation.map(([name, href]) => (
            <a key={href} href={href} aria-current={current === href ? 'location' : undefined}>
              {name}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <SoundToggle />
          <ThemeToggle />
          <div className="desktop-enquire"><LinkButton href="#contact" variant="outline">Enquire</LinkButton></div>
          <button
            className="menu-trigger"
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={openMenu}
          >
            <Menu aria-hidden="true" size={22} strokeWidth={1.5} />
            <span className="menu-trigger-label">Menu</span>
          </button>
        </div>
      </div>
    </header>
    <dialog
      id="mobile-navigation"
      ref={menu}
      className="mobile-menu"
      aria-label="Navigation"
      {...({ closedby: 'any' } as Record<string, unknown>)}
      onClose={() => setOpen(false)}
      onClick={handleDialogClick}
    >
      <div className="mobile-menu-top flex items-center justify-between">
        <Brand />
        <button type="button" className="menu-trigger" onClick={closeMenu} aria-label="Close menu" autoFocus>
          <X size={24} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Mobile primary">
        {navigation.map(([name, href]) => (
          <a key={href} href={href} aria-current={current === href ? 'location' : undefined}>
            <span>{name}</span>
            <ArrowUpRight aria-hidden="true" size={22} strokeWidth={1.3} />
          </a>
        ))}
      </nav>
      <div className="mobile-menu-footer">
        <LinkButton href="#contact" variant="solid">Enquire now</LinkButton>
        <p className="eyebrow">Wardha, Maharashtra</p>
      </div>
    </dialog>
  </>;
}
