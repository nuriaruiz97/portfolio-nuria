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
import { claim, services, steps } from '../data/home.js';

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
  return (
    <div className="hero">
      <div className="hero-type grid">
        <Reveal as="p" className="hello mono"><span aria-hidden="true">&gt;_</span> Hola mundo, soy Núria Ruiz</Reveal>
        <Ghost size="word" bottom reveal>diseñadora.</Ghost>
        <h1>
          <Reveal as="span" effect="mask" className="pre">Pienso como</Reveal>{' '}
          <Reveal as="span" effect="mask" className="word">diseñadora.<Burst spin className="word-burst" /></Reveal>{' '}
          <Reveal as="span" effect="mask" className="pre">Construyo como</Reveal>{' '}
          <Glitch as="span" className="word accent" text="programadora." loop />
        </h1>
        <Ghost size="word" reveal>programadora.</Ghost>
        <Reveal as="p" className="lead">UI Developer, Frontend y UX/UI Designer. Convierto ideas en experiencias digitales que funcionan: del prototipo en Figma al código en producción.</Reveal>
        <Reveal className="ctas">
          <a className="btn btn-primary" href="#proyectos">Ver proyectos</a>
          <a className="btn btn-ghost" href="#curriculum">Mi currículum</a>
          <CvButton />
        </Reveal>
      </div>
      <Photo src="assets/img/nuria-ruiz-grande.jpg" alt="Retrato de Núria Ruiz" width="800" height="800" caption="UI Developer" />
    </div>
  );
}

// El manifiesto entra palabra a palabra
function Statement() {
  const ref = useRef(null);
  useDrift(ref);
  return (
    <div className="statement">
      <img ref={ref} src="assets/img/teclado.jpg" alt="" />
      <p>
        {claim.split(' ').map((word, i) => (
          <Fragment key={i}>{i > 0 && ' '}<Reveal as="span" className="w">{word}</Reveal></Fragment>
        ))}
      </p>
    </div>
  );
}

function Services() {
  return (
    <section className="services">
      <div className="wrap">
        <Reveal as="h2" effect="mask" className="giant">Lo que <span className="accent">hago</span></Reveal>
        <Reveal as="span" effect="stamp" className="shout note" aria-hidden="true">del prototipo al código</Reveal>
        <Reveal effect="wipe" className="services-checks"><Checks /></Reveal>
        <div className="three">
          {services.map(({ title, text }) => (
            <Reveal key={title}><h3>{title}</h3><p>{text}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="work">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="h2" effect="mask" className="h2">Proyectos destacados</Reveal>
          <Reveal as="a" className="sec-link mono" href="#proyectos">Ver proyectos en detalle</Reveal>
        </div>
        <a className="hx" href="#proyectos">
          <div className="hx-txt">
            <Reveal as="p" effect="stamp" className="nx-pill mono">Proyecto actual</Reveal>
            <h3>nuclio.school</h3>
            <Migration className="hx-mig" />
            <Reveal as="p" className="hx-p">Desarrollo y mantenimiento de la web de Nuclio Digital School: migración de WordPress a Astro con código a medida, Vite, Git y Vercel, landing pages de Figma a producción y mejoras de SEO técnico y rendimiento.</Reveal>
            <Reveal as="p" className="hx-more">Ver caso completo</Reveal>
          </div>
          <Reveal effect="wipe" className="hx-media"><img src="assets/img/nuclio-home-nueva.jpg" alt="Nueva home de Nuclio Digital School" /></Reveal>
        </a>
        <div className="cards">
          {projects.map((project) => <Card key={project.slug} {...project} />)}
        </div>
      </div>
    </section>
  );
}

function Card({ slug, name, tag, design, cardText, cardAlt }) {
  return (
    <Reveal as="a" className="card" href={`#proyecto-${slug}`}>
      <div className="card-img"><img loading="lazy" src={`assets/img/${slug}.jpg`} alt={cardAlt} /></div>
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
  return (
    <section className="light sec">
      <div className="wrap">
        <div className="how">
          <div>
            <h2 className="keys" aria-label="Cómo trabajo">
              {['CÓMO', 'TRABAJO'].map((word) => (
                <span key={word} className="kw" aria-hidden="true">
                  {[...word].map((letter, i) => <Reveal key={i} as="span" effect="key" className="key">{letter}</Reveal>)}
                </span>
              ))}
            </h2>
            <Reveal as="p" className="intro">Diseño con orientación al producto y desarrollo con criterio técnico.</Reveal>
          </div>
          <Photo loading="lazy" src="assets/img/cables.jpg" alt="" />
        </div>
        <ol className="steps">
          {steps.map(({ title, text }, i) => (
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
  const [user, domain] = EMAIL.split('@');
  return (
    <section className="contact grid" id="contacto">
      <Burst spin className="contact-burst" />
      <div className="wrap">
        <Reveal as="p" effect="mask" className="shout">¿Tienes un proyecto en mente?</Reveal>
        <Glitch as="h2" className="big" text="Hablemos." />
        <Reveal as="a" className="mail" href={`mailto:${EMAIL}`}>{user}<wbr />@{domain}</Reveal>
        <Reveal className="foot mono">
          <a href={LINKEDIN} {...external}>LinkedIn: /in/nuriaruizfont</a>
          <span>© 2026 Núria Ruiz</span>
        </Reveal>
      </div>
    </section>
  );
}
