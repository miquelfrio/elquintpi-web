// Contenido de las páginas estáticas. Edita aquí los textos.
const img = (name, alt, cls = "", eager = false) =>
  `<img src="/assets/img/${name}-800.webp" srcset="/assets/img/${name}-800.webp 800w, /assets/img/${name}.webp 1600w" sizes="(max-width: 820px) 100vw, 50vw" alt="${alt}"${cls ? ` class="${cls}"` : ""} loading="${eager ? "eager" : "lazy"}" decoding="async">`;

const contactBtn = (c, text = "Escríbenos") =>
  c.whatsapp
    ? `<a class="btn wa" href="https://wa.me/${c.whatsapp.replace(/\D/g, "")}" target="_blank" rel="noopener">${text} por WhatsApp</a>`
    : c.email
    ? `<a class="btn" href="mailto:${c.email}">${text} por email</a>`
    : `<a class="btn" href="/contacto/">${text}</a>`;

const AVISAME = "Hola, me gustaría que me avisarais si el proyecto de El Quint Pi sale adelante.";
const avisaBtn = (c, text = "Avísame si sale adelante", cls = "btn") =>
  c.whatsapp
    ? `<a class="${cls}" href="https://wa.me/${c.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(AVISAME)}" target="_blank" rel="noopener">${text}</a>`
    : `<a class="${cls}" href="/contacto/">${text}</a>`;
const soon = `<span class="tag-soon">Próximamente</span>`;

export const pages = (c) => [
  {
    path: "/",
    title: "El Quint Pi · Cabaña centenaria entre pinos en Higueruela (Albacete)",
    description: "Cabaña centenaria entre pinos a 2 km de Higueruela (Albacete), con balsa centenaria, chimenea y sitio para tu perro. Proyecto de alojamiento rural y trufiturismo en preparación.",
    nav: "inicio",
    body: `
<header class="hero">
  ${img("paisaje-altiplano", "Vista del altiplano de Higueruela al atardecer", "", true)}
  <div class="wrap">
    <p class="eyebrow">Proyecto en estudio · Higueruela, Albacete</p>
    <h1>Una cabaña centenaria entre pinos, a 2 km de Higueruela.</h1>
    <p>La antigua casa del hortelano de nuestra familia: balsa centenaria, chimenea, fauna y una trufera joven. Soñamos con abrirla algún día a quien quiera descansar aquí: es un proyecto no definitivo, a medio o largo plazo.</p>
    <div class="actions">${avisaBtn(c)}<a class="btn ghost" href="#experiencias">Ver qué preparamos</a></div>
  </div>
</header>

<section>
  <div class="wrap split">
    <div>
      <p class="eyebrow">Te damos la bienvenida</p>
      <h2>Donde convergen el caminante, la tierra y la quietud.</h2>
      <p>En nuestro rincón de Higueruela hemos creado un santuario donde convergen los senderos del caminante, los frutos de la tierra y la quietud del alma. El Quint Pi no es un punto en el mapa: es un lugar para bajar el ritmo.</p>
      <p><b>Desconecta. Descansa. Disfruta. Degusta.</b></p>
    </div>
    ${img("merienda-pinos", "Merienda familiar bajo los pinos de El Quint Pi")}
  </div>
</section>

<section id="experiencias" style="padding-top:0">
  <div class="wrap">
    <p class="eyebrow">Lo que estamos preparando</p>
    <h2>Un solo lugar, muchas formas de vivirlo.</h2>
    <p style="max-width:720px;color:var(--muted)">Todo lo que ves aquí es un proyecto no definitivo, a medio o largo plazo. Nada está en servicio ni se puede contratar, y puede cambiar o no llegar a hacerse. Si te interesa, escríbenos y te avisaremos si sale adelante.</p>
    <div class="grid g3" style="margin-top:28px">
      <a class="card" href="/alojamiento/">${img("casuta-exterior", "La Casuta, cabaña de El Quint Pi")}<div class="body"><h3>La Casuta${soon}</h3><p>Refugio en el camino: la antigua cabaña del hortelano, con más de cien años de historia.</p></div></a>
      <a class="card" href="/retiros/">${img("pinar", "Pinar centenario de El Quint Pi")}<div class="body"><h3>Retiros${soon}</h3><p>Silencio para el alma: fines de semana para reconectar contigo y encontrar claridad.</p></div></a>
      <a class="card" href="/trufiturismo/">${img("trufas", "Trufa negra recién recolectada")}<div class="body"><h3>Trufiturismo${soon}</h3><p>La idea: conocer nuestra trufera y el trabajo del perro trufero.</p></div></a>
      <a class="card" href="/excursiones/">${img("paisaje-molinos", "Campos y molinos de viento cerca de Higueruela")}<div class="body"><h3>Qué ver cerca</h3><p>Guía de rutas, miradores, pueblos con castillo y bodegas de la zona.</p></div></a>
      <a class="card" href="/productos/">${img("productos-ecologicos", "Almendras y productos de la tierra de El Quint Pi")}<div class="body"><h3>Productos de la tierra${soon}</h3><p>Almendra de cultivo tradicional y, en unos años, trufa de nuestra finca.</p></div></a>
      <a class="card" href="/nosotros/">${img("comida-pinos", "Comida familiar antigua en el pinar")}<div class="body"><h3>Nuestra historia</h3><p>Fruto del amor de una familia nació El Quint Pi.</p></div></a>
    </div>
  </div>
</section>

<section class="dark-band">
  <div class="wrap split">
    ${img("paisaje-molinos", "Aerogeneradores sobre los campos de Higueruela")}
    <div>
      <p class="eyebrow">Nuestra tierra</p>
      <h2>«No son molinos, sino gigantes, amigo Sancho»</h2>
      <p>Entre gigantes que cuidan y alimentan la energía de nuestra tierra, a dos kilómetros de Higueruela, con olor a pino y donde los relojes se paran.</p>
    </div>
  </div>
</section>

<section>
  <div class="wrap split">
    <div>
      <p class="eyebrow">Entre pinos centenarios</p>
      <h2>Fauna autóctona</h2>
      <p>Un refugio, hogar y paraíso para la fauna del lugar: linces, zorros, ardillas, águilas, búhos reales y abubillas conviven aquí y pasan por El Quint Pi a beber de la balsa centenaria.</p>
      <p style="display:flex;align-items:center;gap:14px"><img class="badge" src="/assets/img/pet-friendly-800.webp" alt="" width="72" height="72" loading="lazy"><span><b>Pet friendly.</b> Si el proyecto sale adelante, nos gustaría que tu perro también fuera bienvenido.</span></p>
    </div>
    ${img("pinar", "Pinar centenario de El Quint Pi")}
  </div>
</section>

<section style="padding-top:0">
  <div class="wrap split">
    ${img("trufas", "Trufas negras sobre una tabla de madera")}
    <div>
      <p class="eyebrow">Una trufera joven</p>
      <h2>El diamante negro, sin prisas</h2>
      <p>Junto a La Casuta hemos plantado una hectárea de carrascas truferas. Tardará unos tres años en dar su primera cosecha: hasta entonces no tenemos trufa a la venta. Mientras tanto, pensamos en cómo enseñar algún día su cultivo y el trabajo del perro trufero.</p>
      <div class="actions"><a class="btn dark" href="/trufiturismo/">La idea del trufiturismo</a></div>
    </div>
  </div>
</section>

<section class="dark-band">
  <div class="wrap" style="text-align:center">
    <h2>¿Te gustaría saber si sale adelante?</h2>
    <p>Escríbenos y te avisaremos si el proyecto se hace realidad. Sin compromiso.</p>
    <div class="actions" style="justify-content:center">${avisaBtn(c)}<a class="btn ghost" href="/nosotros/">Conoce nuestra historia</a></div>
  </div>
</section>`,
  },
  {
    path: "/alojamiento/",
    title: "La Casuta · Cabaña centenaria con chimenea en Higueruela (Albacete) | El Quint Pi",
    description: "La Casuta: antigua cabaña del hortelano con más de cien años, entre pinos a 2 km de Higueruela. Proyecto no definitivo de alojamiento rural; hoy no se alquila.",
    nav: "alojamiento",
    body: `
<div class="wrap page-head">
  <p class="eyebrow">Proyecto de alojamiento</p>
  <h1>La Casuta</h1>
  <p>La antigua casa-cabaña del hortelano. Más de cien años de calor humano, barbacoas, paellas y alegría. Parada y recarga: aquí el descanso es lo importante.</p>
  <p class="note"><b>La Casuta no se alquila.</b> Hoy no tiene licencia de alojamiento turístico. Estudiamos legalizarla como alojamiento rural, un proyecto no definitivo a medio o largo plazo. Te contamos cómo es la casa, no un servicio que se pueda contratar.</p>
</div>
<section style="padding-top:0">
  <div class="wrap split">
    ${img("casuta-exterior", "Exterior de La Casuta entre vegetación", "", true)}
    <div>
      <h2>Sencilla y auténtica</h2>
      <ul class="feat">
        <li><b>Cabaña centenaria</b>Un refugio rústico entre pinos, con la balsa centenaria a pocos pasos.</li>
        <li><b>Cocina de butano con nevera</b>Para cocinar a tu ritmo; y fuera, barbacoa y paellero de leña.</li>
        <li><b>Energía solar básica</b>Luz con placas solares. El agua del grifo no es potable.</li>
        <li><b>Pet friendly</b>Si algún día abre, nos gustaría que los perros fueran bienvenidos.</li>
        <li><b>Chimenea</b>Para las noches de invierno del altiplano.</li>
        <li><b>A 2 km de Higueruela</b>Entre pinos centenarios, con la balsa y su fauna a pocos pasos.</li>
      </ul>
      <div class="actions">${avisaBtn(c, "Avísame si sale adelante")}</div>
    </div>
  </div>
</section>
<section style="padding-top:0">
  <div class="wrap">
    <h2>Galería</h2>
    <div class="gallery">
      ${img("casuta-interior", "Interior de La Casuta")}
      ${img("casuta-dormitorio", "Dormitorio de La Casuta")}
      ${img("casuta-cocina", "Cocina de La Casuta")}
      ${img("paella-lena", "Paella a la leña")}
      ${img("chimenea", "Fuego en la chimenea")}
      ${img("flores-lilo", "Lilo en flor junto a la casa")}
    </div>
  </div>
</section>`,
  },
  {
    path: "/productos/",
    title: "Productos de la tierra: almendra y trufa | El Quint Pi",
    description: "Almendra de cultivo tradicional y una trufera joven en Higueruela. Hoy no vendemos productos.",
    nav: "productos",
    body: `
<div class="wrap page-head">
  <p class="eyebrow">Productos de la tierra · Proyecto</p>
  <h1>El sabor de la esencia</h1>
  <p>Almendras de sol y, dentro de unos años, la trufa de nuestra finca.</p>
  <p class="note"><b>Hoy no vendemos productos.</b> La venta necesitará antes los registros que exige la ley, y la trufera no dará cosecha hasta dentro de unos tres años.</p>
</div>
<section style="padding-top:0">
  <div class="wrap grid g2">
    <article class="card">${img("trufas", "Trufa negra fresca", "", true)}<div class="body"><h3>Trufa negra${soon}</h3><p>Una hectárea de carrascas truferas plantadas junto a La Casuta. Esperamos la primera cosecha en unos tres años. La trufa negra se recoge en invierno.</p></div></article>
    <article class="card">${img("productos-ecologicos", "Almendras, piñas y productos de la tierra")}<div class="body"><h3>Almendra de cultivo tradicional</h3><p>Almendras de nuestros campos, cultivadas sin prisas al sol del altiplano manchego.</p></div></article>
  </div>
</section>
<section style="padding-top:0">
  <div class="wrap split">
    <div>
      <h2>Lo que queremos hacer</h2>
      <ul class="feat">
        <li><b>Producto propio</b>Solo lo que salga de nuestra finca.</li>
        <li><b>Cuando toque</b>La trufa, cuando la trufera produzca. Antes no venderemos nada.</li>
        <li><b>Con todo en regla</b>Primero los registros sanitarios y de venta directa que pide la ley.</li>
      </ul>
    </div>
    <div>
      <h2>¿Te interesa?</h2>
      <p>Si quieres que te avisemos cuando haya producto a la venta, escríbenos.</p>
      <div class="actions">${avisaBtn(c, "Avísame")}</div>
    </div>
  </div>
</section>`,
  },
  {
    path: "/nosotros/",
    title: "Nuestra historia · La iaia Teresa | El Quint Pi",
    description: "La historia de El Quint Pi y de Teresa Verdejo Díaz, la matriarca. Un refugio de vida y alegría a dos kilómetros de Higueruela.",
    nav: "nosotros",
    body: `
<div class="wrap page-head">
  <p class="eyebrow">Sobre nosotros</p>
  <h1>Fruto del amor de una familia nació El Quint Pi</h1>
  <p>Refugio de vida y alegría, parada indispensable de labradores y paseantes: paellas, barbacoas, bailes y fiestas sanas. El paraíso a dos kilómetros de Higueruela, con olor a pino, donde los relojes se paran.</p>
</div>
<section style="padding-top:0">
  <div class="wrap split">
    ${img("retrato-teresa", "Retrato de Teresa de joven", "", true)}
    <div>
      <p class="eyebrow">La matriarca</p>
      <h2>Teresa Verdejo Díaz</h2>
      <p>Ya de joven fue de las mujeres más inteligentes y adelantadas de su época en el lugar. Se casó con José Espuig, el mecánico dentista que hizo las dentaduras a todo el pueblo. Sabía leer y escribir, y fue la primera mujer del pueblo que se sacó el carnet de conducir.</p>
      <p><b>Siempre sonriente.</b> Esa sonrisa escondía una lucha contra la estigmatización de la mujer en una época difícil, sobre todo en la España profunda de principios del siglo XX.</p>
    </div>
  </div>
</section>
<section class="dark-band">
  <div class="wrap">
    <p class="eyebrow">La iaia Teresa, «La Sapa»</p>
    <p class="quote">«La Sapa» sigue allí, en cada bocanada de aire, en cada grano de tierra, y te regala todas las tardes esos increíbles atardeceres a los pies de la balsa que aún huelen a arroz al horno y torticas de manteca.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <h2>Álbum familiar</h2>
    <div class="gallery">
      ${img("familia-grupo", "Foto de familia en El Quint Pi")}
      ${img("paella-antigua", "Paella en el campo, foto antigua")}
      ${img("balsa-antigua", "Baño en la balsa centenaria")}
      ${img("familia-pinos", "Familia jugando entre los pinos")}
      ${img("retrato-boina", "Retrato antiguo de mujer con boina")}
      ${img("retrato-joven", "Retrato antiguo de un joven")}
      ${img("retrato-dos-hombres", "Dos hombres en una foto antigua")}
      ${img("antigua-grupo", "Grupo de niños y adultos, foto antigua")}
      ${img("antigua-balsa", "Junto a la balsa, foto antigua")}
      ${img("antigua-pinar", "En el pinar, foto antigua")}
    </div>
  </div>
</section>`,
  },
  {
    path: "/contacto/",
    title: "Contacto | El Quint Pi",
    description: "Contacta con El Quint Pi, proyecto en torno a una cabaña centenaria entre pinos a 2 km de Higueruela (Albacete).",
    nav: "contacto",
    body: `
<div class="wrap page-head">
  <p class="eyebrow">Contacto</p>
  <h1>Hablemos</h1>
  <p>Cuéntanos qué te interesa: el proyecto, la casa, la historia o la zona. Te respondemos personalmente. El alojamiento y las experiencias son un proyecto no definitivo, a medio o largo plazo: si quieres, te avisamos si sale adelante.</p>
</div>
<section style="padding-top:0">
  <div class="wrap split">
    <div>
      <ul class="feat">
        ${c.whatsapp ? `<li><b>WhatsApp</b><a href="https://wa.me/${c.whatsapp.replace(/\D/g, "")}" target="_blank" rel="noopener">${c.whatsapp}</a></li>` : ""}
        ${c.telefono ? `<li><b>Teléfono</b><a href="tel:${c.telefono.replace(/\s/g, "")}">${c.telefono}</a></li>` : ""}
        ${c.email ? `<li><b>Email</b><a href="mailto:${c.email}">${c.email}</a></li>` : ""}
        <li><b>Dónde estamos</b>${c.direccion} · <a href="https://www.google.com/maps/search/?api=1&query=Higueruela%2C%20Albacete" target="_blank" rel="noopener">Ver en el mapa</a></li>
      </ul>
      <div class="actions"><a class="btn" href="/reservas/">Apuntarme a la lista de interés</a></div>
    </div>
    ${img("casuta-exterior", "La Casuta en primavera", "", true)}
  </div>
</section>`,
  },
  {
    path: "/aviso-legal/",
    title: "Aviso legal | El Quint Pi",
    description: "Aviso legal del sitio web de El Quint Pi.",
    nav: "",
    noindex: true,
    body: `
<div class="wrap page-head legal">
  <h1>Aviso legal</h1>
  <p>En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información (LSSI-CE), se informa:</p>
  <h2>Titular</h2>
  <p>Titular: ${c.titular || "—"}<br>NIF: ${c.nif || "—"}<br>Domicilio: ${c.direccion}<br>${c.registro ? `Registro turístico: ${c.registro}<br>` : ""}Contacto: ${c.email || c.telefono || "—"}</p>
  <h2>Naturaleza del proyecto</h2>
  <p>El Quint Pi es, por ahora, un <b>proyecto no definitivo a medio o largo plazo</b>. Esta web solo informa de una idea en estudio: el alojamiento, las experiencias, los retiros, las excursiones y los productos descritos <b>no están en servicio, no se ofrecen ni se pueden contratar</b>, y pueden cambiar o no llegar a realizarse.</p>
  <p>La Casuta y el resto de edificios de la finca <b>no tienen licencia de alojamiento turístico</b> ni están inscritos en el Registro de Empresas y Establecimientos Turísticos de Castilla-La Mancha. No se alquilan. Si el proyecto sigue adelante, cualquier servicio se ofrecerá solo después de obtener las autorizaciones, inscripciones y seguros que exija la normativa, y sus datos de registro se publicarán aquí.</p>
  <h2>Sin precios ni reservas</h2>
  <p>Esta web no publica precios ni acepta reservas, pagos ni señales. Los mensajes que nos envíes (por ejemplo, la lista de interés) son solo muestras de interés: no crean ningún compromiso ni para ti ni para nosotros.</p>
  <h2>Productos</h2>
  <p>Hoy no vendemos productos. La trufera de la finca no dará cosecha hasta dentro de unos tres años, y cualquier venta futura se hará después de las inscripciones sanitarias y de venta directa que correspondan. No usamos la mención «ecológico», que exige certificación.</p>
  <h2>Excursiones y zona</h2>
  <p>La sección de excursiones es una guía informativa de lugares de la zona. El Quint Pi no organiza, guía ni vende estas actividades. Distancias, horarios y accesos son orientativos: compruébalos antes de ir, respeta las normas de los espacios protegidos y de los yacimientos y la propiedad privada, y hazlas bajo tu propia responsabilidad.</p>
  <h2>Responsabilidad</h2>
  <p>Cuidamos que la información sea correcta, pero puede contener errores o quedar desactualizada. No respondemos de los daños derivados de su uso ni de los contenidos de webs de terceros enlazadas.</p>
  <h2>Propiedad intelectual</h2>
  <p>Los textos, fotografías e imágenes de este sitio, incluido el banner del libro «El gran lobo gris de Higueruela» de Miquel Hernández Espuig, pertenecen a sus titulares y no pueden reproducirse sin autorización.</p>
  <h2>Legislación aplicable</h2>
  <p>Este aviso se rige por la legislación española.</p>
</div>`,
  },
  {
    path: "/privacidad/",
    title: "Política de privacidad | El Quint Pi",
    description: "Política de privacidad de El Quint Pi.",
    nav: "",
    noindex: true,
    body: `
<div class="wrap page-head legal">
  <h1>Política de privacidad</h1>
  <h2>Responsable</h2>
  <p>${c.titular || "—"} (NIF ${c.nif || "—"}), ${c.direccion}. Contacto: ${c.email || c.telefono || "—"}.</p>
  <h2>Qué datos tratamos y para qué</h2>
  <p>Esta web no tiene formularios que guarden datos. Los botones de «Avísame» y de la lista de interés abren WhatsApp o tu correo con un mensaje ya escrito, que solo se envía si tú lo mandas. Con los datos que nos envíes (nombre, teléfono o email y lo que nos cuentes) solo hacemos dos cosas: responderte y, si lo pides, avisarte si el proyecto sale adelante.</p>
  <h2>Base legal</h2>
  <p>Tu consentimiento, al escribirnos. Puedes retirarlo cuando quieras.</p>
  <h2>Conservación</h2>
  <p>Guardamos tu mensaje mientras el proyecto siga en estudio o hasta que nos pidas que lo borremos.</p>
  <h2>Destinatarios</h2>
  <p>No cedemos tus datos a nadie. Si nos escribes por WhatsApp o por email, esos servicios tratan los datos según sus propias políticas de privacidad.</p>
  <h2>Tus derechos</h2>
  <p>Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo al contacto indicado, y reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>
  <h2>Cookies</h2>
  <p>Este sitio no instala cookies propias ni de terceros. Las fuentes y las imágenes se sirven desde el propio sitio.</p>${c.cfAnalyticsToken ? `
  <h2>Estadísticas de visitas</h2>
  <p>Para saber cuántas personas visitan la web usamos Cloudflare Web Analytics, que no usa cookies ni almacenamiento en tu navegador y no identifica a cada visitante. Solo vemos datos agregados: número de visitas, páginas vistas, país aproximado, web de procedencia y tipo de dispositivo. No guardamos ni vemos tu dirección IP. La base legal es nuestro interés legítimo en conocer el uso de la web. Cloudflare trata estos datos como encargado según su política de privacidad (cloudflare.com/privacypolicy).</p>` : ""}
</div>`,
  },
  {
    path: "/404.html",
    title: "Página no encontrada | El Quint Pi",
    description: "",
    nav: "",
    noindex: true,
    body: `<div class="wrap page-head"><h1>Esta senda no lleva a ningún sitio</h1><p>La página que buscas no existe o ha cambiado de lugar.</p><div class="actions"><a class="btn" href="/">Volver al inicio</a></div></div>`,
  },
];

// Landings (React prerenderizado). Rutas y metadatos.
export const landings = [
  { dir: "trufiturismo", css: ".nav{position:absolute!important}.hero-art{background:linear-gradient(180deg,rgba(23,17,13,.55),rgba(23,17,13,.88)),url(/assets/img/trufas.webp) center/cover!important;mix-blend-mode:normal!important;opacity:1!important}.video-thumb{background:url(/assets/img/perro-trufero-800.webp) center/cover!important}.video-card .play{display:none!important}.pack:nth-child(1)::before{background:linear-gradient(transparent,rgba(23,17,13,.35)),url(/assets/img/pinar-800.webp) center/cover!important}.pack:nth-child(2)::before{background:linear-gradient(transparent,rgba(23,17,13,.35)),url(/assets/img/trufas-800.webp) center/cover!important}.pack:nth-child(3)::before{background:linear-gradient(transparent,rgba(23,17,13,.35)),url(/assets/img/casuta-exterior-800.webp) center/cover!important}", path: "/trufiturismo/", nav: "trufiturismo", title: "Trufiturismo en Higueruela (Albacete) · Proyecto | El Quint Pi", description: "Proyecto no definitivo de trufiturismo en una trufera joven de Higueruela (Albacete). Hoy no se ofrece ni se puede contratar." },
  { dir: "retiros", css: ".nav{position:absolute!important}a.brand{color:inherit!important;text-decoration:none!important}.landscape>*:not(.gallery-caption){display:none!important}.landscape-hero{background:url(/assets/img/paisaje-altiplano.webp) center/cover!important}.landscape-silence{background:url(/assets/img/flores-lilo-800.webp) center/cover!important}.landscape-forest{background:url(/assets/img/pinar-800.webp) center/cover!important}.landscape-premium{background:url(/assets/img/casuta-exterior-800.webp) center/cover!important}", path: "/retiros/", nav: "retiros", title: "Retiros de silencio en la naturaleza · Higueruela · Proyecto | El Quint Pi", description: "Idea de retiros sencillos de silencio entre pinos centenarios en Higueruela (Albacete). Proyecto no definitivo: hoy no se ofrecen." },
  { dir: "excursiones", path: "/excursiones/", nav: "excursiones", title: "Qué ver cerca de Higueruela: rutas, pueblos y bodegas | El Quint Pi", description: "Qué ver cerca de Higueruela (Albacete): rutas a pie, las lagunas de Pétrola, Castellar de Meca, La Graja, bodegas y cielos de estrellas." },
  { dir: "reservas", path: "/reservas/", nav: "reservas", title: "Lista de interés | El Quint Pi", description: "El Quint Pi es un proyecto no definitivo. Cuéntanos qué te interesaría y te avisaremos si sale adelante. Sin reservas ni compromiso." },
];

// Direcciones antiguas de WordPress → nuevas
export const redirects = [
  ["/shop/", "/productos/"],
  ["/about/", "/nosotros/"],
  ["/escursiones/", "/excursiones/"],
  ["/1656-2/", "/"],
];
