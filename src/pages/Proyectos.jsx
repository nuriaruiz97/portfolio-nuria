import Reveal from '../components/Reveal.jsx';
import NuclioCase from '../components/NuclioCase.jsx';
import NuclioRedesign from '../components/NuclioRedesign.jsx';
import { BrowserShot, PhoneShot } from '../components/Shots.jsx';
import { Checks } from '../components/Banner.jsx';
import { Ghost, Glitch } from '../components/Titles.jsx';
import { MailButton, VisitLink } from '../components/Links.jsx';
import { projects } from '../data/projects.js';

export default function Proyectos() {
  return (
    <>
      <div className="pj-hero grid">
        <div className="wrap">
          <Glitch as="h1" className="giant" text="Proyectos" loop>Proyec<span className="accent">tos</span></Glitch>
          <Ghost size="giant">Proyectos</Ghost>
          <Reveal as="p">Webs reales, en producción, para clientes reales. Unas las he diseñado, otras las he programado, y en algunas he hecho las dos cosas. Puedes desplazarte dentro de cada captura para recorrer la web entera.</Reveal>
        </div>
      </div>
      <Checks className="to-purple" />
      <NuclioCase />
      <NuclioRedesign />
      <section className="pj-list">
        <div className="wrap">
          <Reveal as="h2" effect="mask" className="h2 pj-h">Más proyectos</Reveal>
        </div>
        {/* El 01 es nuclio.school; los fondos claros y oscuros se alternan */}
        {projects.map((project, i) => <Project key={project.slug} number={i + 2} light={i % 2 === 0} {...project} />)}
      </section>
      <section className="band">
        <div className="wrap">
          <Reveal as="h2" effect="mask">¿Construimos el siguiente?</Reveal>
          <MailButton as={Reveal} />
        </div>
      </section>
    </>
  );
}

function Project({ number, light, slug, name, tag, design, title, site, domain, url, summary, tech, company, role, sector, tasks }) {
  return (
    <article className={light ? 'pj light' : 'pj'} id={`proyecto-${slug}`}>
      <div className="wrap">
        <Reveal effect="stamp" className="pj-num" aria-hidden="true">{String(number).padStart(2, '0')}</Reveal>
        <div className="pj-head">
          <Reveal as="p" effect="stamp" className={design ? 'mono pj-tag ux' : 'mono pj-tag'}>{tag}</Reveal>
          <Reveal as="h3" effect="mask">{name}</Reveal>
          <Reveal as="p" className="pj-title">{title}</Reveal>
        </div>
        <div className="pj-media">
          <BrowserShot domain={domain} src={`assets/img/${slug}-en-escritorio.jpg`} alt={`${site} en escritorio`} />
          <PhoneShot src={`assets/img/${slug}-en-movil.jpg`} alt={`${site} en móvil`} />
        </div>
        <div className="pj-txt">
          <Reveal as="p" className="pj-sum">{summary}</Reveal>
          <Reveal as="ul" className="pj-tech mono" aria-label="Tecnologías">
            {tech.map((item) => <li key={item}>{item}</li>)}
          </Reveal>
          <Reveal as="dl" className="pj-meta">
            <div><dt className="mono">Empresa</dt><dd>{company}</dd></div>
            <div><dt className="mono">Rol</dt><dd>{role}</dd></div>
            <div><dt className="mono">Sector</dt><dd>{sector}</dd></div>
          </Reveal>
          <Reveal as="details" className="pj-more">
            <summary>Qué hice</summary>
            <ul>{tasks.map((task) => <li key={task}>{task}</li>)}</ul>
          </Reveal>
          <VisitLink href={url}>Visitar la web</VisitLink>
        </div>
      </div>
    </article>
  );
}
