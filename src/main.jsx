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
  { id: '01', title: 'Hollow Reverie', category: 'Album cover / Identity study', src: `${import.meta.env.BASE_URL}images/project-02.png`, alt: 'Hollow Reverie album cover with distorted, shadowy forms, condensed typography, and red accents.', description: [
    'Hollow Reverie conveys the dreamy emptiness of feeling lost. Indistinct shapes, distorted imagery, and deep shadows express that sense of uncertainty.',
    'This was my first project intended as an album cover. It draws visual inspiration from the cover of Loathe’s “Prepare Consume Proceed”, developing a darker identity study held together by condensed type and red accents.'
  ] },
  { id: '02', title: 'Hollow Reverie — Run Club', category: 'Fictional campaign / Poster', src: `${import.meta.env.BASE_URL}images/project-01.jpg`, alt: 'Hollow Reverie run club poster showing a runner against a yellow and magenta city scene.', description: [
    'A continuation of Hollow Reverie, reimagined as a run club. This fictional campaign explores how one visual system can move between music culture, streetwear, and running.',
    'This edition gave me space to explore colour and experiment with different types of blur.'
  ] },
  { id: '03', title: 'Fragmented Perception', category: 'Photography / Poster', src: `${import.meta.env.BASE_URL}images/project-03.png`, alt: 'Fragmented Perception poster featuring Sa Pa Lake and its reflections, a red and blue gradient, and ink-bleed title lettering.', description: [
    'This project explores the blurred line between physical space and memory. It begins with a photograph I took of Sa Pa Lake in Vietnam in December 2025.',
    'A red and blue gradient, together with the landscape’s reflection in the water, conveys how physical spaces can evoke emotions and bring back memories. More often than not, those memories make you forget about the space itself.',
    'Artistically, I explored effects such as the ink bleed in the “fragmented perception” title. The subtle white subtexts let me experiment with typographic hierarchy, while their placement encouraged me to think about grid systems.'
  ], note: 'For those who know me, you’ll know that Vietnam will always be special to me. This poster commemorates the memories made during my stay there.' },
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
        <section className="work" id="work" aria-labelledby="work-heading"><div className="work-scanner" aria-hidden="true"><Scanner color1="#A83232" color2="#C84444" color3="#EF7777" speed={0} sweepSpeed={0.07} scanDirection="diagonal" ambient={0.65} brightness={0.9} glow={0.25} opacity={0.75} colorSpread={0} vignette={0.12} intro={false} mouseInteraction={false} clickEffect="none" /></div><div className="section-top"><div><p className="eyebrow">THE ARCHIVE / 001—003</p><h2 id="work-heading">SELECTED WORK<span className="red">.</span></h2></div><p className="section-caption">Drag or use the arrow keys to explore.<br/>Select a project to view it.</p></div><div className="carousel-wrap"><CircularCarousel items={projects} preset="orbit" intro="rise" cardWidth={280} aspectRatio={0.8} speed={14} captions fadeColor="#161616" cornerRadius={2} onItemClick={(item) => navigate(null, item.id)} /></div>
        </section>
      </ScrollMotion>
    </main>
    {project && <ArtworkDialog project={project} index={projects.findIndex(item => item.id === project.id)} count={projects.length} onBrowse={offset => {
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
