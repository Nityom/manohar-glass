'use client';

import dynamic from 'next/dynamic';
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import type { SceneProps } from './GlassScene';

const GlassScene = dynamic(() => import('./GlassScene'), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function SceneViewport({ fallback, onUnavailable, ...scene }: Omit<SceneProps, 'active' | 'reduced' | 'onReady' | 'onFailure'> & { fallback?: ReactNode; onUnavailable?: () => void }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const failure = useCallback(() => { setFailed(true); onUnavailable?.(); }, [onUnavailable]);
  const markReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReduced(media.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setStarted(true);
    }, { threshold: .02 });
    observer.observe(element);
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    element.addEventListener('webglcontextlost', failure, true);
    return () => element.removeEventListener('webglcontextlost', failure, true);
  }, [failure]);

  useEffect(() => {
    if (!started || ready || failed) return;
    const timeout = window.setTimeout(failure, 8500);
    return () => window.clearTimeout(timeout);
  }, [started, ready, failed, failure]);

  return <div ref={viewport} className={`scene-viewport${ready && !failed ? ' scene-ready' : ''}`} aria-hidden="true">
    {fallback && <div className="scene-fallback">{fallback}</div>}
    {started && !failed && <div className="scene-canvas"><SceneBoundary onFailure={failure}>
      <GlassScene {...scene} active={visible && pageVisible} reduced={reduced} onReady={markReady} onFailure={failure} />
    </SceneBoundary></div>}
  </div>;
}
