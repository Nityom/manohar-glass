'use client';

import { Move, RotateCcw } from 'lucide-react';
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { finishes } from '../content';
import SceneViewport from '../three/SceneViewport';
import type { Motion } from '../three/GlassScene';

const limit = (value: number, max: number) => Math.min(max, Math.max(-max, value));

export default function MaterialLab() {
  const [selected, setSelected] = useState(0);
  const [angle, setAngle] = useState({ x: 0, y: 0, revision: 0 });
  const [dragging, setDragging] = useState(false);
  const motion = useRef<Motion>({ x: 0, y: 0 });
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const finish = finishes[selected];

  function orient(x: number, y: number) {
    const next = { x: limit(x, 1.55), y: limit(y, .7) };
    motion.current = next;
    setAngle((previous) => ({ ...next, revision: previous.revision + 1 }));
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || drag.current) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current || drag.current.id !== event.pointerId) return;
    const { x, y } = motion.current;
    orient(x + (event.clientX - drag.current.x) * .012, y + (event.clientY - drag.current.y) * .011);
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function stop() { drag.current = null; setDragging(false); }

  function rotate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    const { x, y } = motion.current;
    switch (event.key) {
      case 'ArrowLeft': orient(x - .16, y); break;
      case 'ArrowRight': orient(x + .16, y); break;
      case 'ArrowUp': orient(x, y - .12); break;
      case 'ArrowDown': orient(x, y + .12); break;
      case 'Home': orient(0, 0); break;
      default: return;
    }
    event.preventDefault();
  }

  return <section id="materials" className="material section-space">
    <div className="wrap material-grid">
      <div className="material-copy">
        <h2 className="display-title">Compare glass finishes</h2>
        <p className="section-copy">See how the same glass takes on a different character with each finish.</p>
        <div className="finish-buttons" role="group" aria-label="Glass finish">{finishes.map((item, index) => <button key={item.name} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.name}</button>)}</div>
        <div className="finish-description" aria-live="polite"><h3>{finish.title}</h3><p>{finish.text}</p></div>
      </div>
      <div className="material-right">
        <div className={`material-stage${dragging ? ' is-dragging' : ''}`} role="group" tabIndex={0} aria-label={`${finish.title} preview`} aria-describedby="rotate-help"
          onPointerDown={start} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop} onKeyDown={rotate}>
          <SceneViewport motion={motion} finish={selected} revision={angle.revision} fallback={
            <div className={`sample-fallback finish-${selected}`} style={{ '--turn-x': `${angle.x * 21}deg`, '--turn-y': `${angle.y * 23}deg`, '--sample-color': finish.color } as CSSProperties}><div /></div>
          } />
          <span className="stage-specimen eyebrow">Sample / 0{selected + 1}</span>
          <span className="stage-cross" aria-hidden="true">+</span>
        </div>
        <div className="stage-controls flex items-center justify-between">
          <span id="rotate-help"><Move size={15} aria-hidden="true" />Drag or use arrow keys to rotate</span>
          <button type="button" onClick={() => orient(0, 0)}><RotateCcw size={15} aria-hidden="true" />Reset view</button>
        </div>
      </div>
    </div>
  </section>;
}
