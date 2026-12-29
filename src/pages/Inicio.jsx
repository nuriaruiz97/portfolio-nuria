import Photo from '../components/Photo.jsx';
import Ticker from '../components/Ticker.jsx';
import Hands from '../components/Hands.jsx';
import Migration from '../components/Migration.jsx';
import { Burst, Checks } from '../components/Banner.jsx';
import { Ghost, Glitch } from '../components/Titles.jsx';
import { CvButton, external } from '../components/Links.jsx';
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
      <div className="hero-type">
        <Ghost size="word" bottom>{t.home.designer}</Ghost>
        <h1>
          <span className="pre">{t.home.think}</span>{' '}
          <span className="word">{t.home.designer}<Burst spin className="word-burst" /></span>{' '}
          <span className="pre">{t.home.build}</span>{' '}
          <Glitch as="span" className="word accent" text={t.home.developer} />
        </h1>
        <Ghost size="word">{t.home.developer}</Ghost>
        <p className="lead"><strong>{t.home.hello}.</strong> {t.home.lead}</p>
        <p className="hero-facts label">{t.home.facts}</p>
        <div className="ctas">
          <a className="btn btn-primary" href={t.paths.proyectos}>{t.home.seeProjects}</a>
          <a className="btn btn-ghost" href={t.paths.curriculum}>{t.home.myCv}</a>
          <CvButton />
        </div>
      </div>
      <Photo src="/assets/img/nuria-ruiz-grande.jpg" alt={t.portrait} width="800" height="800" caption="UI Developer" />
    </div>
  );
}

function Statement() {
  const { home } = useText();
  return (
    <div className="statement">
      <img src="/assets/img/teclado.jpg" alt="" />
      <p>{home.claim}</p>
    </div>
  );
}

function Services() {
  const { home } = useText();
  return (
    <section className="services">
      <div className="wrap">
        <h2 className="giant">{home.whatIDo[0]} <span className="accent">{home.whatIDo[1]}</span></h2>
        <span className="shout note" aria-hidden="true">{home.note}</span>
        <div className="services-checks"><Checks /></div>
        <div className="services-list">
          {home.services.map(({ title, text }) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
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
          <h2 className="h2">{t.home.featured}</h2>
          <a className="sec-link label" href={t.paths.proyectos}>{t.home.seeDetail}</a>
        </div>
        <a className="hx" href={t.paths.proyectos}>
          <div className="hx-txt">
            <h3>nuclio.school</h3>
            <p className="nx-pill label">{t.currentProject}</p>
            <Migration className="hx-mig" />
            <p className="hx-p">{t.home.nuclio}</p>
            <p className="hx-more">{t.home.seeCase}</p>
          </div>
          <div className="hx-media"><img src="/assets/img/nuclio-home-nueva.jpg" alt={t.home.nuclioAlt} /></div>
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
    <a className="card" href={`${t.paths.proyectos}#proyecto-${slug}`}>
      <div className="card-img"><img loading="lazy" src={`/assets/img/${slug}.jpg`} alt={cardAlt} /></div>
      <div className="card-txt">
        <h3>{name}</h3>
        <p className={design ? 'card-tag label ux' : 'card-tag label'}>{tag}</p>
        <p>{cardText}</p>
        <span className="arrow" aria-hidden="true">↗</span>
      </div>
    </a>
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
                  {[...word.toUpperCase()].map((letter, i) => <span key={i} className="key">{letter}</span>)}
                </span>
              ))}
            </h2>
            <p className="intro">{home.howIntro}</p>
          </div>
          <Photo loading="lazy" src="/assets/img/cables.jpg" alt="" />
        </div>
        <ol className="steps">
          {home.steps.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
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
    <section className="contact" id="contacto">
      <Burst spin className="contact-burst" />
      <div className="wrap">
        <p className="shout">{t.home.projectInMind}</p>
        <Glitch as="h2" className="big" text={t.letsTalk} />
        <a className="mail" href={`mailto:${EMAIL}`}>{user}<wbr />@{domain}</a>
        <div className="foot label">
          <a href={LINKEDIN} {...external}>LinkedIn: /in/nuriaruizfont</a>
          <span>© 2026 Núria Ruiz</span>
        </div>
      </div>
    </section>
  );
}
