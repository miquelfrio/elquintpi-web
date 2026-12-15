import React from "react";
import { sendRequest, SITE } from "../../shared/contact.js";
const packs = [
  {
    name: 'Experiencia Básica',
    duration: '2 h 30 min',
    people: '2–8 personas',
    price: '58 € / persona',
    tone: 'Monte y descubrimiento',
    includes: ['Paseo trufero', 'Demostración con perro', 'Degustación de trufa negra', 'Bebida local'],
  },
  {
    name: 'Experiencia Gourmet',
    duration: '4 h',
    people: '2–10 personas',
    price: '128 € / persona',
    tone: 'Gastronomía de temporada',
    featured: true,
    includes: ['Búsqueda de trufa', 'Cocina de la trufa en directo', 'Comida de temporada', 'Vino de la zona'],
  },
  {
    name: 'Fin de Semana Trufero',
    duration: '2 días / 1 noche',
    people: 'Parejas y grupos',
    price: 'Desde 245 €',
    tone: 'Escapada rural completa',
    includes: ['Noche en La Casuta', 'Salida trufera', 'Cena con trufa', 'Paseo por el pinar'],
  },
];

const gallery = [
  { label: 'Trufa negra recién recolectada', className: 'g1' },
  { label: 'Perro trufero en el monte mediterráneo', className: 'g2 tall' },
  { label: 'Productos de la tierra', className: 'g3' },
  { label: 'Pinares y caminos de Higueruela', className: 'g4 wide' },
  { label: 'Mesa gastronómica junto al fuego', className: 'g5' },
  { label: 'Comidas bajo los pinos', className: 'g6 tall' },
];

const faqs = [
  ['¿Ya se puede reservar?', 'Todavía no. El trufiturismo es un proyecto que pondremos en marcha a medio plazo. Escríbenos y te avisaremos cuando abramos la primera temporada. Mientras tanto, puedes pedirnos trufa fresca en la página de productos.'],
  ['¿Cuánto dura la experiencia?', 'Lo previsto es entre 2 horas y media y un fin de semana completo, según el formato. Siempre reservamos tiempo para paseo, explicación y degustación sin prisas.'],
  ['¿Qué ropa se recomienda?', 'Calzado cómodo de campo, abrigo por capas y una prenda impermeable ligera en invierno. La finca está en entorno natural y el terreno puede estar húmedo.'],
  ['¿Pueden venir niños?', 'Sí. Es una actividad muy sensorial para familias; recomendamos avisar la edad para adaptar el ritmo del paseo y la degustación.'],
  ['¿Puedo traer mi mascota?', 'Por bienestar de nuestros perros truferos, las mascotas no participan en la salida. Si te alojas en La Casuta, tu perro puede quedarse allí descansando.'],
  ['¿Cuál es la temporada de trufa negra?', 'La temporada principal de Tuber melanosporum suele ir de diciembre a marzo, dependiendo del clima y la maduración de cada campaña.'],
  ['¿Qué ocurre si hay mal tiempo?', 'Si las condiciones impiden disfrutar la salida, se propone cambio de fecha o alternativa gastronómica bajo cubierta según disponibilidad.'],
];

function Button({ children, variant = 'primary', pack }) {
  const onClick = variant === 'ghost'
    ? () => document.getElementById('packs').scrollIntoView({ behavior: 'smooth' })
    : () => sendRequest(`Hola, me interesa el trufiturismo${pack ? ` (${pack})` : ''} en El Quint Pi. Avisadme cuando esté disponible.`);
  return <button className={`btn ${variant}`} type="button" onClick={onClick}>{children}</button>;
}

function App() {
  return (
    <>
      <style>{`
        :root {
          --ink: #241a13;
          --muted: #75685c;
          --cream: #f6efe2;
          --paper: #fffaf0;
          --soil: #3a2619;
          --moss: #4f5b38;
          --gold: #c69b57;
          --truffle: #17110f;
          --line: rgba(64, 43, 28, .14);
          --shadow: 0 28px 80px rgba(43, 30, 18, .16);
          --radius: 30px;
        }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: var(--cream); color: var(--ink); font-family: ui-serif, Georgia, Cambria, 'Times New Roman', serif; }
        button, input, textarea, select { font: inherit; }
        .page { overflow: hidden; background: radial-gradient(circle at 84% 10%, rgba(198,155,87,.22), transparent 30rem), linear-gradient(180deg, #f8f0df 0%, #efe2ce 58%, #f8f0df 100%); }
        .nav { position: fixed; inset: 18px 24px auto; z-index: 20; display: flex; align-items: center; justify-content: space-between; max-width: 1180px; margin: 0 auto; padding: 12px 14px 12px 18px; border: 1px solid rgba(255,255,255,.3); border-radius: 999px; background: rgba(31, 22, 16, .56); color: #fff7e8; backdrop-filter: blur(18px); left: 50%; transform: translateX(-50%); width: calc(100% - 48px); box-shadow: 0 16px 50px rgba(0,0,0,.18); }
        .brand { display: flex; gap: 10px; align-items: center; letter-spacing: .08em; text-transform: uppercase; font-size: .76rem; }
        .mark { width: 34px; height: 34px; border-radius: 50%; background: radial-gradient(circle at 38% 35%, #e6c078, #8a6636 38%, #1c1511 40%); box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); }
        .nav a { color: inherit; text-decoration: none; font-family: ui-sans-serif, system-ui, sans-serif; font-size: .82rem; opacity: .82; }
        .links { display: flex; gap: 22px; align-items: center; }
        .hero { min-height: 100svh; position: relative; display: grid; align-items: end; padding: 112px clamp(20px, 5vw, 72px) 48px; color: #fff8eb; }
        .hero::before { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(20,14,10,.34), rgba(20,14,10,.55) 42%, rgba(20,14,10,.90)), radial-gradient(circle at 20% 28%, rgba(221,175,91,.23), transparent 24rem), linear-gradient(120deg, #1f1711 0%, #51361f 36%, #80704a 58%, #251a12 100%); }
        .hero::after { content: ''; position: absolute; inset: auto 5vw 5vw auto; width: min(42vw, 520px); height: min(34vw, 420px); border-radius: 46% 54% 48% 52%; background: radial-gradient(circle at 35% 35%, rgba(255,241,201,.22), transparent 25%), radial-gradient(circle at 52% 64%, #0f0d0b 0 5%, transparent 6%), radial-gradient(circle at 62% 68%, #0f0d0b 0 4%, transparent 5%), linear-gradient(145deg, rgba(216,197,152,.36), rgba(42,31,22,.18)); filter: blur(.2px); opacity: .85; animation: float 9s ease-in-out infinite; }
        .hero-art { position: absolute; inset: 0; opacity: .92; mix-blend-mode: screen; background-image: radial-gradient(ellipse at 72% 66%, rgba(9,7,6,.85) 0 3%, transparent 3.4%), radial-gradient(ellipse at 77% 65%, rgba(9,7,6,.85) 0 2.4%, transparent 2.8%), radial-gradient(ellipse at 74% 62%, rgba(9,7,6,.72) 0 6%, transparent 6.6%), radial-gradient(ellipse at 64% 58%, rgba(231,212,172,.35) 0 1.6%, transparent 2%), linear-gradient(165deg, transparent 0 58%, rgba(255,225,150,.22) 58.3% 59%, transparent 59.2%); }
        .hero-inner { position: relative; z-index: 2; max-width: 1180px; width: 100%; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1.05fr) 360px; gap: 36px; align-items: end; }
        .eyebrow { display: inline-flex; gap: 10px; align-items: center; padding: 8px 12px; border: 1px solid rgba(255,255,255,.24); border-radius: 999px; background: rgba(255,255,255,.08); backdrop-filter: blur(12px); font-family: ui-sans-serif, system-ui, sans-serif; font-size: .78rem; letter-spacing: .08em; text-transform: uppercase; }
        h1 { margin: 22px 0 0; font-size: clamp(3.4rem, 8.2vw, 8.9rem); line-height: .88; letter-spacing: -.07em; max-width: 970px; text-wrap: balance; }
        .sub { margin: 26px 0 0; max-width: 680px; color: rgba(255,248,235,.84); font-size: clamp(1.12rem, 2vw, 1.55rem); line-height: 1.55; }
        .hero-actions { margin-top: 34px; display: flex; gap: 14px; flex-wrap: wrap; align-items: center; }
        .btn { border: 0; border-radius: 999px; padding: 15px 22px; cursor: pointer; transition: transform .25s ease, box-shadow .25s ease, background .25s ease; font-family: ui-sans-serif, system-ui, sans-serif; font-weight: 700; font-size: .95rem; }
        .btn:hover { transform: translateY(-2px); }
        .btn:focus-visible, a:focus-visible { outline: 3px solid rgba(198,155,87,.55); outline-offset: 3px; }
        .btn.primary { background: linear-gradient(135deg, #f2d28d, #b88232); color: #22160f; box-shadow: 0 18px 38px rgba(142,91,33,.32); }
        .btn.ghost { background: rgba(255,255,255,.1); color: #fff6e8; border: 1px solid rgba(255,255,255,.22); }
        .video-card { position: relative; padding: 18px; border-radius: var(--radius); background: rgba(255,255,255,.1); backdrop-filter: blur(18px); border: 1px solid rgba(255,255,255,.2); box-shadow: 0 22px 70px rgba(0,0,0,.28); font-family: ui-sans-serif, system-ui, sans-serif; }
        .video-thumb { height: 220px; border-radius: 22px; background: radial-gradient(circle at 42% 40%, rgba(255,225,165,.7), transparent 3.8rem), linear-gradient(145deg, rgba(23,17,13,.25), rgba(23,17,13,.88)), linear-gradient(110deg, #514127, #9d8b61 45%, #2a2118); display: grid; place-items: center; overflow: hidden; }
        .play { width: 62px; height: 62px; border-radius: 50%; background: rgba(255,250,238,.92); color: #2c1e15; display: grid; place-items: center; box-shadow: 0 10px 34px rgba(0,0,0,.3); }
        .video-card p { margin: 14px 2px 2px; color: rgba(255,248,235,.8); font-size: .9rem; line-height: 1.55; }
        section { padding: clamp(72px, 10vw, 132px) clamp(20px, 5vw, 72px); }
        .wrap { max-width: 1180px; margin: 0 auto; }
        .section-head { display: grid; grid-template-columns: .8fr 1fr; gap: 36px; align-items: end; margin-bottom: 42px; }
        .kicker { margin: 0 0 14px; color: var(--moss); font-family: ui-sans-serif, system-ui, sans-serif; font-size: .78rem; letter-spacing: .14em; text-transform: uppercase; font-weight: 800; }
        h2 { margin: 0; font-size: clamp(2.2rem, 5vw, 5.2rem); line-height: .95; letter-spacing: -.055em; color: var(--soil); text-wrap: balance; }
        .lead { margin: 0; font-size: clamp(1.04rem, 1.5vw, 1.22rem); line-height: 1.75; color: var(--muted); }
        .experience-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; }
        .story { grid-column: span 3; padding: clamp(24px, 4vw, 42px); border-radius: var(--radius); background: rgba(255,250,240,.72); border: 1px solid var(--line); box-shadow: var(--shadow); min-height: 290px; }
        .story.large { grid-column: span 6; display: grid; grid-template-columns: 1fr 1fr; gap: 28px; align-items: center; background: linear-gradient(135deg, rgba(255,250,240,.9), rgba(230,213,185,.82)); }
        .story h3 { margin: 0 0 12px; font-size: clamp(1.5rem, 3vw, 2.6rem); line-height: 1; color: var(--soil); }
        .story p { margin: 0; color: var(--muted); line-height: 1.7; font-family: ui-sans-serif, system-ui, sans-serif; }
        .season { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
        .chip { border-radius: 999px; padding: 8px 11px; background: rgba(79,91,56,.1); color: #465033; font-family: ui-sans-serif, system-ui, sans-serif; font-size: .82rem; font-weight: 750; }
        .packs { background: #21160f; color: #fff4e2; position: relative; }
        .packs::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 12% 18%, rgba(198,155,87,.2), transparent 27rem), radial-gradient(circle at 84% 72%, rgba(95,116,73,.22), transparent 30rem); pointer-events: none; }
        .packs .wrap { position: relative; }
        .packs h2 { color: #fff3df; }
        .packs .lead { color: rgba(255,244,226,.68); }
        .pack-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
        .pack { position: relative; padding: 28px; border-radius: 32px; background: linear-gradient(180deg, rgba(255,255,255,.09), rgba(255,255,255,.045)); border: 1px solid rgba(255,255,255,.13); box-shadow: 0 24px 70px rgba(0,0,0,.24); overflow: hidden; display: flex; flex-direction: column; min-height: 520px; }
        .pack.featured { background: linear-gradient(180deg, rgba(198,155,87,.22), rgba(255,255,255,.06)); border-color: rgba(242,210,141,.35); transform: translateY(-14px); }
        .pack::before { content: ''; height: 176px; margin: -28px -28px 24px; background: radial-gradient(circle at 50% 45%, rgba(20,13,10,.9) 0 10%, transparent 10.5%), radial-gradient(circle at 39% 54%, rgba(16,11,9,.8) 0 6%, transparent 6.5%), linear-gradient(130deg, rgba(204,165,94,.76), rgba(71,62,40,.82) 54%, rgba(25,18,14,.86)); }
        .pack small { color: #d9bd7e; font-family: ui-sans-serif, system-ui, sans-serif; text-transform: uppercase; letter-spacing: .13em; font-weight: 800; }
        .pack h3 { margin: 10px 0 18px; font-size: 2rem; line-height: 1.02; }
        .meta { display: grid; gap: 8px; margin-bottom: 22px; color: rgba(255,244,226,.74); font-family: ui-sans-serif, system-ui, sans-serif; }
        .price { margin: 4px 0 22px; font-size: 1.8rem; color: #f3d18b; font-weight: 800; font-family: ui-sans-serif, system-ui, sans-serif; }
        .pack ul { list-style: none; padding: 0; margin: 0 0 28px; display: grid; gap: 12px; font-family: ui-sans-serif, system-ui, sans-serif; color: rgba(255,244,226,.84); }
        .pack li::before { content: '✦'; color: #d4a85a; margin-right: 9px; }
        .pack .btn { margin-top: auto; width: 100%; }
        .gallery-grid { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 170px; gap: 16px; }
        .photo { border-radius: 28px; padding: 18px; display: flex; align-items: end; color: #fff8ec; min-height: 160px; box-shadow: var(--shadow); overflow: hidden; position: relative; background: linear-gradient(135deg, #56442c, #17110d); }
        .photo::before { content: ''; position: absolute; inset: 0; background: var(--bg), linear-gradient(145deg, rgba(20,13,10,.06), rgba(20,13,10,.55)); transition: transform .6s ease; }
        .photo:hover::before { transform: scale(1.05); }
        .photo span { position: relative; z-index: 1; max-width: 14rem; font-family: ui-sans-serif, system-ui, sans-serif; font-weight: 750; text-shadow: 0 2px 12px rgba(0,0,0,.4); }
        .tall { grid-row: span 2; } .wide { grid-column: span 2; }
        .g1 { --bg: radial-gradient(circle at 35% 56%, #15100d 0 11%, transparent 11.5%), radial-gradient(circle at 56% 42%, #2d2119 0 7%, transparent 7.5%), linear-gradient(140deg, #b58a4d, #2d2015); }
        .g2 { --bg: radial-gradient(ellipse at 52% 58%, #17110d 0 21%, transparent 22%), radial-gradient(circle at 43% 44%, #f1d7a8 0 4%, transparent 4.5%), linear-gradient(150deg, #807147, #24301d); }
        .g3 { --bg: radial-gradient(circle at 50% 50%, #fff0cf 0 18%, transparent 19%), repeating-linear-gradient(120deg, rgba(29,19,13,.9) 0 4px, transparent 4px 10px), linear-gradient(135deg, #d2aa65, #3c2618); }
        .g4 { --bg: linear-gradient(175deg, rgba(246,213,139,.45), transparent 35%), repeating-linear-gradient(112deg, rgba(31,42,25,.45) 0 2px, transparent 2px 36px), linear-gradient(135deg, #a99765, #303c25); }
        .g5 { --bg: radial-gradient(circle at 28% 35%, rgba(255,219,142,.85), transparent 7rem), linear-gradient(135deg, #5b321b, #18110d); }
        .g6 { --bg: radial-gradient(circle at 44% 44%, #20150e 0 8%, transparent 8.5%), repeating-linear-gradient(35deg, rgba(243,196,104,.45) 0 5px, transparent 5px 18px), linear-gradient(145deg, #8b6532, #281a11); }
        .testimonials { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 18px; }
        .quote { border-radius: 30px; padding: 28px; background: rgba(255,250,240,.76); border: 1px solid var(--line); box-shadow: 0 18px 60px rgba(56,40,26,.1); }
        .quote p { margin: 0 0 24px; color: #4d3b2d; line-height: 1.7; font-size: 1.05rem; }
        .quote strong { display: block; color: var(--soil); font-family: ui-sans-serif, system-ui, sans-serif; }
        .quote span { color: var(--muted); font-family: ui-sans-serif, system-ui, sans-serif; font-size: .9rem; }
        .faq { display: grid; grid-template-columns: .72fr 1fr; gap: 44px; }
        .faq-list { display: grid; gap: 12px; }
        details { border-radius: 22px; background: rgba(255,250,240,.76); border: 1px solid var(--line); padding: 20px 22px; }
        summary { cursor: pointer; font-family: ui-sans-serif, system-ui, sans-serif; font-weight: 800; color: var(--soil); }
        details p { margin: 12px 0 0; color: var(--muted); line-height: 1.65; font-family: ui-sans-serif, system-ui, sans-serif; }
        .final { padding-top: 0; }
        .cta { min-height: 460px; display: grid; place-items: center; text-align: center; border-radius: 42px; color: #fff8ec; padding: clamp(38px, 7vw, 86px); background: radial-gradient(circle at 20% 20%, rgba(242,210,141,.28), transparent 20rem), linear-gradient(135deg, rgba(25,18,13,.45), rgba(25,18,13,.88)), linear-gradient(120deg, #6d5b37, #1b130f); box-shadow: var(--shadow); }
        .cta h2 { color: #fff8ec; max-width: 890px; margin: 0 auto 24px; }
        .cta p { color: rgba(255,248,236,.78); max-width: 640px; margin: 0 auto 30px; font-size: 1.12rem; line-height: 1.7; }
        footer { padding: 30px clamp(20px,5vw,72px) 48px; color: var(--muted); font-family: ui-sans-serif, system-ui, sans-serif; }
        .foot { max-width: 1180px; margin: 0 auto; display: flex; justify-content: space-between; gap: 18px; border-top: 1px solid var(--line); padding-top: 22px; flex-wrap: wrap; }
        .reveal { animation: rise .8s ease both; }
        @keyframes rise { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 50% { transform: translateY(-16px) rotate(1.5deg); } }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; } }
        @media (max-width: 900px) { .links { display: none; } .hero-inner, .section-head, .story.large, .faq { grid-template-columns: 1fr; } .video-card { max-width: 420px; } .experience-grid, .pack-grid, .testimonials { grid-template-columns: 1fr; } .story, .story.large { grid-column: span 1; } .pack.featured { transform: none; } .gallery-grid { grid-template-columns: 1fr 1fr; } .wide { grid-column: span 1; } }
        @media (max-width: 560px) { .nav { inset-top: 12px; width: calc(100% - 24px); } .hero { padding-inline: 18px; } h1 { font-size: clamp(3rem, 17vw, 4.4rem); } .gallery-grid { grid-template-columns: 1fr; grid-auto-rows: 220px; } .tall { grid-row: span 1; } .hero-actions, .foot { flex-direction: column; align-items: stretch; } .btn { width: 100%; } }
        .g1{--bg:url(/assets/img/trufas-800.webp) center/cover}.g2{--bg:url(/assets/img/perro-trufero-800.webp) center/cover}.g3{--bg:url(/assets/img/productos-ecologicos-800.webp) center/cover}.g4{--bg:url(/assets/img/paisaje-altiplano-800.webp) center/cover}.g5{--bg:url(/assets/img/chimenea-800.webp) center/cover}.g6{--bg:url(/assets/img/comida-pinos-800.webp) center/cover}
      `}</style>
      <div className="page">
        <nav className="nav" aria-label="Principal">
          <a className="brand" href="/"><span className="mark" aria-hidden="true" /> El Quint Pi</a>
          <div className="links">
            <a href="#experiencia">Experiencia</a>
            <a href="#packs">Packs</a>
            <a href="#galeria">Galería</a>
            <a href="#faq">FAQ</a>
          </div>
        </nav>

        <header className="hero">
          <div className="hero-art" aria-hidden="true" />
          <div className="hero-inner reveal">
            <div>
              <span className="eyebrow">Trufiturismo en preparación · Higueruela, Albacete</span>
              <h1>Descubre el mundo de la trufa negra</h1>
              <p className="sub">Adéntrate en el monte mediterráneo con perros truferos, descubre el ritual de la recolección y termina alrededor de la mesa con producto local y calma rural. Estamos preparando esta experiencia a medio plazo: todavía no se puede reservar.</p>
              <div className="hero-actions">
                <Button>Avísame cuando abra</Button>
                <Button variant="ghost">Ver formatos previstos</Button>
              </div>
            </div>
            <aside className="video-card" aria-label="Nuestros perros truferos">
              <div className="video-thumb"><span className="play" aria-hidden="true">▶</span></div>
              <p>Nuestros perros truferos marcan la tierra; tú descubres la trufa. Después, a la mesa.</p>
            </aside>
          </div>
        </header>

        <main>
          <section id="experiencia">
            <div className="wrap">
              <div className="section-head reveal">
                <div><p className="kicker">La experiencia</p><h2>Un encuentro íntimo con la tierra.</h2></div>
                <p className="lead">El trufiturismo es una forma pausada y sensorial de comprender la trufa negra: su cultivo, su búsqueda con perros entrenados, la lectura del monte y el placer de degustarla en el momento exacto de temporada.</p>
              </div>
              <div className="experience-grid">
                <article className="story large reveal">
                  <div><h3>Perros truferos, monte y recolección real.</h3><p>La salida comienza con una introducción al terreno y al trabajo de los perros. Caminamos entre encinas, observamos señales del suelo y, cuando el perro marca, se extrae la trufa con cuidado para proteger el trufero.</p></div>
                  <div><p>Después llega la parte gastronómica: aroma, conservación, laminado y degustación con productos de la zona. Una experiencia auténtica, en grupos pequeños y guiada por la familia, que conoce cada rincón de la finca.</p><div className="season"><span className="chip">Temporada: diciembre–marzo</span><span className="chip">Grupos reducidos</span><span className="chip">Producto local</span></div></div>
                </article>
                <article className="story reveal"><h3>Degustación</h3><p>Cata sencilla para entender intensidad, textura y maridajes de la trufa negra de invierno.</p></article>
                <article className="story reveal"><h3>Gastronomía</h3><p>Platos sencillos de temporada pensados para respetar el aroma de la trufa.</p></article>
              </div>
            </div>
          </section>

          <section className="packs" id="packs">
            <div className="wrap">
              <div className="section-head reveal">
                <div><p className="kicker">Formatos previstos</p><h2>Así queremos que vivas la trufa.</h2></div>
                <p className="lead">Tres formatos pensados para parejas, familias y grupos pequeños. Son una propuesta: precios y contenidos pueden cambiar antes de abrir.</p>
              </div>
              <div className="pack-grid">
                {packs.map((pack) => (
                  <article className={`pack ${pack.featured ? 'featured' : ''}`} key={pack.name}>
                    <small>{pack.tone}</small><h3>{pack.name}</h3>
                    <div className="meta"><span>{pack.duration}</span><span>{pack.people}</span></div>
                    <div className="price">{pack.price}</div>
                    <small style={{ display: "block", marginTop: -6, opacity: .75 }}>Precio previsto · aún no disponible</small>
                    <ul>{pack.includes.map((item) => <li key={item}>{item}</li>)}</ul>
                    <Button pack={pack.name}>Me interesa</Button>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="galeria">
            <div className="wrap">
              <div className="section-head reveal">
                <div><p className="kicker">Galería</p><h2>Texturas de una escapada auténtica.</h2></div>
                <p className="lead">Trufas, perros, fuego y pinares: así se vive una jornada trufera en El Quint Pi.</p>
              </div>
              <div className="gallery-grid">{gallery.map((item) => <div className={`photo ${item.className}`} key={item.label} role="img" aria-label={item.label}><span>{item.label}</span></div>)}</div>
            </div>
          </section>


          <section id="faq">
            <div className="wrap faq">
              <div><p className="kicker">Preguntas frecuentes</p><h2>Todo preparado antes de venir.</h2></div>
              <div className="faq-list">{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
            </div>
          </section>

          <section className="final">
            <div className="wrap cta reveal">
              <div><p className="kicker">Lista de espera</p><h2>¿Quieres ser de los primeros en buscar trufa con nosotros?</h2><p>Escríbenos y te avisaremos cuando abramos la primera temporada. Sin compromiso.</p><Button>Avísame cuando abra</Button></div>
            </div>
          </section>
        </main>
        <footer><div className="foot"><span>El Quint Pi · Higueruela, Albacete</span><span>Trufa negra · Naturaleza · Gastronomía local</span></div></footer>
      </div>
    </>
  );
}

export default App;
