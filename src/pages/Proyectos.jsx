import Reveal from '../components/Reveal.jsx';
import NuclioCase from '../components/NuclioCase.jsx';
import NuclioRedesign from '../components/NuclioRedesign.jsx';
import { BrowserShot, PhoneShot } from '../components/Shots.jsx';
import { Checks } from '../components/Banner.jsx';
import { Ghost, Glitch } from '../components/Titles.jsx';
import { MailButton, VisitLink } from '../components/Links.jsx';
import { projects } from '../data/projects.js';
import { useText } from '../texts/index.js';

export default function Proyectos() {
  const t = useText();
  const title = t.projects.title.join('');
  return (
    <>
      <div className="pj-hero grid">
        <div className="wrap">
          <Glitch as="h1" className="giant" text={title} loop>{t.projects.title[0]}<span className="accent">{t.projects.title[1]}</span></Glitch>
          <Ghost size="giant">{title}</Ghost>
          <Reveal as="p">{t.projects.intro}</Reveal>
        </div>
      </div>
      <Checks className="to-purple" />
      <NuclioCase />
      <NuclioRedesign />
      <section className="pj-list">
        <div className="wrap">
          <Reveal as="h2" effect="mask" className="h2 pj-h">{t.projects.more}</Reveal>
        </div>
        {/* El 01 es nuclio.school; los fondos claros y oscuros se alternan */}
        {projects.map((project, i) => <Project key={project.slug} number={i + 2} light={i % 2 === 0} {...project} {...t.projects.items[project.slug]} />)}
      </section>
      <section className="band">
        <div className="wrap">
          <Reveal as="h2" effect="mask">{t.projects.next}</Reveal>
          <MailButton as={Reveal} />
        </div>
      </section>
    </>
  );
}

function Project({ number, light, slug, name, tag, design, title, site, domain, url, summary, tech, company, role, sector, tasks }) {
  const t = useText();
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
          <BrowserShot domain={domain} src={`/assets/img/${slug}-en-escritorio.jpg`} alt={`${site} ${t.onDesktop}`} />
          <PhoneShot src={`/assets/img/${slug}-en-movil.jpg`} alt={`${site} ${t.onMobile}`} />
        </div>
        <div className="pj-txt">
          <Reveal as="p" className="pj-sum">{summary}</Reveal>
          <Reveal as="ul" className="pj-tech mono" aria-label={t.projects.tech}>
            {tech.map((item) => <li key={item}>{t.terms[item] ?? item}</li>)}
          </Reveal>
          <Reveal as="dl" className="pj-meta">
            <div><dt className="mono">{t.projects.company}</dt><dd>{company}</dd></div>
            <div><dt className="mono">{t.projects.role}</dt><dd>{role}</dd></div>
            <div><dt className="mono">{t.projects.sector}</dt><dd>{sector}</dd></div>
          </Reveal>
          <Reveal as="details" className="pj-more" open>
            <summary>{t.projects.whatIDid}</summary>
            <ul>{tasks.map((task) => <li key={task}>{task}</li>)}</ul>
          </Reveal>
          {url && <VisitLink href={url}>{t.projects.visit}</VisitLink>}
        </div>
      </div>
    </article>
  );
}
