import Photo from '../components/Photo.jsx';
import Ticker from '../components/Ticker.jsx';
import Hands from '../components/Hands.jsx';
import Migration from '../components/Migration.jsx';
import { Burst } from '../components/Banner.jsx';
import { BulgeBoard, WarpLine, WarpTitle } from '../components/Warp.jsx';
import { CvButton, external } from '../components/Links.jsx';
import { EMAIL, LINKEDIN } from '../data/contact.js';
import { projects } from '../data/projects.js';
import { useText } from '../texts/index.js';
import '../inicio.css';

export default function Inicio() {
  return (
    <div className="home">
      <Hero />
      <Ticker />
      <Statement />
      <Services />
      <Work />
      <BulgeBoard shape="strip" />
      <HowIWork />
      <Hands />
      <Contact />
    </div>
  );
}

function Hero() {
  const t = useText();
  const { think, designer, build, developer } = t.home;
  return (
    <div className="top">
      <div className="top-text">
        <h1>
          <span className="sr">{`${think} ${designer} ${build} ${developer}`}</span>
          <WarpTitle lines={[
            { text: think, size: 0.7 },
            { text: designer, size: 1.25 },
            { text: build, size: 0.7 },
            { text: developer, size: 1.2, className: 'accent', glitch: true },
          ]} />
        </h1>
        <div>
          <p className="top-hello">{t.home.hello}.</p>
          <p className="top-lead">{t.home.lead}</p>
          <p className="top-facts label">{t.home.facts}</p>
          <div className="ctas">
            <a className="btn btn-primary" href={t.paths.proyectos}>{t.home.seeProjects}</a>
            <a className="btn btn-ghost" href={t.paths.curriculum}>{t.home.myCv}</a>
            <CvButton />
          </div>
        </div>
      </div>
      <div className="top-photo">
        <BulgeBoard shape="column" />
        <Photo src="/assets/img/nuria-ruiz-grande.jpg" alt={t.portrait} width="800" height="800" caption="UI Developer" />
        <Burst spin className="top-burst" />
      </div>
    </div>
  );
}

function Statement() {
  const { home } = useText();
  return (
    <div className="claim">
      <BulgeBoard />
      <p className="loud">{home.claim}</p>
    </div>
  );
}

function Services() {
  const { home } = useText();
  return (
    <section className="does">
      <div className="does-title">
        <h2 className="loud"><span className="hollow">{home.whatIDo[0]}</span> <span>{home.whatIDo[1]}</span></h2>
        <span className="loud does-note" aria-hidden="true">{home.note}</span>
      </div>
      <div className="does-list">
        {home.services.map(({ title, text }) => (
          <div key={title}><h3>{title}</h3><p>{text}</p></div>
        ))}
      </div>
    </section>
  );
}

function Work() {
  const t = useText();
  const [first, ...rest] = t.home.featured.split(' ');
  return (
    <section className="show">
      <div className="show-head">
        <h2 className="loud">{first} <span className="hollow">{rest.join(' ')}</span></h2>
        <a className="sec-link" href={t.paths.proyectos}>{t.home.seeDetail}</a>
      </div>
      <div className="cards">
        <Card className="card-main" href={t.paths.proyectos} name="nuclio.school" img="nuclio-home-nueva" alt={t.home.nuclioAlt} tag={t.currentProject}>
          <Migration className="hx-mig" />
          <p>{t.home.nuclio}</p>
        </Card>
        {projects.map(({ slug, name, design }) => {
          const { tag, cardText, cardAlt } = t.projects.items[slug];
          return (
            <Card key={slug} href={`${t.paths.proyectos}#proyecto-${slug}`} name={name} img={slug} alt={cardAlt} tag={tag} design={design}>
              <p>{cardText}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

// `--letters` ajusta la letra para que el nombre quepa entero en una línea
function Card({ className = '', href, name, img, alt, tag, design, children }) {
  return (
    <a className={`card ${className}`} href={href} style={{ '--letters': name.length }}>
      <div className="card-img"><img loading="lazy" src={`/assets/img/${img}.jpg`} alt={alt} /></div>
      <div className="card-txt">
        <h3>{name}</h3>
        <p className={design ? 'card-tag label ux' : 'card-tag label'}>{tag}</p>
        {children}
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
            <p className="loud intro">{home.howIntro}</p>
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
    <section className="talk" id="contacto">
      <p className="loud hollow">{t.home.projectInMind}</p>
      <h2><span className="sr">{t.letsTalk}</span><WarpLine text={t.letsTalk} /></h2>
      <a className="loud talk-mail" href={`mailto:${EMAIL}`}>{user}<wbr />@{domain}</a>
      <div className="foot label">
        <a href={LINKEDIN} {...external}>LinkedIn: /in/nuriaruizfont</a>
        <span>© 2026 Núria Ruiz</span>
      </div>
      <BulgeBoard shape="strip" />
    </section>
  );
}
