import Reveal from './Reveal.jsx';
import Migration from './Migration.jsx';
import { BrowserShot, PhoneShot } from './Shots.jsx';
import { Glitch } from './Titles.jsx';
import { external } from './Links.jsx';
import { facts, tasks, tech } from '../data/nuclio.js';

// Caso nuclio.school, el proyecto actual
export default function NuclioCase() {
  return (
    <section className="nx" aria-labelledby="nx-title">
      <div className="wrap">
        <div className="nx-head">
          <div>
            <Reveal as="p" effect="stamp" className="nx-pill mono">Proyecto actual</Reveal>
            <Glitch as="h2" className="nx-title" text="nuclio.school" id="nx-title">nuclio<span className="accent">.school</span></Glitch>
            <Reveal as="p" className="nx-lead">Desarrollo y mantenimiento de la web de Nuclio Digital School. Tras años sobre WordPress, la hemos migrado a Astro: código 100% a medida, build con Vite, control de versiones con Git y despliegue en Vercel.</Reveal>
          </div>
          <Migration className="nx-mig" aria-label="De WordPress a Astro" />
        </div>
        <dl className="nx-facts">
          {facts.map(({ label, value }) => (
            <Reveal key={label}><dt className="mono">{label}</dt><dd>{value}</dd></Reveal>
          ))}
        </dl>
        <div className="nx-media pj-media">
          <BrowserShot tall domain="nuclio.school" src="assets/img/nuclio-home-despues.jpg" alt="Web de Nuclio Digital School completa" />
          <PhoneShot src="assets/img/nuclio-home-movil-despues.jpg" alt="Web de Nuclio Digital School en móvil" />
        </div>
        <Reveal as="h3" effect="mask" className="nx-sub">Qué hago</Reveal>
        <div className="nx-grid">
          {tasks.map(({ title, text, featured }) => (
            <Reveal key={title} className={featured ? 'nx-item nx-featured' : 'nx-item'}><h4>{title}</h4><p>{text}</p></Reveal>
          ))}
        </div>
        <Reveal className="nx-foot">
          <div className="nx-chips mono">{tech.map((item) => <span key={item}>{item}</span>)}</div>
          <a className="btn btn-white" href="https://nuclio.school/" {...external}>Visitar nuclio.school</a>
        </Reveal>
      </div>
    </section>
  );
}
