import React from "react";
import { sendRequest, SITE } from "../../shared/contact.js";
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#8F4A2F",
  "warmth": "#F4EDE2",
  "cardRadius": 28,
  "density": 1
}/*EDITMODE-END*/;

const packages = [
  { id: "essence", name: "Escapada", nights: 2, price: 420, note: "Estancia en La Casuta para desconectar", tag: "Fin de semana" },
  { id: "retiro", name: "Tres noches de calma", nights: 3, price: 690, note: "Estancia + una experiencia de calma", tag: "Con experiencia" },
  { id: "signature", name: "Estancia larga", nights: 5, price: 1180, note: "Cinco noches con experiencias a tu medida", tag: "Sin prisas" }
];

const extras = [
  { id: "truffle", name: "Trufiturismo", price: 110, detail: "Salida trufera con perros (dic–mar)", href: "/trufiturismo/" },
  { id: "excursions", name: "Excursiones", price: 85, detail: "Rutas naturales y pueblos cercanos", href: "/excursiones/" },
  { id: "retreats", name: "Retiros espirituales", price: 140, detail: "Sesión guiada de calma y presencia", href: "/retiros/" },
  { id: "tasting", name: "Comida con trufa", price: 92, detail: "Menú de temporada con producto local" },
  { id: "late", name: "Salida tardía", price: 45, detail: "Salida hasta las 16:00" }
];

const MONTHS = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const fmt = (d) => `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const sameDay = (a, b) => a && b && a.toDateString() === b.toDateString();

function readParams() {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  return { extra: q.get("extra"), nota: q.get("nota") };
}

function App() {
  const today = React.useMemo(() => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; }, []);
  const [month, setMonth] = React.useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [arrival, setArrival] = React.useState(null);
  const [packId, setPackId] = React.useState("retiro");
  const [people, setPeople] = React.useState(2);
  const [chosen, setChosen] = React.useState([]);
  const [note, setNote] = React.useState("");
  const [name, setName] = React.useState("");

  React.useEffect(() => {
    const p = readParams();
    if (p.extra && extras.some((e) => e.id === p.extra)) setChosen([p.extra]);
    if (p.nota) setNote(p.nota.slice(0, 200));
  }, []);

  const pack = packages.find((p) => p.id === packId);
  const departure = arrival ? addDays(arrival, pack.nights) : null;
  const selectedExtras = extras.filter((e) => chosen.includes(e.id));
  const total = pack.price + selectedExtras.reduce((s, e) => s + e.price, 0);

  const first = (month.getDay() + 6) % 7; // lunes = 0
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  const canPrev = month > new Date(today.getFullYear(), today.getMonth(), 1);

  const stateOf = (d) => {
    if (d < today) return "sold";
    if (sameDay(d, arrival) || sameDay(d, departure)) return "selected";
    if (arrival && d > arrival && d < departure) return "range";
    return "ok";
  };
  const toggle = (id) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  const summary = () => [
    `Hola, soy ${name || "(sin nombre)"} y quiero apuntarme a la lista de espera de El Quint Pi. Esta sería mi estancia ideal:`,
    `• Pack: ${pack.name} (${pack.nights} noches)`,
    `• Fechas: ${arrival ? `${fmt(arrival)} → ${fmt(departure)} ${departure.getFullYear()}` : "por concretar"}`,
    `• Personas: ${people}`,
    selectedExtras.length ? `• Extras: ${selectedExtras.map((e) => e.name).join(", ")}` : null,
    `• Total previsto: ${total} €`,
    note ? `• Notas: ${note}` : null
  ].filter(Boolean).join("\n");

  return (
    <div className="app-shell">
      <style>{styles}</style>
      <header className="topbar" aria-label="Navegación principal">
        <a className="brand" href="/" aria-label="El Quint Pi, inicio">
          <span className="brand-mark" aria-hidden="true">QP</span>
          <span>El Quint Pi</span>
        </a>
        <nav className="nav-links" aria-label="Secciones">
          <a href="#calendario">Fechas</a>
          <a href="#packs">Packs</a>
          <a href="#resumen">Lista de espera</a>
        </nav>
        <button className="whatsapp-mini" type="button" onClick={() => sendRequest("Hola, tengo una consulta sobre El Quint Pi.")}>{SITE.whatsapp ? "WhatsApp" : "Contacto"}</button>
      </header>
      <main id="inicio">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Lista de espera · El Quint Pi, Higueruela</p>
            <h1 id="hero-title">Diseña tu estancia en el pinar.</h1>
            <p className="hero-text">El Quint Pi todavía no está abierto: es un proyecto que pondremos en marcha a medio plazo. Prepara aquí tu estancia ideal y envíanosla: te apuntamos a la lista de espera y te avisamos en cuanto abramos, sin compromiso.</p>
            <div className="hero-actions">
              <a className="button primary" href="#checkout">Preparar mi estancia</a>
              <button className="button ghost" type="button" onClick={() => sendRequest("Hola, me gustaría que me avisarais cuando abra El Quint Pi.")}>Solo avísame cuando abra</button>
            </div>
            <div className="trust-row" aria-label="Cómo funciona">
              <span>Sin pago ni compromiso</span>
              <span>Trato directo con la familia</span>
              <span>Admitiremos mascotas</span>
            </div>
          </div>
          <aside className="availability-card" aria-label="Cómo funciona la reserva">
            <img src="/assets/img/casuta-exterior-800.webp" alt="La Casuta, el alojamiento de El Quint Pi" width="800" height="600" style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 20, marginBottom: 16, display: "block" }} />
            <h2>Cómo funciona</h2>
            <p>1. Prepara aquí tu estancia ideal. 2. Nos llega por WhatsApp. 3. Te apuntamos y te avisamos con fechas y precio final cuando abramos.</p>
            <div className="mini-metrics">
              <div><strong>{packages[0].price} €</strong><span>previsto / estancia</span></div>
              <div><strong>2 km</strong><span>de Higueruela</span></div>
              <div><strong>100+</strong><span>años de historia</span></div>
            </div>
          </aside>
        </section>
        <section className="booking-grid" id="checkout" aria-label="Lista de espera">
          <div className="flow-panel">
            <ol className="stepper" aria-label="Progreso de reserva">
              <li className={arrival ? "done" : "active"}>Fechas</li>
              <li className={arrival ? "active" : ""}>Pack</li>
              <li>Extras</li>
              <li>Enviar</li>
            </ol>
            <section className="calendar-section" id="calendario" aria-labelledby="calendar-title">
              <div className="section-heading">
                <div>
                  <p className="kicker">Paso 1</p>
                  <h2 id="calendar-title">Elige el día de llegada</h2>
                </div>
                <div className="month-switch" role="group" aria-label="Cambiar mes">
                  <button type="button" aria-label="Mes anterior" disabled={!canPrev} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}>‹</button>
                  <span>{MONTHS[month.getMonth()]} {month.getFullYear()}</span>
                  <button type="button" aria-label="Mes siguiente" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}>›</button>
                </div>
              </div>
              <div className="date-fields">
                <label>Entrada<input value={arrival ? fmt(arrival) : "—"} readOnly /></label>
                <label>Salida<input value={departure ? fmt(departure) : "—"} readOnly /></label>
                <label>Personas<select value={people} onChange={(e) => setPeople(Number(e.target.value))}>{[1,2,3,4,5,6].map((n) => <option key={n} value={n}>{n} {n === 1 ? "huésped" : "huéspedes"}</option>)}</select></label>
              </div>
              <div className="calendar" role="grid" aria-label={`Calendario ${MONTHS[month.getMonth()]} ${month.getFullYear()}`}>
                {["L", "M", "X", "J", "V", "S", "D"].map((day) => <span className="weekday" key={day}>{day}</span>)}
                {cells.map((d, i) => d === null ? <span key={`e${i}`} aria-hidden="true" /> : (
                  <button type="button" key={d.toISOString()} className={`day ${stateOf(d)}`} disabled={d < today} aria-pressed={sameDay(d, arrival)} aria-label={`${d.getDate()} de ${MONTHS[d.getMonth()]}`} onClick={() => setArrival(d)}>
                    <strong>{d.getDate()}</strong>
                    <small>{sameDay(d, arrival) ? "Llegada" : sameDay(d, departure) ? "Salida" : " "}</small>
                  </button>
                ))}
              </div>
            </section>
            <section id="packs" aria-labelledby="packs-title">
              <div className="section-heading compact">
                <div>
                  <p className="kicker">Paso 2</p>
                  <h2 id="packs-title">Elige el pack</h2>
                </div>
                <span className="soft-badge">Precios previstos · aún no disponible</span>
              </div>
              <div className="pack-list" role="radiogroup" aria-label="Packs">
                {packages.map((p) => (
                  <button type="button" role="radio" aria-checked={p.id === packId} className={`pack-card ${p.id === packId ? "selected" : ""}`} key={p.id} onClick={() => setPackId(p.id)}>
                    <span className="pack-tag">{p.tag}</span>
                    <strong>{p.name}</strong>
                    <small>{p.nights} noches</small>
                    <p>{p.note}</p>
                    <b>{p.price} €</b>
                  </button>
                ))}
              </div>
            </section>
            <section aria-labelledby="extras-title">
              <div className="section-heading compact">
                <div>
                  <p className="kicker">Paso 3</p>
                  <h2 id="extras-title">Añade experiencias</h2>
                </div>
              </div>
              <div className="extras-grid">
                {extras.map((extra) => (
                  <label className="extra-card" key={extra.id}>
                    <input type="checkbox" checked={chosen.includes(extra.id)} onChange={() => toggle(extra.id)} />
                    <span><strong>{extra.name}</strong><small>{extra.detail}{extra.href && <> · <a href={extra.href} onClick={(e) => e.stopPropagation()} style={{ color: "var(--accent)" }}>Ver</a></>}</small></span>
                    <b>{extra.price} €</b>
                  </label>
                ))}
              </div>
            </section>
          </div>
          <aside className="checkout-card" id="resumen" aria-labelledby="summary-title">
            <div className="checkout-head">
              <p className="kicker">Tu estancia ideal</p>
              <h2 id="summary-title">{pack.name}</h2>
              <span className="confirm-badge">Te avisamos cuando abramos</span>
            </div>
            <div className="summary-lines">
              <div><span>{arrival ? `${fmt(arrival)} – ${fmt(departure)}` : "Fechas por elegir"} · {pack.nights} noches</span><strong>{pack.price} €</strong></div>
              <div><span>{people} {people === 1 ? "persona" : "personas"}</span><strong>Incluido</strong></div>
              {selectedExtras.map((extra) => <div key={extra.id}><span>{extra.name}</span><strong>{extra.price} €</strong></div>)}
            </div>
            <div className="total-line"><span>Total previsto <small style={{ fontWeight: 500 }}>(orientativo)</small></span><strong>{total} €</strong></div>
            <div className="date-fields" style={{ gridTemplateColumns: "1fr", marginTop: 14 }}>
              <label>Tu nombre<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
              <label>Notas<input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Mascotas, alergias, hora de llegada…" /></label>
            </div>
            <p className="payment-note">No es una reserva ni se cobra nada: es una muestra de interés para avisarte cuando abramos.</p>
            <div className="checkout-actions">
              <button className="button whatsapp full" type="button" onClick={() => sendRequest(summary())}>{SITE.whatsapp ? "Apuntarme por WhatsApp" : "Apuntarme"}</button>
            </div>
            <div className="trust-badges">
              <span>Sin cargo</span><span>Sin compromiso</span>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}


const styles = `
  :root {
    --accent: var(--ocd-tweak-accent-color, ${TWEAK_DEFAULTS.accentColor});
    --warmth: var(--ocd-tweak-warmth, ${TWEAK_DEFAULTS.warmth});
    --radius: calc(var(--ocd-tweak-card-radius, ${TWEAK_DEFAULTS.cardRadius}) * 1px);
    --density: var(--ocd-tweak-density, ${TWEAK_DEFAULTS.density});
    --ink: #211A16;
    --muted: #776B61;
    --line: rgba(58, 43, 34, .14);
    --surface: #FFF9F0;
    --surface-2: #F8EFE4;
    --olive: #5D6A48;
    --gold: #C89A54;
    --shadow: 0 24px 70px rgba(68, 45, 28, .16);
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; font-family: Manrope, Avenir Next, sans-serif; color: var(--ink); background: var(--warmth); }
  body::before { content: ""; position: fixed; inset: 0; pointer-events: none; opacity: .07; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E"); }
  a { color: inherit; text-decoration: none; }
  button, input, select { font: inherit; }
  button, a, input, select { outline-offset: 4px; }
  button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--accent); box-shadow: 0 0 0 6px rgba(143,74,47,.16); }
  .app-shell { min-height: 100vh; background: radial-gradient(circle at 85% 12%, rgba(200,154,84,.24), transparent 26rem), linear-gradient(140deg, #fbf3e8 0%, var(--warmth) 48%, #eadacb 100%); }
  .topbar { width: min(1180px, calc(100% - 32px)); margin: 0 auto; padding: 22px 0; display: flex; align-items: center; justify-content: space-between; gap: 18px; }
  .brand { display: inline-flex; align-items: center; gap: 12px; font-weight: 800; letter-spacing: -.02em; }
  .brand-mark { width: 42px; height: 42px; border: 1px solid var(--line); border-radius: 50%; display: grid; place-items: center; font-family: 'Instrument Serif', Georgia, serif; font-size: 18px; background: rgba(255,249,240,.7); }
  .nav-links { display: flex; gap: 8px; padding: 6px; border: 1px solid var(--line); border-radius: 999px; background: rgba(255,249,240,.48); backdrop-filter: blur(18px); }
  .nav-links a { padding: 10px 16px; border-radius: 999px; color: var(--muted); font-weight: 700; font-size: 14px; }
  .nav-links a:hover { background: rgba(255,255,255,.72); color: var(--ink); }
  .whatsapp-mini { min-height: 44px; border: 0; border-radius: 999px; padding: 0 18px; background: #1F7A55; color: white; font-weight: 800; cursor: pointer; }
  .hero { width: min(1180px, calc(100% - 32px)); margin: 46px auto 34px; display: grid; grid-template-columns: minmax(0, 1fr) 390px; gap: 34px; align-items: end; }
  .eyebrow, .kicker { margin: 0 0 12px; text-transform: uppercase; letter-spacing: .13em; font-size: 12px; font-weight: 800; color: var(--accent); }
  h1, h2 { margin: 0; letter-spacing: -.045em; }
  h1 { max-width: 780px; font-family: 'Instrument Serif', Georgia, serif; font-weight: 400; font-size: clamp(3.4rem, 8vw, 7.8rem); line-height: .86; }
  h2 { font-size: clamp(1.45rem, 2.5vw, 2.2rem); line-height: 1.04; }
  .hero-text { max-width: 650px; margin: 24px 0 0; color: var(--muted); font-size: clamp(1rem, 1.4vw, 1.18rem); line-height: 1.75; }
  .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
  .button { min-height: 48px; border-radius: 999px; border: 1px solid transparent; padding: 0 22px; display: inline-flex; align-items: center; justify-content: center; font-weight: 850; cursor: pointer; transition: transform .18s ease, background .18s ease; }
  .button:hover { transform: translateY(-1px); }
  .primary { background: var(--ink); color: #FFF8EC; }
  .ghost { background: rgba(255,249,240,.64); border-color: var(--line); color: var(--ink); }
  .whatsapp { background: #1F7A55; color: #fff; }
  .full { width: 100%; }
  .trust-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }
  .trust-row span, .soft-badge, .confirm-badge, .trust-badges span { border: 1px solid var(--line); background: rgba(255,249,240,.58); border-radius: 999px; padding: 9px 12px; color: var(--muted); font-size: 12px; font-weight: 800; }
  .availability-card, .flow-panel, .checkout-card { border: 1px solid var(--line); background: rgba(255,249,240,.74); backdrop-filter: blur(24px); border-radius: var(--radius); box-shadow: var(--shadow); }
  .availability-card { padding: 26px; position: relative; overflow: hidden; }
  .availability-card::after { content: ""; position: absolute; width: 170px; height: 170px; right: -60px; top: -50px; border-radius: 50%; background: rgba(143,74,47,.12); }
  .live-pill { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 900; color: var(--olive); background: rgba(93,106,72,.1); border-radius: 999px; padding: 8px 10px; }
  .live-pill span { width: 8px; height: 8px; border-radius: 50%; background: #2AA66A; box-shadow: 0 0 0 5px rgba(42,166,106,.16); }
  .availability-card h2 { margin-top: 26px; }
  .availability-card p { color: var(--muted); line-height: 1.6; }
  .mini-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 20px; }
  .mini-metrics div { border-top: 1px solid var(--line); padding-top: 12px; }
  .mini-metrics strong { display: block; font-size: 22px; }
  .mini-metrics span { color: var(--muted); font-size: 11px; font-weight: 800; }
  .booking-grid { width: min(1180px, calc(100% - 32px)); margin: 0 auto; padding: 24px 0 80px; display: grid; grid-template-columns: minmax(0, 1fr) 390px; gap: 22px; align-items: start; }
  .flow-panel { padding: calc(26px * var(--density)); }
  .stepper { list-style: none; margin: 0 0 28px; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .stepper li { min-height: 42px; display: grid; place-items: center; border-radius: 999px; background: rgba(255,255,255,.42); color: var(--muted); font-size: 13px; font-weight: 900; border: 1px solid var(--line); }
  .stepper .done, .stepper .active { background: var(--ink); color: #FFF8EC; }
  .section-heading { display: flex; justify-content: space-between; gap: 16px; align-items: center; margin-bottom: 18px; }
  .compact { margin-top: 32px; }
  .month-switch { display: inline-flex; align-items: center; gap: 8px; border: 1px solid var(--line); border-radius: 999px; padding: 6px; background: rgba(255,255,255,.45); font-weight: 900; }
  .month-switch button { width: 34px; height: 34px; border-radius: 50%; border: 0; background: var(--surface); cursor: pointer; }
  .date-fields { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 18px; }
  label { color: var(--muted); font-size: 12px; font-weight: 900; }
  input, select { width: 100%; min-height: 48px; margin-top: 7px; border-radius: 16px; border: 1px solid var(--line); background: rgba(255,255,255,.58); padding: 0 14px; color: var(--ink); font-weight: 800; }
  .calendar { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; }
  .weekday { text-align: center; color: var(--muted); font-size: 12px; font-weight: 900; padding-bottom: 4px; }
  .day { min-height: 78px; border: 1px solid var(--line); border-radius: 20px; background: rgba(255,255,255,.48); display: flex; flex-direction: column; justify-content: space-between; padding: 12px; text-align: left; cursor: pointer; }
  .day strong { font-size: 16px; }
  .day small { color: var(--muted); font-weight: 800; }
  .day.low { border-color: rgba(200,154,84,.55); background: rgba(200,154,84,.12); }
  .day.selected { background: var(--accent); color: #fff; border-color: var(--accent); }
  .day.selected small { color: rgba(255,255,255,.82); }
  .day.range { background: rgba(143,74,47,.12); border-color: rgba(143,74,47,.25); }
  .day:disabled, .day.sold { opacity: .45; cursor: not-allowed; text-decoration: line-through; }
  .pack-list { display: grid; gap: 12px; }
  .pack-card { min-height: 112px; border: 1px solid var(--line); border-radius: 24px; background: rgba(255,255,255,.46); padding: 18px; text-align: left; display: grid; grid-template-columns: 1fr auto; gap: 4px 14px; cursor: pointer; }
  .pack-card.selected { border-color: var(--accent); background: linear-gradient(135deg, rgba(143,74,47,.13), rgba(255,255,255,.5)); box-shadow: inset 0 0 0 1px rgba(143,74,47,.22); }
  .pack-card strong { font-size: 18px; }
  .pack-card small, .pack-card p { color: var(--muted); }
  .pack-card p { margin: 4px 0 0; grid-column: 1 / -1; }
  .pack-card b { grid-row: 1 / span 2; grid-column: 2; font-size: 22px; }
  .pack-tag { justify-self: start; display: inline-flex; grid-column: 1 / -1; margin-bottom: 2px; padding: 6px 9px; border-radius: 999px; background: rgba(93,106,72,.1); color: var(--olive); font-size: 11px; font-weight: 900; }
  .extras-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .extra-card { min-height: 86px; border: 1px solid var(--line); border-radius: 22px; background: rgba(255,255,255,.44); padding: 14px; display: grid; grid-template-columns: auto 1fr auto; gap: 12px; align-items: center; cursor: pointer; color: var(--ink); }
  .extra-card input { width: 20px; height: 20px; min-height: 20px; margin: 0; accent-color: var(--accent); }
  .extra-card strong, .extra-card small { display: block; }
  .extra-card small { margin-top: 3px; color: var(--muted); }
  .checkout-card { position: sticky; top: 18px; padding: 24px; }
  .checkout-head { border-bottom: 1px solid var(--line); padding-bottom: 18px; }
  .confirm-badge { display: inline-flex; margin-top: 14px; color: var(--olive); }
  .summary-lines { display: grid; gap: 14px; padding: 18px 0; border-bottom: 1px solid var(--line); }
  .summary-lines div, .total-line { display: flex; justify-content: space-between; gap: 16px; align-items: baseline; }
  .summary-lines span { color: var(--muted); }
  .total-line { padding: 18px 0 10px; }
  .total-line strong { font-size: 34px; letter-spacing: -.04em; }
  .payment-note { color: var(--muted); line-height: 1.55; font-size: 14px; background: rgba(200,154,84,.12); border: 1px solid rgba(200,154,84,.28); border-radius: 18px; padding: 14px; }
  .checkout-actions { display: grid; gap: 10px; margin-top: 14px; }
  .trust-badges { display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0 18px; }
  .reviews { display: grid; gap: 10px; }
  figure { margin: 0; border-top: 1px solid var(--line); padding-top: 14px; }
  blockquote { margin: 0; color: var(--ink); line-height: 1.55; font-size: 14px; }
  figcaption { margin-top: 10px; font-weight: 900; font-size: 13px; }
  figcaption span { display: block; color: var(--muted); font-weight: 700; margin-top: 2px; }
  @media (max-width: 980px) { .hero, .booking-grid { grid-template-columns: 1fr; } .checkout-card { position: static; } .availability-card { max-width: none; } }
  @media (max-width: 680px) {
    .topbar { align-items: stretch; flex-wrap: wrap; padding-top: 14px; }
    .nav-links { order: 3; width: 100%; justify-content: space-between; }
    .nav-links a { flex: 1; text-align: center; padding-inline: 8px; }
    .whatsapp-mini { flex: 1; }
    .hero { margin-top: 28px; }
    h1 { font-size: clamp(3.15rem, 17vw, 4.9rem); }
    .date-fields, .extras-grid, .stepper { grid-template-columns: 1fr; }
    .calendar { gap: 5px; }
    .day { min-height: 64px; border-radius: 15px; padding: 8px; }
    .day small { font-size: 10px; }
    .section-heading { align-items: flex-start; flex-direction: column; }
    .mini-metrics { grid-template-columns: 1fr; }
    .flow-panel, .checkout-card, .availability-card { border-radius: 22px; }
  }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; transition: none !important; } }
`;
    /* static brace balance { */

export default App;