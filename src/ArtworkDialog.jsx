import React, { useLayoutEffect, useRef, useState } from 'react';
import './ArtworkDialog.css';
import ArtworkViewer from './ArtworkViewer';
import { flushSync } from 'react-dom';

export default function ArtworkDialog({ project, onClose, onBrowse, count }) {
  const dialog = useRef(null);
  const image = useRef(null);
  const closing = useRef(false);
  const [failed, setFailed] = useState(false);
  const [zoomed, updateZoomed] = useState(false);
  const transition = useRef(null);
  function setZoomed(next) {
    const value = typeof next === 'function' ? next(zoomed) : next;
    transition.current?.skipTransition();
    const update = () => flushSync(() => updateZoomed(value));
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      transition.current = document.startViewTransition(update);
    } else update();
  }
  const origin = useRef(null);
  useLayoutEffect(() => {
    const opener = document.activeElement;
    const node = dialog.current;
    const overflow = document.body.style.overflow;
    origin.current = document.querySelector(`[data-cc-index="${Number(project.id) - 1}"] .circular-carousel__photo`);
    node.showModal();
    document.body.style.overflow = 'hidden';
    const source = origin.current?.getBoundingClientRect();
    const target = image.current.getBoundingClientRect();
    if (source?.width && target.width && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      image.current.animate([
        { transform: `translate(${source.x - target.x}px, ${source.y - target.y}px) scale(${source.width / target.width}, ${source.height / target.height})`, opacity: .6 },
        { transform: 'none', opacity: 1 }
      ], { duration: 440, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    return () => { node.close(); document.body.style.overflow = overflow; if (opener?.isConnected) opener.focus({ preventScroll: true }); };
  }, []);
  useLayoutEffect(() => {
    setFailed(false);
    origin.current = document.querySelector(`[data-cc-index="${Number(project.id) - 1}"] .circular-carousel__photo`);
    dialog.current.querySelector('.artwork-copy')?.scrollTo(0, 0);
  }, [project.id]);

  async function close() {
    if (closing.current) return;
    closing.current = true;
    const node = dialog.current;
    node.classList.add('is-closing');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const source = image.current.getBoundingClientRect();
      const target = origin.current?.getBoundingClientRect();
      const transform = target?.width ? `translate(${target.x - source.x}px, ${target.y - source.y}px) scale(${target.width / source.width}, ${target.height / source.height})` : 'scale(.98)';
      await image.current.animate([{ transform: 'none', opacity: 1 }, { transform, opacity: .2 }], { duration: 300, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {});
    }
    onClose();
  }
  return <dialog ref={dialog} className="artwork-dialog" aria-labelledby="artwork-title" onCancel={event => { event.preventDefault(); if (zoomed) setZoomed(false); else close(); }} onClick={event => { if (event.target === dialog.current) { const r = dialog.current.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close(); } }}>
    <button hidden={zoomed} className="artwork-close" aria-label="Close artwork" autoFocus onClick={close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg></button>
    <div className="artwork-layout" inert={zoomed}>
      <div ref={image} className={`artwork-media${zoomed ? ' is-zoomed' : ''}`}><div className="artwork-viewport">{failed ? <p role="status">Image unavailable. Please try again later.</p> : <button className="artwork-zoom" aria-label={zoomed ? 'Zoom out artwork' : 'Zoom in artwork'} aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}><img src={project.src} alt={project.alt} onError={() => setFailed(true)} /></button>}</div>{!failed && <span className="artwork-zoom-hint" aria-live="polite">{zoomed ? 'Scroll to explore · Click to zoom out' : 'Click artwork to zoom'}</span>}</div>
      <div className="artwork-copy"><p className="eyebrow">SELECTED WORK / {project.id}</p><h2 id="artwork-title">{project.title}<span className="red">.</span></h2><p className="artwork-status">PROJECT DETAILS COMING SOON</p><p>Project description to be added.</p><dl><div><dt>Year</dt><dd>To be added</dd></div><div><dt>Medium / role</dt><dd>To be added</dd></div></dl><a href="mailto:hakeem_andhika@u.nus.edu">Get in touch ↗</a></div>
      <nav className="artwork-browse" aria-label="Browse artworks"><button aria-label="Previous artwork" onClick={() => onBrowse(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg></button><span aria-live="polite">{project.id} / {String(count).padStart(2, '0')}</span><button aria-label="Next artwork" onClick={() => onBrowse(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg></button></nav>
    </div>
    {zoomed && <ArtworkViewer project={project} onExit={() => setZoomed(false)} />}
  </dialog>;
}
