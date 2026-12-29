import Hands from '../components/Hands.jsx';
import { AsciiBurst, AsciiChecks, AsciiKeys, AsciiPortrait, AsciiTitle } from '../components/Ascii.jsx';
import { external } from '../components/Links.jsx';
import { drawWord } from '../ascii.js';
import { CV, EMAIL, LINKEDIN } from '../data/contact.js';
import { projects } from '../data/projects.js';
import { useText } from '../texts/index.js';
import '../inicio.css';

export default function Inicio() {
  return (
    <>
      <Hero />
      <Ticker />
      <Statement />
      <Services />
      <Work />
      <AsciiChecks className="to-butter" />
      <HowIWork />
      <Hands />
      <AsciiChecks className="to-plum" />
      <Contact />
    </>
  );
}

function Hero() {
  const t = useText();
  return (
    <div className="h90">
      <div className="h90-type">
        <h1>
          <span className="h90-pre">{t.home.think}</span>{' '}
          <AsciiTitle text={t.home.designer} ink="o+*~" cols={104} />{' '}
          <span className="h90-pre">{t.home.build}</span>{' '}
          <AsciiTitle text={t.home.developer} ink="{</>}=;" cols={104} glitch />
        </h1>
        <p className="h90-lead"><strong>{t.home.hello}.</strong> {t.home.lead}</p>
        <p className="h90-facts">{t.home.facts}</p>
        <div className="h90-ctas">
          <a className="b90 b90-main" href={t.paths.proyectos}>{t.home.seeProjects}</a>
          <a className="b90" href={t.paths.curriculum}>{t.home.myCv}</a>
          <a className="b90" href={CV[t.lang]} download>{t.downloadCv}</a>
        </div>
      </div>
      <AsciiPortrait />
    </div>
  );
}

// Cinta de palabras, quieta. Va repetida para llenar el ancho de la pantalla
function Ticker() {
  const { ticker } = useText().home;
  return <p className="t90" aria-hidden="true">{[...ticker, ...ticker].join(' *** ')}</p>;
}

// La frase, dentro de un comentario de código
function Statement() {
  const { home } = useText();
  return (
    <div className="c90">
      <span className="c90-line" aria-hidden="true">/{'*'.repeat(200)}</span>
      <p>{home.claim}</p>
      <span className="c90-line c90-end" aria-hidden="true">{'*'.repeat(200)}/</span>
    </div>
  );
}

// Un dibujo por servicio: una interfaz, una etiqueta de código y el camino del problema a la web publicada
const DRAWINGS = [
  `.--------------------.
| o o o              |
|--------------------|
|  .------.  ======  |
|  | \\  / |  ----    |
|  |  \\/  |  ------  |
|  '------'  [ OK ]  |
'--------------------'`,
  drawWord('</>').join('\n'),
  `.---.
| ? |--.
'---'  |   .---.
       '-->| # |--.
           '---'  |
            .-----v-----.
            | www  ~~~  |
            '-----------'`,
];

function Services() {
  const { home } = useText();
  return (
    <section className="s90 on-white">
      <div className="wrap">
        <h2><AsciiTitle text={home.whatIDo.join(' ')} phoneCols={46} /></h2>
        <p className="s90-note" aria-hidden="true">{home.note}</p>
        <div className="s90-list">
          {home.services.map(({ title, text }, i) => (
            <div key={title}>
              <pre aria-hidden="true">{DRAWINGS[i]}</pre>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  const t = useText();
  return (
    <section className="s90 on-plum">
      <div className="wrap">
        <div className="w90-head">
          <h2><AsciiTitle text={t.home.featured} /></h2>
          <a href={t.paths.proyectos}>{t.home.seeDetail}</a>
        </div>
        <a className="w90 w90-big" href={t.paths.proyectos}>
          <h3>nuclio.school</h3>
          <div className="w90-img"><img src="/assets/img/nuclio-home-nueva.jpg" alt={t.home.nuclioAlt} /></div>
          <div className="w90-txt">
            <p className="w90-tag">{t.currentProject}</p>
            <p className="w90-mig"><s>WordPress</s> <span aria-hidden="true">==&gt;</span> <strong>Astro</strong></p>
            <p>{t.home.nuclio}</p>
            <p className="b90 b90-main">{t.home.seeCase}</p>
          </div>
        </a>
        <div className="w90-cards">
          {projects.map((project) => <Card key={project.slug} {...project} {...t.projects.items[project.slug]} />)}
        </div>
      </div>
    </section>
  );
}

function Card({ slug, name, tag, cardText, cardAlt }) {
  const t = useText();
  return (
    <a className="w90" href={`${t.paths.proyectos}#proyecto-${slug}`}>
      <h3>{name}</h3>
      <div className="w90-img"><img loading="lazy" src={`/assets/img/${slug}.jpg`} alt={cardAlt} /></div>
      <div className="w90-txt">
        <p className="w90-tag">{tag}</p>
        <p>{cardText}</p>
      </div>
    </a>
  );
}

function HowIWork() {
  const { home } = useText();
  return (
    <section className="s90 on-butter">
      <div className="wrap">
        <div className="k90">
          <div>
            <AsciiKeys words={home.howIWork} />
            <p className="k90-intro">{home.howIntro}</p>
          </div>
          <AsciiBurst />
        </div>
        <ol className="k90-steps">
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
    <section className="s90 on-plum m90" id="contacto">
      <div className="wrap">
        <p className="m90-ask">{t.home.projectInMind}</p>
        <h2><AsciiTitle text={t.letsTalk} glitch /></h2>
        <a className="m90-mail" href={`mailto:${EMAIL}`}>{user}<wbr />@{domain}</a>
        <div className="m90-foot">
          <a href={LINKEDIN} {...external}>LinkedIn: /in/nuriaruizfont</a>
          <span>© 2026 Núria Ruiz</span>
        </div>
      </div>
    </section>
  );
}
