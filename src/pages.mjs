// Contenido de las páginas estáticas. Edita aquí los textos.
const img = (name, alt, cls = "", eager = false) =>
  `<img src="/assets/img/${name}-800.webp" srcset="/assets/img/${name}-800.webp 800w, /assets/img/${name}.webp 1600w" sizes="(max-width: 820px) 100vw, 50vw" alt="${alt}"${cls ? ` class="${cls}"` : ""} loading="${eager ? "eager" : "lazy"}" decoding="async">`;

const contactBtn = (c, text = "Escríbenos") =>
  c.whatsapp
    ? `<a class="btn wa" href="https://wa.me/${c.whatsapp.replace(/\D/g, "")}" target="_blank" rel="noopener">${text} por WhatsApp</a>`
    : c.email
    ? `<a class="btn" href="mailto:${c.email}">${text} por email</a>`
    : `<a class="btn" href="/contacto/">${text}</a>`;

const AVISAME = "Hola, me gustaría que me avisarais cuando abra El Quint Pi.";
const avisaBtn = (c, text = "Avísame cuando abra", cls = "btn") =>
  c.whatsapp
    ? `<a class="${cls}" href="https://wa.me/${c.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(AVISAME)}" target="_blank" rel="noopener">${text}</a>`
    : `<a class="${cls}" href="/contacto/">${text}</a>`;
const soon = `<span class="tag-soon">Próximamente</span>`;

export const pages = (c) => [
  {
    path: "/",
    title: "Casa rural en Higueruela (Albacete) · Cabaña entre pinos | El Quint Pi",
    description: "Cabaña centenaria entre pinos a 2 km de Higueruela (Albacete), con balsa centenaria, chimenea y sitio para tu perro. Proyecto de alojamiento rural y trufiturismo en preparación.",
    nav: "inicio",
    body: `
<header class="hero">
  ${img("paisaje-altiplano", "Vista del altiplano de Higueruela al atardecer", "", true)}
  <div class="wrap">
    <p class="eyebrow">Casa rural en preparación · Higueruela, Albacete</p>
    <h1>Una cabaña centenaria entre pinos, a 2 km de Higueruela.</h1>
    <p>La antigua casa del hortelano de nuestra familia: balsa centenaria, chimenea, fauna, trufa negra en invierno y sitio para tu perro. Estamos preparando su apertura a medio plazo.</p>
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
    <p style="max-width:720px;color:var(--muted)">El alojamiento y las experiencias son un proyecto a medio plazo y todavía no se pueden reservar. Si te interesa alguno, escríbenos y te avisaremos cuando abramos.</p>
    <div class="grid g3" style="margin-top:28px">
      <a class="card" href="/alojamiento/">${img("casuta-exterior", "La Casuta, cabaña de El Quint Pi")}<div class="body"><h3>La Casuta${soon}</h3><p>Refugio en el camino: la antigua cabaña del hortelano, con más de cien años de historia.</p></div></a>
      <a class="card" href="/retiros/">${img("pinar", "Pinar centenario de El Quint Pi")}<div class="body"><h3>Retiros${soon}</h3><p>Silencio para el alma: fines de semana para reconectar contigo y encontrar claridad.</p></div></a>
      <a class="card" href="/trufiturismo/">${img("trufas", "Trufa negra recién recolectada")}<div class="body"><h3>Trufiturismo${soon}</h3><p>Vive la búsqueda del diamante negro con nuestros perros truferos.</p></div></a>
      <a class="card" href="/excursiones/">${img("paisaje-molinos", "Campos y molinos de viento cerca de Higueruela")}<div class="body"><h3>Qué ver cerca</h3><p>Guía de rutas, miradores, pueblos con castillo y bodegas de la zona.</p></div></a>
      <a class="card" href="/productos/">${img("productos-ecologicos", "Productos ecológicos de El Quint Pi")}<div class="body"><h3>Productos ecológicos</h3><p>Almendras de sol y la magia subterránea de la trufa.</p></div></a>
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
      <p style="display:flex;align-items:center;gap:14px"><img class="badge" src="/assets/img/pet-friendly-800.webp" alt="" width="72" height="72" loading="lazy"><span><b>Pet friendly.</b> Tu perro también será bienvenido en La Casuta.</span></p>
    </div>
    ${img("pinar", "Pinar centenario de El Quint Pi")}
  </div>
</section>

<section style="padding-top:0">
  <div class="wrap split">
    ${img("trufas", "Trufas negras sobre una tabla de madera")}
    <div>
      <p class="eyebrow">Del camino a la trufa</p>
      <h2>Degusta el diamante negro de nuestra tierra</h2>
      <p>Trufas frescas, recolectadas con pasión y conocimiento en los bosques que rodean nuestra cabaña, seleccionadas por su aroma y su potencia. Y estamos preparando la experiencia de buscarla con nuestros perros truferos.</p>
      <div class="actions"><a class="btn" href="/productos/">Ver productos</a><a class="btn dark" href="/trufiturismo/">Trufiturismo</a></div>
    </div>
  </div>
</section>

<section class="dark-band">
  <div class="wrap" style="text-align:center">
    <h2>¿Te apetece conocerlo cuando abramos?</h2>
    <p>Escríbenos y te avisaremos en cuanto el alojamiento y las experiencias estén en marcha. Sin compromiso.</p>
    <div class="actions" style="justify-content:center">${avisaBtn(c)}<a class="btn ghost" href="/nosotros/">Conoce nuestra historia</a></div>
  </div>
</section>`,
  },
  {
    path: "/alojamiento/",
    title: "La Casuta · Cabaña rural con chimenea en Higueruela (Albacete) | El Quint Pi",
    description: "La Casuta: antigua cabaña del hortelano con más de cien años, entre pinos a 2 km de Higueruela. Alojamiento rural sencillo que admitirá perros. En preparación.",
    nav: "alojamiento",
    body: `
<div class="wrap page-head">
  <p class="eyebrow">Alojamiento · Próximamente</p>
  <h1>La Casuta</h1>
  <p>La antigua casa-cabaña del hortelano. Más de cien años de calor humano, barbacoas, paellas y alegría. Parada y recarga: aquí el descanso es lo importante.</p>
  <p class="note">La Casuta todavía no está abierta al público: estamos preparando su apertura a medio plazo. Te contamos cómo será.</p>
</div>
<section style="padding-top:0">
  <div class="wrap split">
    ${img("casuta-exterior", "Exterior de La Casuta entre vegetación", "", true)}
    <div>
      <h2>Sencilla, auténtica y ecosostenible</h2>
      <ul class="feat">
        <li><b>Cabaña centenaria</b>Un refugio rústico entre pinos, con la balsa centenaria a pocos pasos.</li>
        <li><b>Cocina de butano con nevera</b>Para cocinar a tu ritmo; y fuera, barbacoa y paellero de leña.</li>
        <li><b>Energía solar básica</b>Agua y luz ecosostenibles. El agua del grifo no es potable: trae agua para beber.</li>
        <li><b>Pet friendly</b>Tu perro será bienvenido en la cabaña. En las salidas truferas se queda descansando, por el bienestar de nuestros perros truferos.</li>
        <li><b>Chimenea</b>Para las noches de invierno del altiplano.</li>
        <li><b>A 2 km de Higueruela</b>Entre pinos centenarios, con la balsa y su fauna a pocos pasos.</li>
      </ul>
      <div class="actions">${avisaBtn(c)}<a class="btn dark" href="/reservas/">Apuntarme a la lista de espera</a></div>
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
    title: "Productos ecológicos: trufa negra y almendra | El Quint Pi",
    description: "Trufa negra fresca y almendras ecológicas de Higueruela. Pedidos directos a la familia de El Quint Pi.",
    nav: "productos",
    body: `
<div class="wrap page-head">
  <p class="eyebrow">Productos ecológicos</p>
  <h1>El sabor de la esencia</h1>
  <p>Productos que son pura energía de la tierra: almendras de sol y la magia subterránea de la trufa.</p>
</div>
<section style="padding-top:0">
  <div class="wrap grid g2">
    <article class="card">${img("trufas", "Trufa negra fresca", "", true)}<div class="body"><h3>Trufa negra fresca</h3><p>Recolectada en los bosques que rodean la cabaña, seleccionada por su aroma inconfundible. Ideal para risottos, pastas, huevos, carnes y salsas. Temporada: invierno.</p></div></article>
    <article class="card">${img("productos-ecologicos", "Almendras, piñas y productos de la tierra")}<div class="body"><h3>Almendra ecológica</h3><p>Almendras de nuestros campos, cultivadas sin prisas y al sol del altiplano manchego.</p></div></article>
  </div>
</section>
<section style="padding-top:0">
  <div class="wrap split">
    <div>
      <h2>¿Por qué nuestras trufas?</h2>
      <ul class="feat">
        <li><b>Frescura garantizada</b>Recolectadas con cuidado y enviadas directamente para preservar todo su aroma.</li>
        <li><b>Calidad premium</b>Solo seleccionamos las mejores piezas.</li>
        <li><b>Sabor inolvidable</b>Un toque de lujo para cocineros profesionales, aficionados o para regalar.</li>
      </ul>
    </div>
    <div>
      <h2>Haz tu pedido</h2>
      <p>Escríbenos indicando producto y cantidad y te confirmamos disponibilidad, precio y envío.</p>
      <div class="actions">${contactBtn(c, "Pedir")}</div>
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
    description: "Contacta con El Quint Pi, cabaña centenaria entre pinos a 2 km de Higueruela (Albacete).",
    nav: "contacto",
    body: `
<div class="wrap page-head">
  <p class="eyebrow">Contacto</p>
  <h1>Hablemos</h1>
  <p>Cuéntanos qué te interesa: una futura estancia, un retiro, una salida trufera o un pedido de productos. Te respondemos personalmente. El alojamiento y las experiencias abrirán a medio plazo: si quieres, te apuntamos para avisarte.</p>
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
      <div class="actions"><a class="btn" href="/reservas/">Apuntarme a la lista de espera</a></div>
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
  <h2>Uso del sitio</h2>
  <p>Este sitio informa sobre el alojamiento y las experiencias de El Quint Pi. El alojamiento y las experiencias descritos son un proyecto en preparación y todavía no se pueden contratar. Las solicitudes enviadas desde la web son solo muestras de interés y no constituyen una reserva. Los precios mostrados son previsiones orientativas y pueden cambiar.</p>
  <h2>Propiedad intelectual</h2>
  <p>Los textos y fotografías de este sitio pertenecen a su titular y no pueden reproducirse sin autorización.</p>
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
  <h2>Qué datos tratamos</h2>
  <p>Esta web no tiene formularios que guarden datos ni usa cookies de seguimiento. Cuando nos escribes por WhatsApp o email, tratamos los datos que nos envías solo para responder a tu consulta o gestionar tu reserva (base legal: tu solicitud y, en su caso, el contrato).</p>
  <h2>Conservación y derechos</h2>
  <p>Conservamos los datos el tiempo necesario para atenderte y cumplir obligaciones legales. Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo al contacto indicado, y reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>
  <h2>Cookies</h2>
  <p>Este sitio no instala cookies propias ni de terceros con fines analíticos o publicitarios.</p>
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
  { dir: "trufiturismo", css: ".nav{position:absolute!important}.hero-art{background:linear-gradient(180deg,rgba(23,17,13,.55),rgba(23,17,13,.88)),url(/assets/img/trufas.webp) center/cover!important;mix-blend-mode:normal!important;opacity:1!important}.video-thumb{background:url(/assets/img/perro-trufero-800.webp) center/cover!important}.video-card .play{display:none!important}.pack:nth-child(1)::before{background:linear-gradient(transparent,rgba(23,17,13,.35)),url(/assets/img/pinar-800.webp) center/cover!important}.pack:nth-child(2)::before{background:linear-gradient(transparent,rgba(23,17,13,.35)),url(/assets/img/trufas-800.webp) center/cover!important}.pack:nth-child(3)::before{background:linear-gradient(transparent,rgba(23,17,13,.35)),url(/assets/img/casuta-exterior-800.webp) center/cover!important}", path: "/trufiturismo/", nav: "trufiturismo", title: "Trufiturismo en Albacete · Busca trufa negra con perros en Higueruela | El Quint Pi", description: "Trufiturismo con perros truferos en Higueruela (Albacete): paseo, recolección y degustación de trufa negra. Experiencia en preparación." },
  { dir: "retiros", css: ".nav{position:absolute!important}a.brand{color:inherit!important;text-decoration:none!important}.landscape>*:not(.gallery-caption){display:none!important}.landscape-hero{background:url(/assets/img/paisaje-altiplano.webp) center/cover!important}.landscape-silence{background:url(/assets/img/flores-lilo-800.webp) center/cover!important}.landscape-forest{background:url(/assets/img/pinar-800.webp) center/cover!important}.landscape-premium{background:url(/assets/img/casuta-exterior-800.webp) center/cover!important}", path: "/retiros/", nav: "retiros", title: "Retiros espirituales en la naturaleza · Higueruela | El Quint Pi", description: "Retiros sencillos de silencio y bienestar entre pinos centenarios en Higueruela, Albacete. Proyecto en preparación." },
  { dir: "excursiones", path: "/excursiones/", nav: "excursiones", title: "Qué ver cerca de Higueruela: rutas, pueblos y bodegas | El Quint Pi", description: "Qué ver cerca de Higueruela (Albacete): rutas a pie, las lagunas de Pétrola, Castellar de Meca, La Graja, bodegas y cielos de estrellas." },
  { dir: "reservas", path: "/reservas/", nav: "reservas", title: "Lista de espera · Reservas | El Quint Pi", description: "El Quint Pi abrirá a medio plazo. Prepara tu estancia ideal y apúntate a la lista de espera sin compromiso." },
];

// Direcciones antiguas de WordPress → nuevas
export const redirects = [
  ["/shop/", "/productos/"],
  ["/about/", "/nosotros/"],
  ["/escursiones/", "/excursiones/"],
  ["/1656-2/", "/"],
];
