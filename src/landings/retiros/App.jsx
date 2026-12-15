import React from "react";
import { sendRequest, goReserve, SITE } from "../../shared/contact.js";
const retreats = [
  {
    name: "Mindfulness y Silencio",
    duration: "4 días · 3 noches",
    level: "Todos los niveles",
    seats: "10 plazas",
    price: "desde 540€",
    image: "silence",
    description: "Una pausa profunda para escuchar el cuerpo, aquietar la mente y volver a lo esencial entre encinas, piedra y amaneceres lentos.",
    includes: ["Meditación", "Yoga suave", "Silencio consciente", "Alimentación saludable", "Alojamiento"]
  },
  {
    name: "Energía y Equilibrio",
    duration: "5 días · 4 noches",
    level: "Inicial / medio",
    seats: "12 plazas",
    price: "desde 690€",
    image: "forest",
    description: "Un retiro activo y restaurador para renovar la energía vital a través de respiración, naturaleza y acompañamiento grupal.",
    includes: ["Respiración consciente", "Baños de bosque", "Sesiones grupales", "Terapias holísticas"]
  },
  {
    name: "Retiro Premium Fin de Semana",
    duration: "3 días · 2 noches",
    level: "Experiencia íntima",
    seats: "8 plazas",
    price: "desde 820€",
    image: "premium",
    description: "Una experiencia de lujo rural con descanso cuidado al detalle, gastronomía consciente y prácticas guiadas al aire libre.",
    includes: ["Alojamiento premium", "Chef saludable", "Masajes", "Meditación guiada", "Actividades al aire libre"]
  }
];

const dayPlan = [
  ["07:30", "Amanecer en silencio", "Meditación suave mirando al valle y té caliente de hierbas locales."],
  ["09:00", "Desayuno consciente", "Mesa compartida con producto de temporada, pan artesano y conversación lenta."],
  ["11:00", "Práctica corporal", "Yoga restaurativo, respiración y desbloqueo de tensiones acumuladas."],
  ["13:30", "Comida vegetal", "Cocina saludable servida en patio sombreado, sin prisas ni pantallas."],
  ["17:00", "Naturaleza guiada", "Baño de bosque, paseo sensorial y ejercicios de presencia en Higueruela."],
  ["20:30", "Círculo de integración", "Meditación guiada, journaling y cierre íntimo antes del descanso."]
];

const benefits = [
  ["✦", "Reducción del estrés", "Regula el sistema nervioso con prácticas de presencia y respiración."],
  ["☾", "Descanso mental", "Silencio, ritmos lentos y espacios sin notificaciones."],
  ["◌", "Reconexión", "Tiempo para volver a escucharte sin exigencia ni ruido externo."],
  ["≈", "Equilibrio emocional", "Acompañamiento humano y herramientas sencillas para sostenerte."],
  ["⌁", "Naturaleza", "Paisaje rural, aire limpio y rutas suaves por el entorno de Higueruela."]
];

const testimonials = [
  ["Llegué agotada y salí con una calma que no recordaba. El silencio fue cuidado, no impuesto.", "Marta L.", "Retiro Mindfulness y Silencio"],
  ["La mezcla de naturaleza, comida consciente y acompañamiento hizo que todo se sintiera muy premium y muy humano.", "Raúl P.", "Retiro Premium Fin de Semana"],
  ["Volví a dormir bien. Me llevé prácticas reales para mi día a día, no solo una experiencia bonita.", "Clara S.", "Energía y Equilibrio"]
];

function LandscapeArt({ type, label }) {
  return (
    <div className={`landscape landscape-${type}`} role="img" aria-label={label}>
      <div className="sun" />
      <div className="ridge ridge-back" />
      <div className="ridge ridge-front" />
      <div className="grain" />
      {type === "hero" && <div className="meditator"><span /></div>}
      {type !== "hero" && <div className="path" />}
    </div>
  );
}

function RetreatCard({ retreat, index }) {
  return (
    <article className="retreat-card" id={index === 0 ? "retiros" : undefined}>
      <LandscapeArt type={retreat.image} label={`Paisaje natural del retiro ${retreat.name}`} />
      <div className="retreat-content">
        <div className="retreat-topline">
          <span>{retreat.duration}</span>
          <span>{retreat.level}</span>
        </div>
        <h3>{retreat.name}</h3>
        <p>{retreat.description}</p>
        <div className="retreat-meta">
          <strong>{retreat.seats}</strong>
          <strong>{retreat.price} <small style={{ fontWeight: 400, opacity: .75 }}>(sin servicio aún)</small></strong>
        </div>
        <ul>
          {retreat.includes.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <button type="button" onClick={() => goReserve({ extra: "retreats", nota: retreat.name })}>Reservar este retiro</button>
      </div>
    </article>
  );
}

function onRetreatSubmit(e) {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  sendRequest(`Hola, soy ${f.get("nombre")}. Me interesa el retiro "${f.get("retiro")}" (${f.get("fechas")}), ${f.get("plazas")} plaza(s).${f.get("notas") ? "\nNotas: " + f.get("notas") : ""}`);
}

function App() {
  return (
    <>
      <style>{`
        :root {
          --bg: oklch(0.93 0.035 84);
          --surface: oklch(0.985 0.018 86);
          --surface-2: oklch(0.88 0.045 92);
          --ink: oklch(0.22 0.035 112);
          --muted: oklch(0.43 0.035 105);
          --soft: oklch(0.66 0.055 104);
          --line: oklch(0.76 0.035 92 / .55);
          --moss: oklch(0.38 0.075 132);
          --sage: oklch(0.67 0.075 126);
          --clay: oklch(0.59 0.085 58);
          --gold: oklch(0.73 0.11 78);
          --rose: oklch(0.62 0.07 28);
          --radius-xl: 36px;
          --radius-lg: 24px;
          --radius-md: 16px;
          --shadow: 0 28px 80px oklch(0.2 0.04 95 / .16);
          color-scheme: light;
        }

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: var(--bg); color: var(--ink); font-family: Optima, Avenir Next, Segoe UI, sans-serif; }
        button, input, select, textarea { font: inherit; }
        a, button { -webkit-tap-highlight-color: transparent; }
        button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible { outline: 3px solid oklch(0.74 0.11 78 / .75); outline-offset: 4px; }

        .page { overflow: hidden; background:
          radial-gradient(circle at 12% 2%, oklch(0.86 0.075 82 / .9), transparent 30rem),
          radial-gradient(circle at 92% 12%, oklch(0.72 0.065 132 / .38), transparent 32rem),
          linear-gradient(180deg, var(--bg), oklch(0.9 0.038 88));
        }
        .noise { position: fixed; inset: 0; pointer-events: none; opacity: .13; mix-blend-mode: multiply; z-index: 2; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.72' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.35'/%3E%3C/svg%3E"); }
        .container { width: min(1160px, calc(100% - 40px)); margin: 0 auto; }

        .nav { position: fixed; top: 18px; left: 50%; transform: translateX(-50%); width: min(1120px, calc(100% - 28px)); z-index: 10; display: flex; align-items: center; justify-content: space-between; padding: 12px 14px 12px 18px; border: 1px solid oklch(1 0 0 / .36); background: oklch(0.97 0.02 86 / .72); backdrop-filter: blur(22px); border-radius: 999px; box-shadow: 0 12px 40px oklch(0.22 0.05 95 / .1); }
        .brand { display: flex; gap: 10px; align-items: center; font-weight: 700; letter-spacing: .02em; }
        .brand-mark { width: 34px; height: 34px; border-radius: 999px; display: grid; place-items: center; background: conic-gradient(from 140deg, var(--moss), var(--gold), var(--clay), var(--moss)); color: var(--surface); font-family: 'Cormorant Garamond', serif; font-size: 24px; }
        .nav-links { display: flex; gap: 24px; align-items: center; font-size: .92rem; color: var(--muted); }
        .nav-links a { color: inherit; text-decoration: none; }
        .nav-links a:hover { color: var(--ink); }
        .nav-cta { border: 0; color: var(--surface); background: var(--moss); border-radius: 999px; padding: 11px 18px; cursor: pointer; }

        .hero { min-height: 100svh; display: grid; align-items: center; padding: 116px 0 70px; position: relative; }
        .hero-grid { display: grid; grid-template-columns: minmax(0, .82fr) minmax(360px, 1fr); gap: clamp(34px, 5vw, 76px); align-items: center; }
        .eyebrow { display: inline-flex; align-items: center; gap: 10px; padding: 8px 14px; border: 1px solid var(--line); border-radius: 999px; color: var(--moss); background: oklch(1 0 0 / .28); font-size: .83rem; letter-spacing: .08em; text-transform: uppercase; }
        .eyebrow::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--gold); box-shadow: 0 0 0 7px oklch(0.73 0.11 78 / .14); }
        h1, h2, h3 { font-family: 'Cormorant Garamond', Georgia, serif; margin: 0; font-weight: 500; letter-spacing: -.035em; }
        h1 { margin-top: 26px; max-width: 760px; font-size: clamp(4.2rem, 10vw, 9.2rem); line-height: .82; }
        .hero p { max-width: 590px; color: var(--muted); font-size: clamp(1.1rem, 2vw, 1.38rem); line-height: 1.65; margin: 28px 0 0; }
        .hero-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 36px; }
        .btn { border: 1px solid transparent; border-radius: 999px; padding: 15px 24px; cursor: pointer; transition: transform .25s ease, background .25s ease, border-color .25s ease; text-decoration: none; display: inline-flex; align-items: center; justify-content: center; min-height: 52px; }
        .btn:hover { transform: translateY(-2px); }
        .btn-primary { color: var(--surface); background: var(--ink); }
        .btn-secondary { color: var(--ink); border-color: var(--line); background: oklch(1 0 0 / .32); }
        .hero-note { display: flex; gap: 18px; align-items: center; margin-top: 52px; color: var(--soft); font-size: .92rem; }
        .hero-note span { color: var(--ink); font-family: 'Cormorant Garamond', serif; font-size: 2rem; }

        .hero-visual { position: relative; min-height: 600px; }
        .hero-card { position: absolute; inset: 0; border-radius: 52px; overflow: hidden; box-shadow: var(--shadow); transform: rotate(1.8deg); border: 1px solid oklch(1 0 0 / .38); }
        .floating-card { position: absolute; left: -26px; bottom: 46px; width: min(320px, 80%); padding: 22px; border-radius: 28px; background: oklch(0.98 0.02 86 / .78); backdrop-filter: blur(18px); box-shadow: 0 18px 60px oklch(0.19 0.04 98 / .14); border: 1px solid oklch(1 0 0 / .42); }
        .floating-card strong { display: block; font-family: 'Cormorant Garamond', serif; font-size: 2.1rem; font-weight: 500; }
        .floating-card p { margin: 6px 0 0; font-size: .93rem; color: var(--muted); line-height: 1.5; }

        .landscape { position: relative; min-height: 100%; width: 100%; overflow: hidden; isolation: isolate; background: linear-gradient(180deg, oklch(0.81 0.09 72), oklch(0.69 0.075 105) 42%, oklch(0.42 0.06 126)); }
        .landscape-hero { height: 100%; }
        .landscape-silence { height: 280px; background: linear-gradient(180deg, oklch(0.82 0.08 70), oklch(0.69 0.06 94) 45%, oklch(0.39 0.05 125)); }
        .landscape-forest { height: 280px; background: linear-gradient(180deg, oklch(0.76 0.06 145), oklch(0.57 0.07 137) 47%, oklch(0.29 0.05 130)); }
        .landscape-premium { height: 280px; background: linear-gradient(180deg, oklch(0.83 0.075 58), oklch(0.68 0.065 82) 43%, oklch(0.34 0.055 90)); }
        .sun { position: absolute; top: 12%; right: 18%; width: 150px; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, oklch(0.95 0.11 82), oklch(0.79 0.13 66 / .15) 70%); filter: blur(.3px); box-shadow: 0 0 80px oklch(0.81 0.13 70 / .55); }
        .ridge { position: absolute; left: -10%; width: 120%; border-radius: 50% 50% 0 0; }
        .ridge-back { bottom: 22%; height: 38%; background: oklch(0.44 0.055 127 / .62); clip-path: polygon(0 52%, 16% 28%, 32% 44%, 51% 18%, 70% 43%, 86% 25%, 100% 48%, 100% 100%, 0 100%); }
        .ridge-front { bottom: -2%; height: 42%; background: linear-gradient(180deg, oklch(0.35 0.06 129), oklch(0.24 0.05 120)); clip-path: polygon(0 35%, 14% 44%, 28% 22%, 42% 42%, 58% 16%, 72% 37%, 91% 21%, 100% 34%, 100% 100%, 0 100%); }
        .grain { position: absolute; inset: 0; z-index: 3; background: radial-gradient(circle at 30% 26%, oklch(1 0 0 / .18), transparent 23%), linear-gradient(110deg, transparent 0 48%, oklch(1 0 0 / .11), transparent 58%); mix-blend-mode: soft-light; }
        .meditator { position: absolute; z-index: 4; left: 47%; bottom: 18%; width: 72px; height: 96px; transform: translateX(-50%); }
        .meditator::before { content: ""; position: absolute; left: 27px; top: 0; width: 22px; height: 22px; border-radius: 50%; background: oklch(0.14 0.035 112); }
        .meditator::after { content: ""; position: absolute; left: 14px; top: 26px; width: 48px; height: 46px; border-radius: 24px 24px 16px 16px; background: oklch(0.16 0.04 112); }
        .meditator span { position: absolute; left: 0; bottom: 4px; width: 72px; height: 34px; border-radius: 999px 999px 16px 16px; border-bottom: 12px solid oklch(0.13 0.035 112); border-left: 12px solid transparent; border-right: 12px solid transparent; }
        .path { position: absolute; z-index: 3; left: 42%; bottom: -8%; width: 20%; height: 42%; transform: skewX(-12deg); background: linear-gradient(180deg, oklch(0.77 0.05 82 / .1), oklch(0.83 0.045 82 / .65)); clip-path: polygon(35% 0, 64% 0, 100% 100%, 0 100%); }

        section { padding: clamp(76px, 10vw, 132px) 0; position: relative; }
        .section-head { display: grid; grid-template-columns: .8fr 1fr; gap: 46px; align-items: end; margin-bottom: 44px; }
        .section-kicker { color: var(--clay); text-transform: uppercase; letter-spacing: .12em; font-size: .78rem; font-weight: 700; }
        h2 { font-size: clamp(2.8rem, 6vw, 5.6rem); line-height: .9; }
        .section-head p, .intro p { color: var(--muted); line-height: 1.78; font-size: 1.05rem; margin: 0; }

        .intro-wrap { display: grid; grid-template-columns: 1.1fr .9fr; gap: 56px; align-items: start; }
        .intro-panel { padding: clamp(26px, 4vw, 46px); border-radius: var(--radius-xl); background: var(--surface); border: 1px solid var(--line); box-shadow: 0 20px 70px oklch(0.22 0.04 95 / .08); }
        .intro-panel h2 { margin-bottom: 24px; }
        .principles { display: grid; gap: 14px; }
        .principle { padding: 22px; border-radius: 24px; background: oklch(0.96 0.025 86 / .62); border: 1px solid var(--line); display: grid; grid-template-columns: auto 1fr; gap: 16px; align-items: start; }
        .principle b { font-family: 'Cormorant Garamond', serif; font-size: 1.45rem; font-weight: 500; }
        .principle span:first-child { width: 32px; height: 32px; border-radius: 50%; background: var(--moss); color: var(--surface); display: grid; place-items: center; }
        .principle p { grid-column: 2; font-size: .95rem; }

        .retreat-grid { display: grid; gap: 26px; }
        .retreat-card { display: grid; grid-template-columns: minmax(280px, .78fr) minmax(0, 1fr); overflow: hidden; border-radius: 34px; background: var(--surface); border: 1px solid var(--line); box-shadow: 0 18px 70px oklch(0.22 0.04 95 / .09); }
        .retreat-card:nth-child(even) { grid-template-columns: minmax(0, 1fr) minmax(280px, .78fr); }
        .retreat-card:nth-child(even) .landscape { order: 2; }
        .retreat-content { padding: clamp(26px, 4vw, 44px); }
        .retreat-topline, .retreat-meta { display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; color: var(--clay); font-size: .85rem; text-transform: uppercase; letter-spacing: .08em; }
        .retreat-content h3 { margin-top: 16px; font-size: clamp(2rem, 4vw, 3.25rem); line-height: .92; }
        .retreat-content p { color: var(--muted); line-height: 1.72; margin: 16px 0; }
        .retreat-meta { color: var(--ink); margin: 18px 0; letter-spacing: 0; text-transform: none; font-size: 1rem; }
        .retreat-content ul { list-style: none; padding: 0; margin: 20px 0 26px; display: flex; flex-wrap: wrap; gap: 10px; }
        .retreat-content li { border: 1px solid var(--line); border-radius: 999px; padding: 8px 12px; color: var(--muted); background: oklch(0.96 0.02 86 / .7); font-size: .92rem; }
        .retreat-content button { border: 0; border-radius: 999px; color: var(--surface); background: var(--moss); padding: 13px 20px; cursor: pointer; }
        .retreat-content button:hover { background: oklch(0.32 0.08 132); }

        .timeline { border-radius: 42px; padding: clamp(24px, 5vw, 56px); background: oklch(0.24 0.04 116); color: var(--surface); position: relative; overflow: hidden; }
        .timeline::before { content: ""; position: absolute; inset: 0; background: radial-gradient(circle at 80% 10%, oklch(0.75 0.11 78 / .25), transparent 28rem); }
        .timeline h2 { color: var(--surface); position: relative; }
        .timeline-list { position: relative; display: grid; gap: 0; margin-top: 36px; }
        .time-row { display: grid; grid-template-columns: 110px 1fr; gap: 26px; padding: 24px 0; border-top: 1px solid oklch(1 0 0 / .13); }
        .time { color: var(--gold); font-family: 'Cormorant Garamond', serif; font-size: 2rem; }
        .time-row h3 { font-size: 1.8rem; letter-spacing: -.02em; }
        .time-row p { color: oklch(0.87 0.025 92 / .76); line-height: 1.65; max-width: 650px; margin: 8px 0 0; }

        .benefits-grid { display: grid; grid-template-columns: repeat(5, minmax(180px, 1fr)); gap: 14px; overflow-x: auto; padding-bottom: 6px; }
        .benefit { min-height: 230px; padding: 24px; border-radius: 28px; background: var(--surface); border: 1px solid var(--line); display: flex; flex-direction: column; justify-content: space-between; }
        .benefit .icon { width: 52px; height: 52px; display: grid; place-items: center; border-radius: 50%; background: oklch(0.89 0.055 102); color: var(--moss); font-size: 1.4rem; }
        .benefit h3 { font-size: 1.75rem; margin-top: 28px; }
        .benefit p { color: var(--muted); line-height: 1.55; margin: 10px 0 0; font-size: .95rem; }

        .gallery { display: grid; grid-template-columns: 1.1fr .8fr; gap: 18px; min-height: 680px; }
        .gallery .landscape { border-radius: 36px; min-height: 100%; border: 1px solid var(--line); box-shadow: 0 18px 70px oklch(0.22 0.04 95 / .09); }
        .gallery-stack { display: grid; gap: 18px; }
        .gallery-caption { position: absolute; left: 28px; bottom: 26px; z-index: 5; color: var(--surface); max-width: 420px; }
        .gallery-caption b { display: block; font-family: 'Cormorant Garamond', serif; font-size: 2.3rem; font-weight: 500; line-height: .95; }
        .gallery-caption span { display: block; margin-top: 10px; color: oklch(0.95 0.01 86 / .82); }

        .testimonials { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
        .quote { padding: 30px; border-radius: 30px; background: oklch(0.98 0.02 86 / .72); border: 1px solid var(--line); }
        .quote p { font-family: 'Cormorant Garamond', serif; font-size: clamp(1.55rem, 3vw, 2.1rem); line-height: 1.1; margin: 0 0 28px; }
        .quote b { display: block; }
        .quote span { color: var(--muted); font-size: .92rem; }

        .booking { display: grid; grid-template-columns: .85fr 1fr; gap: 28px; align-items: stretch; }
        .booking-copy { border-radius: 38px; background: var(--moss); color: var(--surface); padding: clamp(32px, 5vw, 54px); display: flex; flex-direction: column; justify-content: space-between; min-height: 520px; }
        .booking-copy h2 { color: var(--surface); }
        .booking-copy p { color: oklch(0.94 0.02 94 / .78); line-height: 1.7; font-size: 1.08rem; }
        .booking-copy small { color: oklch(0.88 0.04 94 / .72); }
        form { border-radius: 38px; background: var(--surface); padding: clamp(24px, 4vw, 44px); border: 1px solid var(--line); box-shadow: var(--shadow); }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        label { display: grid; gap: 8px; color: var(--muted); font-size: .92rem; }
        input, select, textarea { width: 100%; border: 1px solid var(--line); border-radius: 16px; background: oklch(0.98 0.014 86); color: var(--ink); padding: 14px 15px; }
        textarea { min-height: 130px; resize: vertical; }
        .wide { grid-column: 1 / -1; }
        .submit { margin-top: 18px; width: 100%; border: 0; border-radius: 999px; padding: 16px 20px; background: var(--ink); color: var(--surface); cursor: pointer; }

        .final-cta { padding: 110px 0 80px; text-align: center; }
        .final-cta h2 { max-width: 800px; margin: 0 auto; }
        .final-cta p { max-width: 560px; color: var(--muted); margin: 22px auto 34px; line-height: 1.7; }
        footer { padding: 28px 0 44px; color: var(--muted); }
        .footer-inner { display: flex; justify-content: space-between; gap: 20px; border-top: 1px solid var(--line); padding-top: 24px; }

        @media (max-width: 920px) {
          .nav-links { display: none; }
          .hero-grid, .intro-wrap, .section-head, .booking { grid-template-columns: 1fr; }
          .hero-visual { min-height: 520px; }
          .retreat-card, .retreat-card:nth-child(even) { grid-template-columns: 1fr; }
          .retreat-card:nth-child(even) .landscape { order: 0; }
          .gallery { grid-template-columns: 1fr; min-height: auto; }
          .gallery .landscape { min-height: 360px; }
          .testimonials { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .container { width: min(100% - 28px, 1160px); }
          .hero { padding-top: 104px; }
          h1 { font-size: clamp(3.7rem, 18vw, 5rem); }
          .hero-visual { min-height: 420px; }
          .hero-card { border-radius: 34px; }
          .floating-card { left: 12px; bottom: 18px; }
          .hero-actions .btn { width: 100%; }
          .intro-panel, .timeline, form, .booking-copy { border-radius: 28px; }
          .time-row { grid-template-columns: 1fr; gap: 8px; }
          .form-grid { grid-template-columns: 1fr; }
          .footer-inner { flex-direction: column; }
        }
        @media (prefers-reduced-motion: no-preference) {
          .hero-copy, .hero-visual, section { animation: rise .8s ease both; }
          .hero-visual { animation-delay: .12s; }
          @keyframes rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        }
      `}</style>
      <main className="page">
        <div className="noise" aria-hidden="true" />
        <nav className="nav" aria-label="Principal">
          <a className="brand" href="/"><span className="brand-mark">Q</span><span>Retiros · El Quint Pi</span></a>
          <div className="nav-links">
            <a href="#filosofia">Filosofía</a>
            <a href="#retiros">Retiros</a>
            <a href="#dia">Un día</a>
            <a href="#reservar">Reserva</a>
          </div>
          <button className="nav-cta" type="button" onClick={() => sendRequest("Hola, quiero información sobre los retiros en El Quint Pi.")}>{SITE.whatsapp ? "WhatsApp" : "Contacto"}</button>
        </nav>

        <header className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Higueruela · naturaleza y presencia</span>
              <h1>Reconecta contigo mismo</h1>
              <p>Retiros espirituales y experiencias de bienestar en plena naturaleza.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#retiros">Ver retiros</a>
                <a className="btn btn-secondary" href="#reservar">Reservar plaza</a>
              </div>
              <div className="hero-note"><span>8–12</span> plazas por retiro · grupos reducidos, acompañamiento cercano y desconexión digital real.</div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-card"><LandscapeArt type="hero" label="Amanecer con una persona meditando en plena naturaleza" /></div>
              <div className="floating-card"><strong>Amanecer sin ruido</strong><p>Prácticas al aire libre, cocina consciente y descanso en un entorno rural cuidado.</p></div>
            </div>
          </div>
        </header>

        <section id="filosofia" className="intro">
          <div className="container intro-wrap">
            <div className="intro-panel">
              <span className="section-kicker">Filosofía del retiro</span>
              <h2>Parar no es abandonar. Es volver.</h2>
              <p>En Higueruela diseñamos experiencias íntimas donde el lujo no está en el exceso, sino en el silencio, el paisaje, el tiempo amplio y la atención al detalle. Cada retiro integra prácticas contemplativas, cuerpo, alimentación saludable y naturaleza para que puedas descansar de verdad.</p>
            </div>
            <div className="principles">
              <div className="principle"><span>1</span><b>Desconexión digital</b><p>Rituales sin pantallas, espacios de silencio y horarios pensados para bajar el ritmo.</p></div>
              <div className="principle"><span>2</span><b>Bienestar integral</b><p>Meditación, movimiento suave, descanso, alimentación y acompañamiento emocional.</p></div>
              <div className="principle"><span>3</span><b>Naturaleza cercana</b><p>El entorno no es decorado: guía cada paseo, práctica y conversación.</p></div>
              <div className="principle"><span>4</span><b>Grupos reducidos</b><p>Experiencias cuidadas para 8 a 12 personas, con atención personal y calma compartida.</p></div>
            </div>
          </div>
        </section>

        <section id="retiros" aria-labelledby="retreats-title">
          <div className="container">
            <div className="section-head">
              <div><span className="section-kicker">Retiros disponibles</span><h2 id="retreats-title">Elige la forma de volver a ti</h2></div>
              <p>Cada propuesta combina espiritualidad moderna, lujo rural y prácticas accesibles. No necesitas experiencia previa: solo disponibilidad para escucharte.</p>
            </div>
            <div className="retreat-grid">{retreats.map((retreat, index) => <RetreatCard key={retreat.name} retreat={retreat} index={index} />)}</div>
          </div>
        </section>

        <section id="dia">
          <div className="container timeline">
            <span className="section-kicker">Cronograma visual</span>
            <h2>Un día típico del retiro</h2>
            <div className="timeline-list">{dayPlan.map(([time, title, text]) => <div className="time-row" key={time}><div className="time">{time}</div><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="section-head"><div><span className="section-kicker">Beneficios</span><h2>Lo que el cuerpo recuerda</h2></div><p>El objetivo no es escapar de tu vida, sino regresar a ella con más claridad, energía y recursos internos.</p></div>
            <div className="benefits-grid">{benefits.map(([icon, title, text]) => <article className="benefit" key={title}><div className="icon">{icon}</div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
          </div>
        </section>

        <section aria-labelledby="gallery-title">
          <div className="container">
            <div className="section-head"><div><span className="section-kicker">Galería sensorial</span><h2 id="gallery-title">Luz, tierra, respiración</h2></div><p>Imágenes inmersivas que evocan amanecer, senderos, patios tranquilos y noches de descanso profundo.</p></div>
            <div className="gallery">
              <div style={{position: 'relative'}}><LandscapeArt type="hero" label="Amanecer amplio sobre colinas de Higueruela" /><div className="gallery-caption"><b>Amanecer dorado</b><span>Meditación al primer sol, antes de que el día pida nada.</span></div></div>
              <div className="gallery-stack">
                <LandscapeArt type="forest" label="Paseo entre árboles y vegetación" />
                <LandscapeArt type="premium" label="Paisaje rural cálido al atardecer" />
              </div>
            </div>
          </div>
        </section>


        <section id="reservar">
          <div className="container booking">
            <div className="booking-copy">
              <div><span className="section-kicker">Reserva tu plaza</span><h2>Tu momento de parar puede tener fecha.</h2><p>Cuéntanos qué retiro te llama, cuántas plazas necesitas y cualquier detalle importante para cuidarte mejor desde el primer contacto.</p></div>
              <small>Respuesta en menos de 24 horas · También podemos atenderte por WhatsApp.</small>
            </div>
            <form aria-label="Formulario de reserva" onSubmit={onRetreatSubmit}>
              <div className="form-grid">
                <label>Retiro<select name="retiro"><option>Mindfulness y Silencio</option><option>Energía y Equilibrio</option><option>Retiro Premium Fin de Semana</option></select></label>
                <label>Fechas<select name="fechas"><option>Próxima salida disponible</option><option>Consultar fechas privadas</option><option>Fin de semana premium</option></select></label>
                <label>Plazas<input name="plazas" type="number" min="1" max="12" defaultValue="1" /></label>
                <label>Nombre<input name="nombre" type="text" required autoComplete="name" /></label>
                <label className="wide">Necesidades especiales<textarea name="notas" placeholder="Alimentación, movilidad, descanso, salud emocional o cualquier detalle que debamos conocer." /></label>
              </div>
              <button className="submit" type="submit">Solicitar reserva</button>
              <p style={{fontSize: ".85rem", opacity: .75, marginTop: 10}}>Se abrirá {SITE.whatsapp ? "WhatsApp" : "tu correo"} con la solicitud ya escrita. No guardamos datos en la web.</p>
            </form>
          </div>
        </section>

        <section className="final-cta">
          <div className="container">
            <h2>Tu momento de parar comienza aquí.</h2>
            <p>Un retiro íntimo en Higueruela para respirar, descansar y recordar lo que se siente estar presente.</p>
            <a className="btn btn-primary" href="#reservar">Reservar plaza</a>
          </div>
        </section>

        <footer>
          <div className="container footer-inner"><span>Retiros en El Quint Pi · Higueruela</span><span>Grupos reducidos · experiencias conscientes</span></div>
        </footer>
      </main>
    </>
  );
}

export default App;