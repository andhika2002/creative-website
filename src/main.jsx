import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Dither from './Dither';
import CircularCarousel from './CircularCarousel';
import Scanner from './Scanner';
import ArtworkDialog from './ArtworkDialog';
import ScrollMotion from './ScrollMotion';
import '@fontsource/inter/400.css';
import '@fontsource/inter/700.css';
import '../design-tokens.css';
import './style.css';
import './surfaces.css';

const projects = [
  { id: '01', title: 'Project 01', src: `${import.meta.env.BASE_URL}images/project-01.jpg`, alt: 'Event poster showing a runner against a yellow and magenta city scene.' },
  { id: '02', title: 'Project 02', src: `${import.meta.env.BASE_URL}images/project-02.png`, alt: 'Dark monochrome architectural artwork with red lettering.' },
  { id: '03', title: 'Project 03', src: `${import.meta.env.BASE_URL}images/project-03.png`, alt: 'Creative artwork for project 03.' },
];
const loadingPath = 'M48,120 C48,24 168,24 240,120 C312,216 432,216 432,120 C432,24 312,24 240,120 C168,216 48,216 48,120 Z';

function hasVisited() {
  try { return window.sessionStorage.getItem('ha-portfolio-visited') === 'yes'; }
  catch { return false; }
}

function currentProject() {
  return projects.find((project) => project.id === new URLSearchParams(window.location.search).get('project'));
}

function Artwork({ project, className = '' }) {
  const [failed, setFailed] = useState(false);
  return failed ? <span className={`image-error ${className}`} role="status">Image unavailable. Reload the page to try again.</span> :
    <img className={className} src={project.src} alt={project.alt} onError={() => setFailed(true)} />;
}

function App() {
  const [project, setProject] = useState(currentProject);
  const [loading, setLoading] = useState(() => !hasVisited());
  useEffect(() => {
    if (!loading) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => {
      try { window.sessionStorage.setItem('ha-portfolio-visited', 'yes'); } catch { /* Storage is optional. */ }
      setLoading(false);
    }, reduced ? 100 : 1500);
    return () => window.clearTimeout(timer);
  }, [loading]);
  useEffect(() => {
    const handlePop = () => setProject(currentProject());
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  function navigate(event, id) {
    if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)) return;
    event?.preventDefault();
    const url = new URL(window.location.href);
    if (id) url.searchParams.set('project', id); else url.searchParams.delete('project');
    url.hash = id ? '' : 'work';
    window.history.pushState({ artwork: Boolean(id) }, '', url);
    setProject(currentProject());
  }

  if (loading) return <div className="loading-screen" role="status" aria-live="polite"><svg className="loading-figure" viewBox="0 0 480 240" aria-hidden="true"><path className="loading-track" d={loadingPath} /><path className="loading-segment" pathLength="100" d={loadingPath} /></svg><span className="loading-label">H____A <span> / </span> LOADING</span></div>;

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header shell">
      <a className="brand" href={import.meta.env.BASE_URL} onClick={(event) => navigate(event)} aria-label="H underscore underscore underscore underscore A, home">H____A<span className="brand-dot">.</span></a>
      <nav aria-label="Main navigation"><a href="mailto:hakeem_andhika@u.nus.edu">Contact <span>↗</span></a><a href="https://tinyurl.com/hakeem-andhika">Personal site <span>↗</span></a></nav>
    </header>
    <main id="main" className="shell" tabIndex="-1">
      <ScrollMotion>
        <section className="hero" aria-labelledby="hero-title"><div className="hero-dither" aria-hidden="true"><Dither palette={['#161616', '#25191A', '#501C20', '#713036']} pixelSize={3} waveSpeed={0.05} waveFrequency={3} waveAmplitude={0.3} mouseRadius={0.3} mouseEffect="erase" clickRipple={false} /></div><div className="hero-index"><span>INDEPENDENT CREATIVE WORK</span><span>PORTFOLIO / 001—003</span></div><div className="hero-content"><p className="eyebrow"><span className="status-dot"/> AN INDEX OF IDEAS</p><h1 id="hero-title">WELCOME TO<br/><span className="outline-text">THE ALTERNATE</span><br/>PERSPECTIVE<span className="red">.</span></h1></div><div className="vertical-label" aria-hidden="true">H____A &nbsp; / &nbsp; SELECTED WORK</div></section>
        <section className="work" id="work" aria-labelledby="work-heading"><div className="work-scanner" aria-hidden="true"><Scanner color1="#501C20" color2="#A83232" color3="#D65B5B" speed={0.12} sweepSpeed={0.07} brightness={0.6} glow={0.35} opacity={0.45} mouseInteraction={false} clickEffect="none" /></div><div className="section-top"><div><p className="eyebrow">THE ARCHIVE / 001—003</p><h2 id="work-heading">SELECTED WORK<span className="red">.</span></h2></div><p className="section-caption">Drag or use the arrow keys to explore.<br/>Select a project to view it.</p></div><div className="carousel-wrap"><CircularCarousel items={projects} preset="orbit" intro="rise" cardWidth={280} aspectRatio={0.8} speed={14} captions fadeColor="#161616" cornerRadius={2} onItemClick={(item) => navigate(null, item.id)} /></div>
        </section>
      </ScrollMotion>
    </main>
    {project && <ArtworkDialog project={project} count={projects.length} onBrowse={offset => {
      const index = projects.findIndex(item => item.id === project.id);
      const next = projects[(index + offset + projects.length) % projects.length];
      const url = new URL(window.location.href);
      url.searchParams.set('project', next.id);
      window.history.replaceState(window.history.state, '', url);
      setProject(next);
    }} onClose={() => {
      if (window.history.state?.artwork) window.history.back();
      else { const url = new URL(window.location.href); url.searchParams.delete('project'); window.history.replaceState({}, '', url); setProject(undefined); }
    }} />}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
