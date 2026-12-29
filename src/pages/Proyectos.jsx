import NuclioCase from '../components/NuclioCase.jsx';
import NuclioRedesign from '../components/NuclioRedesign.jsx';
import { BrowserShot, PhoneShot } from '../components/Shots.jsx';
import { BulgeBoard } from '../components/Warp.jsx';
import { Ghost, Glitch } from '../components/Titles.jsx';
import { MailButton, VisitLink } from '../components/Links.jsx';
import { projects } from '../data/projects.js';
import { useText } from '../texts/index.js';

export default function Proyectos() {
  const t = useText();
  const title = t.projects.title.join('');
  return (
    <>
      <div className="pj-hero">
        <div className="wrap">
          <Glitch as="h1" className="giant" text={title}>{t.projects.title[0]}<span className="accent">{t.projects.title[1]}</span></Glitch>
          <Ghost size="giant">{title}</Ghost>
          <p>{t.projects.intro}</p>
        </div>
      </div>
      <BulgeBoard shape="strip" />
      <NuclioCase />
      <NuclioRedesign />
      <section>
        <div className="pj-more-title">
          <BulgeBoard />
          <h2 className="h2">{t.projects.more}</h2>
        </div>
        {/* Los fondos claros y oscuros se alternan */}
        {projects.map((project, i) => <Project key={project.slug} light={i % 2 === 0} {...project} {...t.projects.items[project.slug]} />)}
      </section>
      <section className="band">
        <div className="wrap">
          <h2>{t.projects.next}</h2>
          <MailButton />
        </div>
      </section>
      <BulgeBoard shape="strip" />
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
          <p className={design ? 'label pj-tag ux' : 'label pj-tag'}>{tag}</p>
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
