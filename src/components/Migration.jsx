import Reveal from './Reveal.jsx';

// "WordPress → Astro"
export default function Migration(props) {
  return (
    <Reveal as="p" {...props}>
      <span>WordPress</span>
      <svg viewBox="0 0 64 24" aria-hidden="true"><path d="M0 12h60M50 2l10 10-10 10" fill="none" stroke="currentColor" strokeWidth="3" /></svg>
      <span>Astro</span>
    </Reveal>
  );
}
