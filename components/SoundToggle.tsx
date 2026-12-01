'use client';

import { useFilmSound } from './FilmSound';

export default function SoundToggle() {
  const { enabled, audible, unavailable, toggle } = useFilmSound();

  return <>
    <button
      type="button"
      className="sound-toggle eyebrow"
      aria-pressed={enabled}
      data-audible={audible || undefined}
      aria-describedby={unavailable ? 'sound-status' : undefined}
      title={unavailable ? 'Sound is unavailable' : 'Sound follows the opening film'}
      onClick={toggle}
    >
      <span className="sound-bars" aria-hidden="true"><span /><span /><span /><span /></span>
      <span>Sound</span>
    </button>
    <span id="sound-status" className="sr-only" role="status">{unavailable ? 'Sound is unavailable.' : ''}</span>
  </>;
}
