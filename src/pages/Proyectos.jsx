import NuclioCase from '../components/NuclioCase.jsx';
import NuclioRedesign from '../components/NuclioRedesign.jsx';
import { BrowserShot, PhoneShot } from '../components/Shots.jsx';
import { BulgeBoard, WarpLine } from '../components/Warp.jsx';
import Contact from '../components/Contact.jsx';
import { VisitLink } from '../components/Links.jsx';
import { projects } from '../data/projects.js';
import { useText } from '../texts/index.js';

export default function Proyectos() {
  const t = useText();
  return (
    <>
      <div className="pj-hero">
        <h1><span className="sr">{t.projects.title}</span><WarpLine text={t.projects.title} /></h1>
        <div className="pj-start">
          <p>{t.projects.intro}</p>
          <nav aria-label={t.projects.index}>
            <a href="#proyecto-nuclio-school">nuclio.school</a>
            {projects.map(({ slug, name }) => <a key={slug} href={`#proyecto-${slug}`}>{name}</a>)}
          </nav>
        </div>
      </div>
      <BulgeBoard shape="strip" />
      <NuclioCase />
      <NuclioRedesign />
      <section>
        <div className="claim claim-low">
          <BulgeBoard />
          <h2 className="loud">{t.projects.more}</h2>
        </div>
        {/* Los fondos claros y oscuros se alternan */}
        {projects.map((project, i) => <Project key={project.slug} light={i % 2 === 0} {...project} {...t.projects.items[project.slug]} />)}
      </section>
      <Contact intro={t.projects.next} />
    </>
  );
}

function Project({ light, slug, name, tag, design, title, site, domain, url, summary, tech, company, role, sector, tasks }) {
  const t = useText();
  return (
    <article className={light ? 'pj light' : 'pj'} id={`proyecto-${slug}`}>
      <div className="wrap">
        <div className="pj-head">
          <h3>{name}</h3>
          <p className={design ? 'tag label ux' : 'tag label'}>{tag}</p>
          <p className="pj-title">{title}</p>
        </div>
        <div className="pj-media">
          <BrowserShot domain={domain} src={`/assets/img/${slug}-en-escritorio.jpg`} alt={`${site} ${t.onDesktop}`} />
          <PhoneShot src={`/assets/img/${slug}-en-movil.jpg`} alt={`${site} ${t.onMobile}`} />
        </div>
        <div className="pj-txt">
          <p className="pj-sum">{summary}</p>
          <ul className="pj-tech label" aria-label={t.projects.tech}>
            {tech.map((item) => <li key={item}>{t.terms[item] ?? item}</li>)}
          </ul>
          <dl className="pj-meta">
            <div><dt className="label">{t.projects.company}</dt><dd>{company}</dd></div>
            <div><dt className="label">{t.projects.role}</dt><dd>{role}</dd></div>
            <div><dt className="label">{t.projects.sector}</dt><dd>{sector}</dd></div>
          </dl>
          <details className="pj-more" open>
            <summary>{t.projects.whatIDid}</summary>
            <ul>{tasks.map((task) => <li key={task}>{task}</li>)}</ul>
          </details>
          {url && <VisitLink href={url}>{t.projects.visit}</VisitLink>}
        </div>
      </div>
    </article>
  );
}
