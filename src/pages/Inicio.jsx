import Reveal from '../components/Reveal.jsx';
import Photo from '../components/Photo.jsx';
import Ticker from '../components/Ticker.jsx';
import Hands from '../components/Hands.jsx';
import Migration from '../components/Migration.jsx';
import { Burst, Checks } from '../components/Banner.jsx';
import { Ghost, Glitch } from '../components/Titles.jsx';
import { CvButton, external } from '../components/Links.jsx';
import { useDrift } from '../hooks/useDrift.js';
import { Fragment, useRef } from 'react';
import { EMAIL, LINKEDIN } from '../data/contact.js';
import { projects } from '../data/projects.js';
import { useText } from '../texts/index.js';

export default function Inicio() {
  return (
    <>
      <Hero />
      <Ticker />
      <Statement />
      <Services />
      <Work />
      <Checks className="to-light" />
      <HowIWork />
      <Hands />
      <Checks className="to-purple" />
      <Contact />
    </>
  );
}

function Hero() {
  const t = useText();
  return (
    <div className="hero">
      <div className="hero-type grid">
        <Reveal as="p" className="hello mono"><span aria-hidden="true">&gt;_</span> {t.home.hello}</Reveal>
        <Ghost size="word" bottom reveal>{t.home.designer}</Ghost>
        <h1>
          <Reveal as="span" effect="mask" className="pre">{t.home.think}</Reveal>{' '}
          <Reveal as="span" effect="mask" className="word">{t.home.designer}<Burst spin className="word-burst" /></Reveal>{' '}
          <Reveal as="span" effect="mask" className="pre">{t.home.build}</Reveal>{' '}
          <Glitch as="span" className="word accent" text={t.home.developer} loop />
        </h1>
        <Ghost size="word" reveal>{t.home.developer}</Ghost>
        <Reveal as="p" className="lead">{t.home.lead}</Reveal>
        <Reveal as="p" className="hero-facts mono">{t.home.facts}</Reveal>
        <Reveal className="ctas">
          <a className="btn btn-primary" href={t.paths.proyectos}>{t.home.seeProjects}</a>
          <a className="btn btn-ghost" href={t.paths.curriculum}>{t.home.myCv}</a>
          <CvButton />
        </Reveal>
      </div>
      <Photo src="/assets/img/nuria-ruiz-grande.jpg" alt={t.portrait} width="800" height="800" caption="UI Developer" />
    </div>
  );
}

// El manifiesto entra palabra a palabra
function Statement() {
  const { home } = useText();
  const ref = useRef(null);
  useDrift(ref);
  return (
    <div className="statement">
      <img ref={ref} src="/assets/img/teclado.jpg" alt="" />
      <p>
        {home.claim.split(' ').map((word, i) => (
          <Fragment key={i}>{i > 0 && ' '}<Reveal as="span" className="w">{word}</Reveal></Fragment>
        ))}
      </p>
    </div>
  );
}

function Services() {
  const { home } = useText();
  return (
    <section className="services">
      <div className="wrap">
        <Reveal as="h2" effect="mask" className="giant">{home.whatIDo[0]} <span className="accent">{home.whatIDo[1]}</span></Reveal>
        <Reveal as="span" effect="stamp" className="shout note" aria-hidden="true">{home.note}</Reveal>
        <Reveal effect="wipe" className="services-checks"><Checks /></Reveal>
        <div className="three">
          {home.services.map(({ title, text }) => (
            <Reveal key={title}><h3>{title}</h3><p>{text}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  const t = useText();
  return (
    <section className="work">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="h2" effect="mask" className="h2">{t.home.featured}</Reveal>
          <Reveal as="a" className="sec-link mono" href={t.paths.proyectos}>{t.home.seeDetail}</Reveal>
        </div>
        <a className="hx" href={t.paths.proyectos}>
          <div className="hx-txt">
            <Reveal as="p" effect="stamp" className="nx-pill mono">{t.currentProject}</Reveal>
            <h3>nuclio.school</h3>
            <Migration className="hx-mig" />
            <Reveal as="p" className="hx-p">{t.home.nuclio}</Reveal>
            <Reveal as="p" className="hx-more">{t.home.seeCase}</Reveal>
          </div>
          <Reveal effect="wipe" className="hx-media"><img src="/assets/img/nuclio-home-nueva.jpg" alt={t.home.nuclioAlt} /></Reveal>
        </a>
        <div className="cards">
          {projects.map((project) => <Card key={project.slug} {...project} {...t.projects.items[project.slug]} />)}
        </div>
      </div>
    </section>
  );
}

function Card({ slug, name, tag, design, cardText, cardAlt }) {
  const t = useText();
  return (
    <Reveal as="a" className="card" href={`${t.paths.proyectos}#proyecto-${slug}`}>
      <div className="card-img"><img loading="lazy" src={`/assets/img/${slug}.jpg`} alt={cardAlt} /></div>
      <div className="card-txt">
        <p className={design ? 'card-tag mono ux' : 'card-tag mono'}>{tag}</p>
        <h3>{name}</h3>
        <p>{cardText}</p>
        <span className="arrow" aria-hidden="true">↗</span>
      </div>
    </Reveal>
  );
}

function HowIWork() {
  const { home } = useText();
  return (
    <section className="light sec">
      <div className="wrap">
        <div className="how">
          <div>
            <h2 className="keys" aria-label={home.howIWork.join(' ')} style={{ '--keys': Math.max(...home.howIWork.map((word) => word.length)) }}>
              {home.howIWork.map((word) => (
                <span key={word} className="kw" aria-hidden="true">
                  {[...word.toUpperCase()].map((letter, i) => <Reveal key={i} as="span" effect="key" className="key">{letter}</Reveal>)}
                </span>
              ))}
            </h2>
            <Reveal as="p" className="intro">{home.howIntro}</Reveal>
          </div>
          <Photo loading="lazy" src="/assets/img/cables.jpg" alt="" />
        </div>
        <ol className="steps">
          {home.steps.map(({ title, text }, i) => (
            <Reveal as="li" key={title}>
              <span className="n d">0{i + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  const t = useText();
  const [user, domain] = EMAIL.split('@');
  return (
    <section className="contact grid" id="contacto">
      <Burst spin className="contact-burst" />
      <div className="wrap">
        <Reveal as="p" effect="mask" className="shout">{t.home.projectInMind}</Reveal>
        <Glitch as="h2" className="big" text={t.letsTalk} />
        <Reveal as="a" className="mail" href={`mailto:${EMAIL}`}>{user}<wbr />@{domain}</Reveal>
        <Reveal className="foot mono">
          <a href={LINKEDIN} {...external}>LinkedIn: /in/nuriaruizfont</a>
          <span>© 2026 Núria Ruiz</span>
        </Reveal>
      </div>
    </section>
  );
}
