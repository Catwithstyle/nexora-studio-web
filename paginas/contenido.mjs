// Texto de las páginas legales y de "nosotros". Si cambia algo del negocio, se edita aquí.
const wa = `<a href="https://wa.me/50578937953">WhatsApp +505 7893 7953</a>`;
const tt = `<a href="https://www.tiktok.com/@nexorastudiodev">TikTok @nexorastudiodev</a>`;

export const paginas = [
  {
    ruta: "nosotros.html",
    titulo: "Sobre nosotros",
    descripcion: "Quiénes somos y cómo trabajamos en Nexora Studio, diseño de páginas web para negocios en Nicaragua.",
    cuerpo: (fecha) => `
      <h1>Sobre Nexora Studio</h1>
      <p class="fecha">Actualizado: <time datetime="${fecha}">${fecha}</time></p>
      <p>Nexora Studio diseña y programa páginas web para negocios de Nicaragua: cafeterías, restaurantes, tiendas, consultorios, barberías, eventos y profesionales que quieren mostrar su trabajo.</p>
      <h2>Cómo trabajamos</h2>
      <ol>
        <li>Pruebas los demos de la página principal y eliges el estilo que más se parece a lo que buscas.</li>
        <li>Nos escribes por WhatsApp. Ahí hablamos de tu negocio, lo que necesitas y el precio.</li>
        <li>Hacemos tu página con tu nombre, tus colores, tus fotos y tus productos.</li>
        <li>La revisas en tu celular y la ajustamos hasta que quede como quieres.</li>
      </ol>
      <h2>Qué hay en la página principal</h2>
      <p>Los demos son ejemplos que funcionan de verdad: puedes pedir en la cafetería, reservar una cita o abrir la invitación. Los negocios, precios y personas que aparecen en ellos son inventados para mostrar cómo se vería tu página.</p>
      <h2>Contacto</h2>
      <p>${wa} · ${tt}</p>
      <hr />
      <section lang="en">
        <h2>About Nexora Studio</h2>
        <p>Nexora Studio designs and builds websites for businesses in Nicaragua. Try the demos on the home page, pick a style, and message us on WhatsApp to talk about your business and the price. The businesses in the demos are examples.</p>
      </section>`,
  },
  {
    ruta: "privacidad.html",
    titulo: "Política de privacidad",
    descripcion: "Qué datos guarda la página de Nexora Studio y qué pasa cuando nos escribes por WhatsApp.",
    cuerpo: (fecha) => `
      <h1>Política de privacidad</h1>
      <p class="fecha">Actualizado: <time datetime="${fecha}">${fecha}</time></p>
      <h2>Lo que guarda esta página</h2>
      <p>Esta página no tiene cuentas, no pide tu correo y no envía formularios a ningún servidor. Lo que escribes en los demos (pedidos, citas, nombre de tu negocio) se queda en tu navegador y se borra al cerrar o recargar.</p>
      <p>Solo guardamos en tu navegador dos preferencias: el tema (claro u oscuro) y el idioma. No usamos cookies de publicidad ni herramientas de seguimiento.</p>
      <h2>Cuando nos escribes por WhatsApp</h2>
      <p>Los botones de WhatsApp abren un chat con un mensaje ya escrito. Tú decides si lo envías. Si lo haces, vemos tu número y lo que escribas, y lo usamos solo para responderte y cotizar tu página. No lo vendemos ni lo compartimos.</p>
      <h2>Servicios de terceros</h2>
      <p>La página está alojada en Netlify, que registra datos técnicos de cada visita (como la dirección IP) para funcionar y protegerse de ataques. WhatsApp y TikTok tienen sus propias políticas de privacidad.</p>
      <h2>Tus datos</h2>
      <p>Si quieres que borremos tu conversación o tus datos, escríbenos: ${wa}.</p>
      <hr />
      <section lang="en">
        <h2>Privacy policy (summary)</h2>
        <p>This site has no accounts and sends no forms to any server. What you type in the demos stays in your browser. We only store your theme and language preference in your browser. If you message us on WhatsApp, we use your number and message only to reply and quote your website. The site is hosted on Netlify, which logs technical data such as IP addresses. To have your data deleted, message us on WhatsApp.</p>
      </section>`,
  },
  {
    ruta: "terminos.html",
    titulo: "Términos de uso",
    descripcion: "Condiciones de uso de la página de Nexora Studio y de sus demos.",
    cuerpo: (fecha) => `
      <h1>Términos de uso</h1>
      <p class="fecha">Actualizado: <time datetime="${fecha}">${fecha}</time></p>
      <h2>Los demos son ejemplos</h2>
      <p>Los negocios, productos, precios, médicos, horarios y personas que aparecen en los demos son inventados. Un pedido, una cita o una reserva hecha en un demo no se envía a nadie y no tiene validez. Las citas médicas del demo no son atención médica.</p>
      <h2>Precios y acuerdos</h2>
      <p>Esta página no muestra precios ni cobra en línea. El precio, lo que incluye tu página y los tiempos de entrega se acuerdan por WhatsApp antes de empezar.</p>
      <h2>Fotos y textos</h2>
      <p>Las fotos de los demos vienen de Unsplash, con licencia libre. Los diseños, textos y código de esta página son de Nexora Studio.</p>
      <h2>Contacto</h2>
      <p>Para cualquier duda: ${wa}.</p>
      <hr />
      <section lang="en">
        <h2>Terms of use (summary)</h2>
        <p>The businesses, prices, doctors and people in the demos are made up. Orders or bookings made in a demo are not sent anywhere. This site does not charge online: price, scope and delivery time are agreed on WhatsApp before any work starts.</p>
      </section>`,
  },
];
