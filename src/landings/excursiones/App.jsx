import React from "react";
import { sendRequest, goReserve, SITE } from "../../shared/contact.js";
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#B95827",
  "mapEnergy": 1,
  "cardRoundness": 26
}/*EDITMODE-END*/;

const filters = ["naturaleza", "senderismo", "gastronomía", "pueblos", "miradores", "cultura", "actividades familiares", "aventura", "relax"];

const excursions = [
  { title: "Senderos naturales de Higueruela", dist: "0–6 km", duration: "2 h", difficulty: "Fácil", cat: "naturaleza", tags:["senderismo","familias"], desc: "Caminos de cereal, sabina y monte bajo para descubrir el paisaje manchego sin prisas.", tone:"green", pin:[46,45] },
  { title: "Ruta de los molinos", dist: "8 km", duration: "3 h", difficulty: "Media", cat: "senderismo", tags:["miradores","cultura"], desc: "Un itinerario rural entre arquitectura tradicional, viento y vistas abiertas al altiplano.", tone:"ochre", pin:[38,38] },
  { title: "Caminatas entre almendros", dist: "3 km", duration: "90 min", difficulty: "Fácil", cat: "relax", tags:["naturaleza","familias"], desc: "Especialmente luminosa en floración: paseo fotográfico, picnic y degustación local opcional.", tone:"rose", pin:[51,52] },
  { title: "Miradores rurales", dist: "5–12 km", duration: "2,5 h", difficulty: "Fácil", cat: "miradores", tags:["naturaleza","fotografía"], desc: "Paradas escogidas para atardeceres, cielos limpios y panorámicas de la comarca.", tone:"sky", pin:[55,33] },
  { title: "Rutas BTT por pistas", dist: "10–24 km", duration: "4 h", difficulty: "Media", cat: "aventura", tags:["senderismo","naturaleza"], desc: "Circuitos guiados en bicicleta por caminos anchos, ramblas secas y tramos de monte.", tone:"terra", pin:[41,57] },
  { title: "Observación de estrellas", dist: "7 km", duration: "2 h", difficulty: "Fácil", cat: "relax", tags:["naturaleza","familias"], desc: "Noche de cielos oscuros con guía, manta, telescopio y chocolate caliente de temporada.", tone:"night", pin:[61,43] },
  { title: "Rutas al amanecer", dist: "4 km", duration: "2 h", difficulty: "Fácil", cat: "naturaleza", tags:["miradores","senderismo"], desc: "Salida temprana con café de termo, aves esteparias y primera luz sobre los campos.", tone:"sun", pin:[49,30] },
  { title: "Chinchilla de Montearagón", dist: "29 km", duration: "½ día", difficulty: "Fácil", cat: "pueblos", tags:["cultura","familias"], desc: "Casco histórico, cuevas, calles empedradas y una de las siluetas medievales más fotogénicas.", tone:"stone", pin:[72,66] },
  { title: "Almansa monumental", dist: "30 km", duration: "½ día", difficulty: "Fácil", cat: "cultura", tags:["pueblos","gastronomía"], desc: "Castillo, bodegas, plazas históricas y una escapada perfecta para comer cocina manchega.", tone:"wine", pin:[24,72] },
  { title: "Bonete y sus llanuras", dist: "15 km", duration: "3 h", difficulty: "Fácil", cat: "pueblos", tags:["naturaleza","relax"], desc: "Paseo tranquilo por patrimonio rural, campos abiertos y pequeñas paradas gastronómicas.", tone:"wheat", pin:[29,45] },
  { title: "Montealegre del Castillo", dist: "22 km", duration: "½ día", difficulty: "Fácil", cat: "pueblos", tags:["cultura","miradores"], desc: "Historia, altura y vistas en un pueblo ideal para combinar patrimonio y almuerzo local.", tone:"clay", pin:[33,25] },
  { title: "Hoya Gonzalo", dist: "18 km", duration: "2 h", difficulty: "Fácil", cat: "pueblos", tags:["familias","gastronomía"], desc: "Una visita cercana para descubrir vida rural, panadería local y paisajes de transición.", tone:"mint", pin:[64,59] },
  { title: "Alpera entre viñedos", dist: "27 km", duration: "½ día", difficulty: "Fácil", cat: "gastronomía", tags:["pueblos","cultura"], desc: "Bodegas, arte rupestre en el entorno y catas pensadas para pequeños grupos.", tone:"grape", pin:[18,49] },
  { title: "Bodegas locales y catas", dist: "12–30 km", duration: "2,5 h", difficulty: "Fácil", cat: "gastronomía", tags:["relax","cultura"], desc: "Visita a viñedos, sala de barricas y degustación de vinos con productos manchegos.", tone:"wine", pin:[22,58] },
  { title: "Sabores manchegos", dist: "0–20 km", duration: "3 h", difficulty: "Fácil", cat: "gastronomía", tags:["familias","relax"], desc: "Restaurantes tradicionales, quesos, aceite, migas y experiencias gastronómicas rurales.", tone:"honey", pin:[53,68] },
  { title: "Castillos e iglesias históricas", dist: "18–30 km", duration: "½ día", difficulty: "Fácil", cat: "cultura", tags:["pueblos","familias"], desc: "Ruta cultural por fortalezas, templos, museos rurales y relatos de tradición manchega.", tone:"ink", pin:[69,39] },
  { title: "Ferias y tradiciones manchegas", dist: "Variable", duration: "1 día", difficulty: "Fácil", cat: "cultura", tags:["familias","gastronomía"], desc: "Agenda de mercados, fiestas locales y celebraciones para vivir el territorio como un vecino.", tone:"red", pin:[57,76] },
  { title: "Aventura 4x4 y fotografía", dist: "10–28 km", duration: "4 h", difficulty: "Media", cat: "aventura", tags:["naturaleza","miradores"], desc: "Pistas rurales, paradas de fotografía de naturaleza y rutas adaptadas a grupos familiares.", tone:"charcoal", pin:[79,48] }
];

const seasons = {
  primavera: ["Almendros en flor", "Paseos interpretativos", "Catas con productos frescos"],
  verano: ["Rutas al amanecer", "Noches de estrellas", "Escapadas a pueblos con cena"],
  otoño: ["Vendimia y bodegas", "Fotografía de paisaje", "Senderismo de temperatura suave"],
  invierno: ["Gastronomía de cuchara", "Castillos sin multitudes", "Miradores con cielos limpios"]
};

const blogs = [
  ["Qué ver cerca de Higueruela", "Itinerario de 48 horas con pueblos, miradores y mesa manchega."],
  ["Mejores rutas para caminar", "Senderos fáciles, BTT y opciones para viajar con niños."],
  ["Escapadas rurales auténticas", "Planes tranquilos para desconectar sin alejarte más de 30 km."],
  ["Turismo rural en Albacete", "Guía práctica de temporadas, reservas y experiencias locales."]
];

function App() {
  const [active, setActive] = React.useState("todas");
  const [season, setSeason] = React.useState("primavera");
  const [selected, setSelected] = React.useState(excursions[0]);
  const [toast, setToast] = React.useState("");

  const visible = excursions.filter((item) => active === "todas" || item.cat === active || item.tags.includes(active) || (active === "actividades familiares" && item.tags.includes("familias")));

  const reserve = (name) => {
    goReserve({ extra: "excursions", nota: name });
    return;
    window.clearTimeout(window.__higueruelaToast);
    window.__higueruelaToast = window.setTimeout(() => setToast(""), 2600);
  };

  return (
    <main className="page">
      <style>{css}</style>
      <header className="hero" id="inicio">
        <nav className="nav" aria-label="Navegación principal">
          <a className="brand" href="/" aria-label="El Quint Pi, inicio"><span>QP</span><strong>Excursiones · El Quint Pi</strong></a>
          <div className="navlinks">
            <a href="#excursiones">Excursiones</a><a href="#mapa">Mapa</a><a href="#temporadas">Temporadas</a><a href="#guias">Guías</a>
          </div>
          <button className="smallCta" onClick={() => document.getElementById('cta').scrollIntoView({behavior:'smooth'})}>Reservar</button>
        </nav>

        <section className="heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">Radio de 30 km · Naturaleza, pueblos y mesa manchega</p>
            <h1>Descubre Higueruela y sus alrededores</h1>
            <p className="subtitle">Experiencias auténticas entre naturaleza, gastronomía y cultura rural.</p>
            <div className="heroActions">
              <button className="primary" onClick={() => document.getElementById('excursiones').scrollIntoView({behavior:'smooth'})}>Ver actividades</button>
              <button className="secondary" onClick={() => document.getElementById('mapa').scrollIntoView({behavior:'smooth'})}>Explorar mapa</button>
            </div>
            <dl className="quickStats" aria-label="Resumen turístico">
              <div><dt>18</dt><dd>experiencias</dd></div>
              <div><dt>30 km</dt><dd>radio máximo</dd></div>
              <div><dt>4</dt><dd>temporadas</dd></div>
            </dl>
          </div>
          <MapPanel excursions={excursions.slice(0,12)} selected={selected} setSelected={setSelected} compact={false} />
        </section>
      </header>

      <section className="filtersWrap" aria-labelledby="filtros-title">
        <div className="sectionLabel"><span></span><p id="filtros-title">Filtros interactivos</p></div>
        <div className="filters" role="list" aria-label="Filtrar excursiones por categoría">
          <button className={active === "todas" ? "chip active" : "chip"} onClick={() => setActive("todas")}>todas</button>
          {filters.map((filter) => <button key={filter} className={active === filter ? "chip active" : "chip"} onClick={() => setActive(filter)}>{filter}</button>)}
        </div>
      </section>

      <section className="cardsSection" id="excursiones" aria-labelledby="cards-title">
        <div className="sectionHead">
          <div><p className="eyebrow dark">Reserva por plan</p><h2 id="cards-title">Excursiones disponibles cerca de Higueruela</h2></div>
          <p>{visible.length} planes encontrados. Cada propuesta puede ajustarse a parejas, familias o grupos pequeños.</p>
        </div>
        <div className="cards">
          {visible.map((item, index) => <ExcursionCard key={item.title} item={item} index={index} onInfo={() => setSelected(item)} onReserve={reserve} />)}
        </div>
      </section>

      <section className="mapSection" id="mapa" aria-labelledby="map-title">
        <div className="mapText">
          <p className="eyebrow dark">Mapa visual interactivo</p>
          <h2 id="map-title">Pins animados para planificar por proximidad</h2>
          <p>Selecciona un pin para ver el plan destacado. El círculo marca la zona de escapadas de 30 km alrededor de Higueruela.</p>
          <article className="selectedCard">
            <span>{selected.cat}</span><h3>{selected.title}</h3><p>{selected.desc}</p><button onClick={() => reserve(selected.title)}>Reservar esta experiencia</button>
          </article>
        </div>
        <MapPanel excursions={excursions} selected={selected} setSelected={setSelected} compact />
      </section>

      <section className="seasonSection" id="temporadas" aria-labelledby="season-title">
        <div className="sectionHead"><div><p className="eyebrow dark">Calendario</p><h2 id="season-title">Actividades por temporada</h2></div><p>La agenda cambia con el clima, la floración, la vendimia y los cielos nocturnos.</p></div>
        <div className="seasonTabs" role="tablist" aria-label="Temporadas">
          {Object.keys(seasons).map((s) => <button key={s} role="tab" aria-selected={season===s} className={season===s ? "season active" : "season"} onClick={() => setSeason(s)}>{s}</button>)}
        </div>
        <div className="seasonPanel">
          {seasons[season].map((item, i) => <div className="seasonItem" key={item}><b>0{i+1}</b><span>{item}</span></div>)}
        </div>
      </section>

      <section className="blog" id="guias" aria-labelledby="blog-title">
        <div className="sectionHead"><div><p className="eyebrow dark">Blog / Guías SEO</p><h2 id="blog-title">Inspira la escapada antes de reservar</h2></div></div>
        <div className="blogGrid">
          {blogs.map(([title, desc]) => <article key={title}><p>Guía local</p><h3>{title}</h3><span>{desc}</span><button onClick={() => sendRequest(`Hola, me gustaría más información sobre: ${title}`)}>Pedir información</button></article>)}
        </div>
      </section>

      <section className="finalCta" id="cta">
        <div><p className="eyebrow">Diseña tu ruta</p><h2>Convierte tu estancia en una experiencia inolvidable.</h2><p>Cuéntanos fechas, ritmo de viaje y gustos: te proponemos una escapada a medida alrededor de Higueruela.</p></div>
        <button className="primary light" onClick={() => reserve("Planificar escapada")}>Planificar escapada</button>
      </section>

      <footer><p>Excursiones y actividades cerca de Higueruela</p><a href="#inicio">Volver arriba</a></footer>
      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}

function MapPanel({ excursions, selected, setSelected, compact }) {
  return <aside className={compact ? "mapPanel compact" : "mapPanel"} aria-label="Mapa de experiencias en la zona">
    <div className="mapCanvas">
      <div className="radius">30 km</div>
      <span className="place hig">Higueruela</span><span className="place chin">Chinchilla</span><span className="place alm">Almansa</span><span className="place alp">Alpera</span>
      {excursions.map((item, i) => <button key={`${item.title}-${i}`} className={selected.title === item.title ? "pin active" : "pin"} style={{left:`${item.pin[0]}%`, top:`${item.pin[1]}%`, animationDelay:`${i * 90}ms`}} onClick={() => setSelected(item)} aria-label={`Ver ${item.title}`}><span></span></button>)}
      <svg className="roads" viewBox="0 0 600 420" aria-hidden="true"><path d="M95 230 C180 150 245 285 330 205 S470 120 530 220"/><path d="M180 80 C230 170 220 260 305 340 C390 260 420 250 525 300"/><path d="M70 315 C180 280 250 335 380 300 S500 365 565 280"/></svg>
    </div>
    <div className="mapLegend"><b>{selected.title}</b><span>{selected.dist} · {selected.duration}</span></div>
  </aside>;
}

function ExcursionCard({ item, index, onInfo, onReserve }) {
  return <article className={`card ${item.tone}`} style={{animationDelay:`${Math.min(index, 8)*45}ms`}}>
    <div className="photo" role="img" aria-label={`Imagen ilustrada de ${item.title}`}><span>{item.cat}</span></div>
    <div className="cardBody">
      <div className="meta"><span>{item.dist}</span><span>{item.duration}</span><span>{item.difficulty}</span></div>
      <h3>{item.title}</h3><p>{item.desc}</p>
      <div className="actions"><button className="ghost" onClick={onInfo}>Más información</button><button onClick={() => onReserve(item.title)}>Reservar</button></div>
    </div>
  </article>;
}

const css = `
:root{--accent:var(--ocd-tweak-accent-color,#B95827);--round:calc(var(--ocd-tweak-card-roundness,26)*1px);--energy:var(--ocd-tweak-map-energy,1);--cream:#F7EFE2;--paper:#FFF9EE;--ink:#2B231C;--muted:#716455;--line:#DECDB6;--olive:#59633D;--wine:#73332F;--sky:#6C8CA1;--shadow:0 24px 70px rgba(80,52,26,.16)}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--cream);color:var(--ink);font-family:"Trebuchet MS",Verdana,sans-serif}button,a{font:inherit}button{cursor:pointer}a{color:inherit;text-decoration:none}.page{overflow:hidden;background:radial-gradient(circle at 18% 2%,#fff7dc 0 14%,transparent 34%),radial-gradient(circle at 90% 20%,#e5b36d55 0 16%,transparent 35%),linear-gradient(180deg,#f9ecd8,#f3e7d6 48%,#efe1cd)}.page:before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.1;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")}.hero{padding:24px clamp(18px,4vw,56px) 64px}.nav{max-width:1220px;margin:0 auto 44px;display:flex;align-items:center;justify-content:space-between;gap:18px}.brand{display:flex;align-items:center;gap:12px;font-weight:800}.brand span{display:grid;place-items:center;width:42px;height:42px;border:2px solid var(--ink);border-radius:14px;background:#F2C16B;box-shadow:5px 5px 0 #2b231c}.navlinks{display:flex;gap:6px;padding:6px;border:1px solid #e5d2b8;border-radius:999px;background:#fff8ebaa}.navlinks a,.smallCta{padding:10px 14px;border-radius:999px}.navlinks a:hover{background:#efe0c9}.smallCta{border:0;background:var(--ink);color:#fff}.heroGrid{max-width:1220px;margin:auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(420px,.9fr);gap:40px;align-items:center}.eyebrow{margin:0 0 14px;text-transform:uppercase;letter-spacing:.08em;font-size:.78rem;font-weight:900;color:var(--accent)}.eyebrow.dark{color:var(--wine)}h1,h2,h3{font-family:Georgia,"Times New Roman",serif;margin:0;line-height:1.02}h1{font-size:clamp(3.4rem,8vw,7.8rem);max-width:850px;letter-spacing:-.055em}h2{font-size:clamp(2.2rem,5vw,4.4rem);letter-spacing:-.045em}.subtitle{font-size:clamp(1.1rem,2vw,1.45rem);line-height:1.55;max-width:630px;color:#5f503f}.heroActions,.actions{display:flex;gap:12px;flex-wrap:wrap}.primary,.secondary,.actions button,.selectedCard button,.blog button{border:0;border-radius:999px;padding:15px 20px;font-weight:900;transition:.18s ease;min-height:48px}.primary{background:var(--accent);color:#fff;box-shadow:0 12px 24px #8d3f1f33}.primary.light{background:#fff;color:var(--wine)}.secondary,.ghost{background:#fff7ea;color:var(--ink);border:1px solid #d8c4a7!important}.primary:hover,.secondary:hover,.actions button:hover,.blog button:hover,.smallCta:hover{transform:translateY(-2px);box-shadow:0 14px 30px #5d391b22}.primary:active,.secondary:active,button:active{transform:translateY(1px)}button:focus-visible,a:focus-visible{outline:3px solid #1f6f8b;outline-offset:3px}.quickStats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:32px 0 0;max-width:560px}.quickStats div{padding:18px;border:1px solid #decab0;background:#fff7e9;border-radius:22px}.quickStats dt{font:bold 1.8rem Georgia,serif}.quickStats dd{margin:4px 0 0;color:var(--muted)}.mapPanel{position:relative;padding:18px;border:1px solid #d7c2a6;border-radius:34px;background:linear-gradient(145deg,#fff8e9,#ead8bd);box-shadow:var(--shadow)}.mapCanvas{position:relative;min-height:500px;border-radius:26px;overflow:hidden;background:radial-gradient(circle at 49% 49%,transparent 0 25%,#c9853222 25.4% 26%,transparent 26.5%),linear-gradient(34deg,#b9c993 0 18%,#efe0b7 18% 35%,#d7b078 35% 53%,#98b889 53% 70%,#ead3a0 70%);isolation:isolate}.mapCanvas:before{content:"";position:absolute;inset:7%;border:2px dashed #714a2b66;border-radius:50%;transform:rotate(-10deg)}.mapCanvas:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(28deg,transparent 0 24px,#ffffff1f 25px 27px);mix-blend-mode:overlay}.roads{position:absolute;inset:0;width:100%;height:100%;z-index:1}.roads path{fill:none;stroke:#7f6044;stroke-width:7;stroke-linecap:round;stroke-dasharray:12 15;opacity:.46}.place{position:absolute;z-index:2;padding:7px 10px;border-radius:999px;background:#fff8eccc;border:1px solid #7b5a3e55;font-weight:900;font-size:.78rem}.hig{left:43%;top:47%;background:#2b231c;color:#fff}.chin{left:66%;top:70%}.alm{left:18%;top:76%}.alp{left:12%;top:46%}.radius{position:absolute;right:18px;top:18px;z-index:3;background:#fff8ed;border:1px solid #d6bc99;border-radius:999px;padding:8px 12px;font-weight:900}.pin{position:absolute;z-index:4;width:28px;height:28px;margin:-14px;border:0;background:transparent;animation:pulse calc(1800ms / var(--energy)) infinite}.pin span{display:block;width:18px;height:18px;border-radius:50% 50% 50% 0;background:var(--accent);transform:rotate(-45deg);border:3px solid #fff;box-shadow:0 9px 18px #4a2b1c55}.pin.active span{background:#192b31;transform:rotate(-45deg) scale(1.35)}.mapLegend{display:flex;justify-content:space-between;gap:12px;padding:14px 4px 0;color:var(--muted)}.mapLegend b{color:var(--ink)}.filtersWrap,.cardsSection,.mapSection,.seasonSection,.blog,.finalCta,footer{max-width:1220px;margin:auto;padding:34px clamp(18px,4vw,56px)}.sectionLabel{display:flex;align-items:center;gap:12px;margin-bottom:14px}.sectionLabel span{width:42px;height:2px;background:var(--accent)}.sectionLabel p{margin:0;font-weight:900;text-transform:uppercase;font-size:.78rem;letter-spacing:.08em}.filters{display:flex;gap:10px;flex-wrap:wrap}.chip{border:1px solid #d7c2a5;background:#fff6e7;border-radius:999px;padding:11px 15px;color:#594c3e}.chip.active{background:var(--ink);color:#fff;border-color:var(--ink)}.sectionHead{display:flex;justify-content:space-between;gap:24px;align-items:end;margin-bottom:28px}.sectionHead>p{max-width:420px;color:var(--muted);line-height:1.55}.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.card{border:1px solid #dcc6a9;border-radius:var(--round);overflow:hidden;background:var(--paper);box-shadow:0 14px 34px #6d49231a;animation:rise .45s both}.photo{min-height:185px;position:relative;display:flex;align-items:end;padding:16px;background:linear-gradient(135deg,#8ba96c,#edc477)}.photo:before{content:"";position:absolute;inset:14px;border:1px solid #ffffff70;border-radius:20px;background:radial-gradient(circle at 78% 22%,#fff9 0 8%,transparent 9%),linear-gradient(160deg,transparent 0 50%,#47352244 51%)}.photo span{position:relative;z-index:1;padding:8px 11px;border-radius:999px;background:#fff9ec;font-weight:900;font-size:.78rem}.rose .photo{background:linear-gradient(135deg,#d58e8b,#f2d39b)}.sky .photo{background:linear-gradient(135deg,#6c8ca1,#e2c28d)}.terra .photo,.clay .photo{background:linear-gradient(135deg,#8b5b34,#d99f5c)}.night .photo,.ink .photo,.charcoal .photo{background:linear-gradient(135deg,#172a31,#7f6f59)}.sun .photo,.honey .photo,.wheat .photo{background:linear-gradient(135deg,#d18c32,#f0d999)}.wine .photo,.grape .photo,.red .photo{background:linear-gradient(135deg,#73332f,#d4a15d)}.stone .photo{background:linear-gradient(135deg,#8b8776,#ddc39d)}.mint .photo{background:linear-gradient(135deg,#6d8a68,#e2c98b)}.cardBody{padding:18px}.meta{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}.meta span{font-size:.74rem;font-weight:900;padding:6px 8px;border-radius:999px;background:#f0e2cc;color:#5a4b3b}.card h3{font-size:1.45rem;letter-spacing:-.02em}.card p{color:var(--muted);line-height:1.55}.actions{justify-content:space-between}.actions button:last-child{background:var(--ink);color:#fff}.mapSection{display:grid;grid-template-columns:.78fr 1.22fr;gap:28px;align-items:center}.mapPanel.compact .mapCanvas{min-height:560px}.selectedCard{margin-top:24px;padding:22px;border-radius:28px;background:#fff7e9;border:1px solid #dec6a7}.selectedCard span{font-weight:900;color:var(--accent);text-transform:uppercase;font-size:.75rem}.selectedCard p{line-height:1.55;color:var(--muted)}.selectedCard button,.blog button{background:var(--accent);color:#fff}.seasonTabs{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.season{padding:16px;border:1px solid #d8c1a4;background:#fff7e8;border-radius:18px;text-transform:capitalize;font-weight:900}.season.active{background:var(--olive);color:#fff}.seasonPanel{margin-top:14px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.seasonItem{min-height:130px;padding:22px;border-radius:26px;background:#2b231c;color:#fff;display:flex;flex-direction:column;justify-content:space-between}.seasonItem b{color:#f0c36f}.seasonItem span{font:700 1.3rem Georgia,serif}.blogGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.blog article{padding:22px;border-radius:26px;background:#fff8ec;border:1px solid #dec6a7;min-height:240px;display:flex;flex-direction:column;gap:12px}.blog article p{margin:0;color:var(--accent);font-weight:900;text-transform:uppercase;font-size:.72rem}.blog article h3{font-size:1.45rem}.blog article span{color:var(--muted);line-height:1.5;flex:1}.blog button{align-self:start;padding:11px 14px;border-radius:999px;border:0}.finalCta{margin-top:34px;margin-bottom:24px;border-radius:38px;background:linear-gradient(135deg,#73332f,#b95827 55%,#e2aa54);color:#fff;display:flex;align-items:center;justify-content:space-between;gap:24px;box-shadow:var(--shadow)}.finalCta h2{max-width:820px}.finalCta p{max-width:650px;line-height:1.55}.finalCta .eyebrow{color:#ffe1a0}footer{display:flex;justify-content:space-between;color:#7a6b5a}.toast{position:fixed;right:22px;bottom:22px;z-index:10;max-width:360px;padding:16px 18px;border-radius:18px;background:#1d2c2f;color:#fff;box-shadow:0 18px 44px #0004;animation:toast .22s ease both}
@keyframes pulse{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}@keyframes toast{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@media (max-width:980px){.heroGrid,.mapSection{grid-template-columns:1fr}.heroGrid{gap:28px}.navlinks{display:none}.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.blogGrid{grid-template-columns:repeat(2,1fr)}.sectionHead{display:block}.mapCanvas,.mapPanel.compact .mapCanvas{min-height:430px}}
@media (max-width:640px){.hero{padding-inline:16px}.brand strong{display:none}h1{font-size:3.25rem}.heroActions .primary,.heroActions .secondary,.smallCta{width:100%}.quickStats,.cards,.seasonPanel,.blogGrid{grid-template-columns:1fr}.seasonTabs{grid-template-columns:repeat(2,1fr)}.finalCta,footer{display:block}.mapLegend{display:block}.filtersWrap,.cardsSection,.mapSection,.seasonSection,.blog,.finalCta,footer{padding-inline:16px}.mapCanvas{min-height:360px}.actions button{flex:1 1 100%}}
@media (prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;scroll-behavior:auto!important;transition:none!important}}
`;

export default App;