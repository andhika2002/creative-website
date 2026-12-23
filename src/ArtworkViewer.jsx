import React, { useLayoutEffect, useRef, useState } from 'react';

export default function ArtworkViewer({ project, onExit }) {
  const stage = useRef(null);
  const points = useRef(new Map());
  const current = useRef({ scale: 1, x: 0, y: 0 });
  const rendered = useRef(current.current);
  const artwork = useRef(null);
  const frame = useRef(0);
  function smooth() {
    if (frame.current) return;
    let last = performance.now();
    const tick = now => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const alpha = reduced ? 1 : 1 - Math.exp(-(now - last) / (points.current.size ? 35 : 65));
      last = now;
      const target = current.current, previous = rendered.current;
      const next = Object.fromEntries(['scale', 'x', 'y'].map(key => [key, previous[key] + (target[key] - previous[key]) * alpha]));
      const settled = Math.abs(next.scale - target.scale) < .001 && Math.abs(next.x - target.x) < .05 && Math.abs(next.y - target.y) < .05;
      rendered.current = settled ? target : next;
      const v = rendered.current;
      if (artwork.current) artwork.current.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.scale})`;
      frame.current = settled ? 0 : requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }
  const [view, setView] = useState(current.current);
  function update(next) {
    const { width, height } = stage.current.getBoundingClientRect();
    const scale = Math.max(1, Math.min(6, next.scale));
    const img = artwork.current;
    const fit = img?.naturalWidth ? Math.min(width / img.naturalWidth, height / img.naturalHeight) : 1;
    const imageWidth = img?.naturalWidth ? img.naturalWidth * fit : width;
    const imageHeight = img?.naturalHeight ? img.naturalHeight * fit : height;
    const maxX = Math.max(0, (imageWidth * scale - width) / 2);
    const maxY = Math.max(0, (imageHeight * scale - height) / 2);
    const x = Math.max(-maxX, Math.min(maxX, next.x));
    const y = Math.max(-maxY, Math.min(maxY, next.y));
    current.current = { scale, x, y }; setView(current.current); smooth();
  }
  function zoom(factor, x = 0, y = 0) {
    const old = current.current;
    const scale = Math.max(1, Math.min(6, old.scale * factor));
    update({ scale, x: x - (x - old.x) * scale / old.scale, y: y - (y - old.y) * scale / old.scale });
  }
  useLayoutEffect(() => {
    const previous = document.activeElement;
    stage.current.focus();
    const wheel = event => {
      event.preventDefault();
      const rect = stage.current.getBoundingClientRect();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rect.height : 1);
      zoom(Math.exp(-delta * .002), event.clientX - rect.left - rect.width / 2, event.clientY - rect.top - rect.height / 2);
    };
    const node = stage.current;
    node.addEventListener('wheel', wheel, { passive: false });
    const resize = () => update(current.current);
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(frame.current); node.removeEventListener('wheel', wheel); window.removeEventListener('resize', resize); previous?.focus({ preventScroll: true }); };
  }, []);
  function move(event) {
    const map = points.current;
    if (!map.has(event.pointerId)) return;
    const before = [...map.values()];
    const old = map.get(event.pointerId);
    map.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const after = [...map.values()];
    if (before.length === 2) {
      const distance = p => Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      const center = p => ({ x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 });
      const a = center(before), b = center(after), rect = stage.current.getBoundingClientRect();
      zoom(distance(after) / Math.max(1, distance(before)), a.x - rect.left - rect.width / 2, a.y - rect.top - rect.height / 2);
      update({ ...current.current, x: current.current.x + b.x - a.x, y: current.current.y + b.y - a.y });
    } else update({ ...current.current, x: current.current.x + event.clientX - old.x, y: current.current.y + event.clientY - old.y });
  }
  return <div className="artwork-fullscreen">
    <div ref={stage} className="artwork-stage" role="region" aria-label="Artwork zoom viewer. Scroll or pinch to zoom; drag to pan. Use plus, minus, or zero to reset." tabIndex={0}
      onKeyDown={e => { if (['+', '=', '-', '0', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) { e.preventDefault(); if (e.key === '0') update({scale:1,x:0,y:0}); else if (e.key.startsWith('Arrow')) update({...current.current, x:current.current.x + (e.key === 'ArrowLeft' ? 40 : e.key === 'ArrowRight' ? -40 : 0), y:current.current.y + (e.key === 'ArrowUp' ? 40 : e.key === 'ArrowDown' ? -40 : 0)}); else zoom(e.key === '-' ? 1/1.2 : 1.2); } }}
      onPointerDown={e => { if (e.button !== 0 || points.current.size >= 2) return; e.currentTarget.setPointerCapture(e.pointerId); points.current.set(e.pointerId,{x:e.clientX,y:e.clientY}); }} onPointerMove={move} onPointerUp={e => points.current.delete(e.pointerId)} onPointerCancel={e => points.current.delete(e.pointerId)} onLostPointerCapture={e => points.current.delete(e.pointerId)}>
      <img ref={artwork} src={project.src} alt={project.alt} draggable={false} onLoad={() => update(current.current)} />
    </div>
    <button className="artwork-close" aria-label="Return to artwork details" onClick={onExit}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg></button>
    <div className="artwork-zoom-controls"><button aria-label="Zoom out" disabled={view.scale <= 1} onClick={() => zoom(1/1.2)}>−</button><button aria-label="Reset zoom" onClick={() => update({scale:1,x:0,y:0})}>{Math.round(view.scale * 100)}%</button><button aria-label="Zoom in" disabled={view.scale >= 6} onClick={() => zoom(1.2)}>+</button></div>
  </div>;
}
