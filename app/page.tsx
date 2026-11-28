import { Header } from "@/components/Header";
import {
  AdminScreen,
  HeroShot,
  KdsScreen,
  KdsTicket,
  MenuQrScreen,
  OrderReviewScreen,
  OrderStatusScreen,
  WaiterTableScreen,
  WaiterTablesScreen,
  Shot,
} from "@/components/Mockups";
import { WhatsAppCta, DemoCta } from "@/components/Cta";
import { ClientEffects } from "@/components/ClientEffects";
import { ScreensTabs, type Screen } from "@/components/ScreensTabs";
import { Icon, IconSprite, type IconName } from "@/components/Icon";
import { Story, type StoryItem, type StoryPhoto } from "@/components/Story";
import { BowlCurve } from "@/components/BowlCurve";
import { Steam } from "@/components/Steam";
import { QrFlip } from "@/components/QrFlip";
import Image from "next/image";
import Link from "next/link";
import { Logo, LogoMark } from "@/components/Logo";
import { EMAIL, INSTAGRAM_URL, whatsappDisplay } from "@/lib/site";

// Tres momentos de una mesa que espera: se sientan, pasan los minutos, terminan y no llega la cuenta.
const PROBLEM_PHOTOS: StoryPhoto[] = [
  {
    src: "/photos/espera-1-sentados.webp",
    alt: "Una pareja sentada a la mesa con las cartas cerradas; ella apoya la cara en la mano y esperan a que alguien los atienda.",
  },
  {
    src: "/photos/espera-2-minutos.webp",
    alt: "Una mujer mira su celular y un hombre mira su reloj, con las cartas cerradas sobre la mesa.",
  },
  {
    src: "/photos/espera-3-cuenta.webp",
    alt: "Una pareja con los platos vacíos; ella saca la tarjeta de su billetera y mira alrededor esperando la cuenta.",
  },
];
const PROBLEMS: StoryItem[] = [
  { title: "Se sientan y nadie los atiende", text: "La carta ya está en la mesa. Falta quien venga a tomar el pedido.", photo: 0 },
  { title: "Pasan los minutos", text: "Ya saben qué quieren, pero tienen que esperar para pedirlo.", photo: 1 },
  { title: "Terminan y la cuenta no llega", text: "Los platos están vacíos y no hay a quién pedirle la cuenta.", photo: 2 },
];

const BENEFITS: { icon: IconName; title: string; text: string }[] = [
  { icon: "sync", title: "Directo a cocina", text: "Cada pedido llega con su número de mesa." },
  { icon: "edit_note", title: "Sin locoto es sin locoto", text: "Las notas aparecen junto a cada plato." },
  { icon: "receipt_long", title: "Cada pedido a la vista", text: "Mira qué está pendiente y qué está en preparación." },
  { icon: "room_service", title: "Listo para recoger", text: "El mesero recibe un aviso cuando el pedido está listo." },
];

// El color de cada estado sale de su posición en el CSS (.states__list li:nth-child)
const STATES: { icon: IconName; label: string }[] = [
  { icon: "receipt_long", label: "Recibido" },
  { icon: "skillet", label: "Preparando" },
  { icon: "check_circle", label: "Listo para servir" },
  { icon: "room_service", label: "Entregado" },
];

const SCREEN_ICONS: IconName[] = ["qr_code_2", "room_service", "soup_kitchen", "desktop_windows"];

const SCREENS: Screen[] = [
  {
    id: "menu",
    label: "Menú QR",
    bullets: [
      "Tu cliente escanea el QR o toca el NFC de su mesa.",
      "Pide desde su celular, sin instalar nada.",
      "Una sola persona por mesa controla el pedido.",
    ],
  },
  {
    id: "mesero",
    label: "App Mesero",
    bullets: ["Mapa de mesas con colores y avisos.", "Aviso de “Listo para entregar”.", "Cobro en efectivo o QR."],
  },
  {
    id: "cocina",
    label: "Cocina",
    bullets: [
      "Los pedidos llegan en segundos.",
      "Columnas Nuevos, En preparación y Listos, con temporizador.",
      "Las alergias se ven resaltadas.",
    ],
  },
  {
    id: "admin",
    label: "Administración",
    bullets: ["Tu menú y tus precios en Bs.", "Promociones: 2×1, descuentos, combos y happy hour.", "Reportes de tu restaurante."],
  },
];

// La visita que hace volver, en cuatro fotos, una por subtítulo: bienvenida, plato que llega, pedido en el celular y pago.
const VUELVEN_PHOTOS: StoryPhoto[] = [
  {
    src: "/photos/vuelven-1-bienvenida.webp",
    alt: "Un mesero recibe con una sonrisa y la mano extendida a una pareja que llega a la puerta del restaurante.",
  },
  {
    src: "/photos/vuelven-2-plato.webp",
    alt: "El mesero apoya un plato de pescado a la parrilla frente a tres amigos que sonríen y conversan en la mesa.",
  },
  {
    src: "/photos/vuelven-3-celular.webp",
    alt: "Un hombre sostiene su celular con la pantalla Tu pedido mientras su pareja lo mira sonriendo, sentados en la mesa del restaurante.",
  },
  {
    src: "/photos/vuelven-4-pago.webp",
    alt: "Una mujer sonriente paga con tarjeta en el datáfono sobre la mesa mientras el mesero la mira y su pareja se acomoda.",
  },
];
// photo = índice en VUELVEN_PHOTOS: bienvenida, celular, plato, pago
const VUELVEN: { icon: IconName; title: string; text: string; photo: number }[] = [
  {
    icon: "table_restaurant",
    title: "Sentirse a gusto desde que llegan",
    text: "Se sientan, abren el menú desde su celular y empiezan a elegir. La primera conversación de la mesa puede ser sobre qué se les antoja.",
    photo: 0,
  },
  {
    icon: "menu_book",
    title: "Pedir a su ritmo",
    text: "Pueden mirar los platos con calma y, cuando todos se deciden, enviar el pedido directo a cocina. Así nadie tiene que interrumpir la charla para buscar al mesero.",
    photo: 2,
  },
  {
    icon: "room_service",
    title: "Sentir que los atienden de verdad",
    text: "Con el pedido ya en cocina, tu equipo tiene más tiempo para recomendar un plato, responder una pregunta o acercarse a ver cómo va todo.",
    photo: 1,
  },
  {
    icon: "receipt",
    title: "Irse con ganas de volver",
    text: "Después del último bocado, pueden pedir la cuenta desde la mesa. Así, lo último que recuerdan de la visita es lo bien que la pasaron.",
    photo: 3,
  },
];

// badge: sello verde opcional junto al equipo
const GEAR: { icon: IconName; title: string; text: string; badge?: string }[] = [
  { icon: "tv", title: "Una pantalla para cocina", text: "TV, tablet o PC." },
  { icon: "mobile", title: "Los celulares de tus meseros", text: "Los que ya usan todos los días.", badge: "Ya lo tienes" },
  { icon: "nfc", title: "Stickers QR/NFC en las mesas", text: "Uno por mesa.", badge: "Nosotros te los damos" },
  { icon: "wifi", title: "Internet", text: "La conexión de tu local.", badge: "Ya lo tienes" },
];

const FAQ = [
  {
    q: "¿Cuánto cuesta?",
    a: "Depende de lo que necesite tu restaurante. Escríbenos por WhatsApp y te enviamos una cotización.",
  },
  {
    q: "Mis meseros no saben de tecnología",
    a: "Si usan WhatsApp, pueden usar Sirvo. Desde su celular ven el mapa de mesas y reciben un aviso cuando un pedido está listo para entregar.",
  },
  {
    q: "¿Y si se cae el internet?",
    a: "Sirvo necesita internet para enviar pedidos a cocina y sincronizar los avisos. Si se corta la conexión, tu equipo puede seguir tomando pedidos manualmente hasta que vuelva.",
  },
  {
    q: "¿Necesito comprar equipos?",
    a: "Puedes usar los celulares de tus meseros y una tablet, computadora o TV compatible para mostrar los pedidos en cocina. También necesitas internet y códigos QR o etiquetas NFC para las mesas.",
  },
  {
    q: "¿Y la facturación?",
    a: "Si el cliente necesita factura, puede dejar su NIT en el pedido. Así tu equipo tiene el dato a mano al momento de facturar.",
  },
  {
    q: "¿Funciona con varias sucursales?",
    a: "Si tienes más de un local, escríbenos con la cantidad de sucursales y mesas. Así podemos revisar cómo implementar Sirvo en cada una.",
  },
  {
    q: "¿Mis clientes tienen que descargar una app?",
    a: "No. Escanean el QR de la mesa y abren el menú desde el navegador de su celular.",
  },
  {
    q: "¿Qué pasa si un cliente prefiere pedirle al mesero?",
    a: "Puede pedirle al mesero como siempre. El mesero registra el pedido desde su celular y lo envía a cocina.",
  },
  {
    q: "¿Puedo cambiar precios o quitar una promoción al instante?",
    a: "Sí. Desde tu panel puedes editar precios y activar o desactivar descuentos, combos y otras promociones cuando lo necesites.",
  },
  {
    q: "¿Cómo pagan mis clientes?",
    a: "Pueden pagar en efectivo o por QR. Tu mesero gestiona el cobro desde su celular.",
  },
  {
    q: "¿Puedo ver una demo con el menú de mi restaurante?",
    a: "Sí. Escríbenos por WhatsApp para coordinar una demo y ver cómo se vería tu menú en Sirvo y cómo llegaría un pedido a cocina.",
  },
];

export default function Home() {
  return (
    <>
      <IconSprite />
      <a className="skip" href="#main">
        Saltar al contenido
      </a>
      <Header />
      <main id="main">
        {/* 2. Hero */}
        <section id="inicio" className="hero" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div className="hero__text">
              <h1 id="hero-title">Tus clientes piden desde la mesa. La cocina lo recibe en segundos.</h1>
              <p className="hero__lede">
                Menú QR para restaurantes en Bolivia. Tu cliente pide desde su celular, la cocina lo ve en pantalla y el
                mesero se dedica a atender y cobrar.
              </p>
              <div className="hero__actions">
                <WhatsAppCta location="hero">Agenda una demo por WhatsApp</WhatsAppCta>
                <DemoCta location="hero">Prueba el menú como cliente</DemoCta>
              </div>
              <p className="hero__micro">Te respondemos por WhatsApp. Sin compromiso.</p>
            </div>
            <HeroShot />
          </div>
        </section>

        {/* 3. Problema */}
        <section className="section problem" aria-labelledby="problem-title">
          <div className="container">
            <Story headingId="problem-title" heading="¿Recuerdas cuando pasaste por esto?" photos={PROBLEM_PHOTOS} items={PROBLEMS} />
          </div>
        </section>

        {/* 3b. Gancho: la respuesta al problema */}
        <section className="section hook" aria-labelledby="hook-title">
          <div className="container hook__grid">
            <div className="hook__body">
              <h2 id="hook-title">Que nadie levante la mano para pedir.</h2>
              <p className="hook__lede">Cada mesa tiene su QR. Tu cliente pide cuando tiene hambre, no cuando alguien lo ve.</p>
              <ul className="hook__list">
                <li>El cliente se sienta, escanea y pide.</li>
                <li>No espera a que pase el mesero.</li>
                <li>Si quiere algo más, lo pide desde su celular.</li>
              </ul>
            </div>
            <div className="hook__visual">
              {/* Al tocar el atril gira y muestra el Menú QR que ve el cliente (el mismo de "Un sistema, cuatro pantallas") */}
              <QrFlip
                front={
                  <div className="tent">
                    <Steam className="tent__steam" />
                    <p className="tent__table">Mesa 4</p>
                    <span className="tent__qr">
                      <Icon name="qr_code_scanner" size={120} />
                    </span>
                    <p className="tent__cta">Escanea y pide</p>
                    <p className="tent__nfc">
                      <Icon name="nfc" size={20} />
                      o acerca tu celular
                    </p>
                  </div>
                }
                back={<MenuQrScreen />}
              />
            </div>
          </div>
        </section>

        {/* 4. Cómo funciona */}
        <section id="como-funciona" className="section how" aria-labelledby="how-title">
          <div className="container">
            <h2 id="how-title">Así llega un pedido de la mesa a la cocina</h2>
            <ol className="how__steps">
              <li className="how__step">
                <Shot
                  className="tilt how__visual how__visual--phone"
                  desc="Celular del cliente en la pantalla Tu pedido de la Mesa 4: 1 Pique Macho sin locoto, con alergia al maní, total Bs 45,00, y el botón Enviar pedido a cocina."
                >
                  <OrderReviewScreen />
                </Shot>
                <div className="how__text">
                  <h3>Escanea y pide</h3>
                  <p>Desde su celular, sin instalar nada.</p>
                  <p className="how__who">
                    <Icon name="qr_code_scanner" size={20} />
                    Cliente
                  </p>
                </div>
              </li>
              <li className="how__step">
                <Shot
                  className="tilt how__visual how__visual--ticket"
                  desc="Comanda #A-042 de la Mesa 4 en la pantalla de cocina, llegada por pedido QR: 1 Pique Macho sin locoto, con la alergia al maní resaltada y el botón Empezar preparación."
                >
                  <div className="how__ticket">
                    <div className="kd kd--solo">
                      <p className="kd-col__head">
                        Nuevos
                        <span className="kd-count">1</span>
                      </p>
                      <KdsTicket steam />
                    </div>
                  </div>
                </Shot>
                <div className="how__text">
                  <h3>Llega en segundos a Cocina</h3>
                  <p>La comanda entra a la pantalla con la alergia resaltada.</p>
                  <p className="how__who">
                    <Icon name="skillet" size={20} />
                    Cocina
                  </p>
                </div>
              </li>
              <li className="how__step">
                <Shot
                  className="tilt how__visual how__visual--phone"
                  desc="App del mesero en el detalle de la Mesa 4: el Pique Macho sin locoto está listo para entregar, quedan Bs 45,00 por cobrar y se elige cobrar en efectivo o con QR Simple."
                >
                  <WaiterTableScreen />
                </Shot>
                <div className="how__text">
                  <h3>Sirve y cobra</h3>
                  <p>Efectivo o QR.</p>
                  <p className="how__who">
                    <Icon name="room_service" size={20} />
                    Mesero
                  </p>
                </div>
              </li>
            </ol>
            <div className="states" data-complete>
              <p className="states__lead">Tu cliente ve el estado del pedido en su celular.</p>
              <ol className="states__list">
                {STATES.map((s, i) => (
                  <li key={s.label} style={{ "--i": i } as React.CSSProperties}>
                    <Icon name={s.icon} size={24} />
                    {s.label}
                    {i === STATES.length - 1 && (
                      <span className="states__check" aria-hidden="true">
                        <Icon name="check_circle" size={20} />
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 5. Beneficios */}
        <section className="section benefits" aria-labelledby="benefits-title">
          <div className="container benefits__grid">
            <div className="benefits__top">
              <div className="benefits__intro">
                <h2 id="benefits-title">Pedidos en orden, incluso con el salón lleno.</h2>
                <p className="benefits__lede">Tu cocina ve qué preparar, qué sigue y qué está listo para salir.</p>
              </div>
              <div className="tilt benefits__photo">
                <Image
                  src="/photos/beneficios-cocina.webp"
                  alt="Una cocinera termina un plato mientras, a su lado, la pantalla de cocina de Sirvo muestra las comandas en tres columnas: nuevos, en preparación y listos para entregar."
                  width={1888}
                  height={833}
                  sizes="(min-width: 60rem) 55vw, 100vw"
                />
              </div>
            </div>
            <ul className="benefits__list">
              {BENEFITS.map((b) => (
                <li key={b.title}>
                  <Icon name={b.icon} size={28} />
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </li>
              ))}
            </ul>
            <div className="promo">
              <div className="promo__text">
                <h3>Tú decides cuándo empieza y termina cada promo a tan solo un click</h3>
                <p>2×1, descuentos, combos y happy hour.</p>
              </div>
              <Shot className="promo__visual" desc="Cuenta de ejemplo: 2 Mocochinchi por Bs 16 con la promoción 2×1 aplicada, total Bs 8.">
                <div className="mk-receipt">
                  <p>
                    <span>2 × Mocochinchi</span>
                    <span>Bs 16</span>
                  </p>
                  <p className="mk-receipt__promo">
                    <span>
                      <Icon name="sell" size={16} />
                      2×1 aplicado
                    </span>
                    <span>−Bs 8</span>
                  </p>
                  <p className="mk-receipt__total">
                    <span>Total</span>
                    <span>Bs 8</span>
                  </p>
                </div>
              </Shot>
            </div>
          </div>
        </section>

        {/* 6. Un sistema, cuatro pantallas */}
        <section className="band band--plum screens-band" aria-labelledby="screens-title">
          <BowlCurve />
          <div className="container band__inner">
            <h2 id="screens-title">Un sistema, cuatro pantallas</h2>
            <ScreensTabs
              screens={SCREENS}
              initial={0}
              chevron={<Icon name="keyboard_arrow_down" size={24} className="screens__chev" />}
              icons={SCREEN_ICONS.map((n) => (
                <Icon key={n} name={n} size={20} />
              ))}
              visuals={[
                <Shot key="m" className="screens__shot screens__shot--pair" desc="Menú QR en el celular del cliente de la Mesa 4: buscador, aviso de 2×1 en Mocochinchi, los cuatro platos con su precio en Bs y el Pique Macho agregado; al lado, la pantalla Estado del pedido con los pasos Recibido, Preparando, Listo y Entregado, y el total de la mesa, Bs 45,00.">
                  <div className="mq-pair">
                    {/* cada celular con su propio tilt */}
                    <div className="tilt">
                      <MenuQrScreen />
                    </div>
                    <div className="tilt">
                      <OrderStatusScreen />
                    </div>
                  </div>
                </Shot>,
                <Shot key="w" className="tilt screens__shot screens__shot--phone" desc="App del mesero: aviso de cocina de que la Mesa 4 está lista para entregar, filtros de mesas y el mapa del salón con nueve mesas, cada una con su estado escrito: libre, ocupada, nuevo, listo o cuenta.">
                  <WaiterTablesScreen />
                </Shot>,
                <Shot key="k" className="tilt screens__shot" desc="Pantalla de cocina con el filtro de estación en Cocina y las columnas Nuevos, En preparación y Listos para entregar: la comanda de la Mesa 4 con la alergia al maní resaltada, una comanda atrasada con un plato ya listo y otra en el mostrador con el mesero avisado.">
                  <KdsScreen />
                </Shot>,
                <Shot key="a" className="tilt screens__shot" desc="Administración en escritorio, sección Menú y catálogo: los cuatro platos con su categoría y precio en Bs, la promoción 2×1 en Mocochinchi activa y el panel Editar plato del Pique Macho con su precio base de Bs 45,00, la estación Cocina y los ingredientes que el cliente puede quitar: locoto, cebolla y tomate.">
                  <AdminScreen />
                </Shot>,
              ]}
            />
          </div>
        </section>

        {/* 7. Diseñado para que tus clientes vuelvan */}
        <section className="section vuelven" aria-labelledby="vuelven-title">
          <div className="container">
            <Story
              compact
              headingId="vuelven-title"
              heading="Diseñado para que tus clientes vuelvan"
              photos={VUELVEN_PHOTOS}
              items={VUELVEN.map((v) => ({ title: v.title, text: v.text, photo: v.photo, icon: <Icon name={v.icon} size={32} /> }))}
            />
          </div>
        </section>

        {/* 8. Equipos */}
        <section id="equipos" className="section gear" aria-labelledby="gear-title">
          <div className="container gear__grid">
            <div className="gear__intro">
              <h2 id="gear-title">Sin comprar equipos especiales.</h2>
              <p className="gear__lede">Sirvo funciona con equipos comunes.</p>
              <figure className="gear__photo">
                <Image
                  src="/photos/equipos-cocina.webp"
                  alt="Un cocinero sirve un plato mientras, en la pared de la cocina, una TV muestra la pantalla de Sirvo con las comandas nuevas, en preparación y listas para entregar."
                  width={1672}
                  height={941}
                  sizes="(min-width: 60rem) 40vw, 100vw"
                />
                {/* el sticker que reciben las mesas, "pegado" sobre la foto */}
                <div className="gear-sticker" aria-hidden="true">
                  <LogoMark size={40} />
                  <strong>Escanea y pide</strong>
                  <span className="gear-sticker__icons">
                    <Icon name="qr_code_scanner" size={18} />
                    <Icon name="nfc" size={18} />
                  </span>
                </div>
              </figure>
              <WhatsAppCta location="equipos">Agenda una demo por WhatsApp</WhatsAppCta>
              <p className="hero__micro">Te respondemos por WhatsApp. Sin compromiso.</p>
            </div>
            {/* La comanda de tu local: los 4 requisitos como un pedido ya completo */}
            <div className="gear-ticket">
              <div className="gear-ticket__head">
                <strong>Pedido: equipos</strong>
                <span className="gear-ticket__pill">Tu local</span>
              </div>
              <ol className="gear-ticket__list" data-complete>
                {GEAR.map((g) => (
                  <li key={g.title} className="gear-ticket__line">
                    <span className="gear-ticket__check" aria-hidden="true" />
                    <span className="gear-ticket__icon">
                      <Icon name={g.icon} size={24} />
                    </span>
                    <div>
                      <h3>{g.title}</h3>
                      <p>{g.text}</p>
                    </div>
                    {g.badge && (
                      <span className="gear__badge">
                        <Icon name="check_circle" size={16} />
                        {g.badge}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
              <div className="gear-ticket__foot">
                <strong>Listo para empezar</strong>
                <Steam className="gear-ticket__steam" />
              </div>
            </div>
          </div>
        </section>

        {/* 10. Preguntas */}
        <section id="preguntas" className="section faq" aria-labelledby="faq-title">
          <div className="container faq__grid">
            <h2 id="faq-title">Preguntas frecuentes</h2>
            <div className="faq__list">
              {FAQ.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>
                    {f.q}
                    <Icon name="keyboard_arrow_down" size={24} />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 11. CTA final */}
        <section className="band band--plum final" aria-labelledby="final-title">
          <BowlCurve />
          <div className="container band__inner final__inner">
            <Steam className="final__steam" />
            <h2 id="final-title">Mira Sirvo funcionando con tu propio menú.</h2>
            <div className="final__actions">
              <WhatsAppCta location="final">Agenda una demo por WhatsApp</WhatsAppCta>
              <DemoCta location="final" variant="on-plum">
                Prueba el menú como cliente
              </DemoCta>
            </div>
          </div>
        </section>
      </main>

      {/* 12. Footer */}
      <footer id="contacto" className="site-footer">
        <div className="container site-footer__grid">
          <Logo layout="stack" plate width={112} />
          <ul className="site-footer__contact">
            <li>
              <Icon name="whatsapp" size={20} />
              WhatsApp: {whatsappDisplay()}
            </li>
            <li>
              <Icon name="mail" size={20} />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
          </ul>
          <ul className="site-footer__cities" aria-label="Ciudades">
            <li>Cochabamba</li>
            <li>Santa Cruz</li>
            <li>La Paz</li>
          </ul>
          <ul className="site-footer__legal">
            <li>
              <Link href="/privacidad">Política de privacidad</Link>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                Instagram: @sirvo.bo
              </a>
            </li>
            <li className="site-footer__note">Imágenes ilustrativas.</li>
          </ul>
        </div>
      </footer>

      {/* Barra fija en móvil, visible después del hero */}
      <div className="mobile-bar" data-mobile-bar>
        <WhatsAppCta location="barra-movil">Agenda una demo por WhatsApp</WhatsAppCta>
      </div>
      <ClientEffects />
    </>
  );
}
