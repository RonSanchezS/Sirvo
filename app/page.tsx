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
import { PhotoSlot } from "@/components/PhotoSlot";
import { BowlCurve } from "@/components/BowlCurve";
import { Steam } from "@/components/Steam";
import { Logo } from "@/components/Logo";
import { EMAIL_PLACEHOLDER, whatsappDisplay } from "@/lib/site";

const PROBLEMS = [
  { title: "Pedidos mal anotados", text: "La comanda en papel se lee mal y el plato vuelve a cocina." },
  { title: "Mesas esperando la carta o la cuenta", text: "El cliente levanta la mano y nadie lo ve." },
  { title: "El mesero corriendo entre la mesa y la cocina", text: "Cada pedido es un viaje de ida y vuelta." },
];

const BENEFITS: { icon: IconName; title: string; text: string }[] = [
  { icon: "sync", title: "Las mesas rotan más rápido", text: "El cliente pide apenas se sienta, sin esperar la carta." },
  { icon: "soup_kitchen", title: "El pedido llega a cocina tal como lo pidió el cliente", text: "Sin locoto es sin locoto. Nadie lo pasa a mano." },
  { icon: "room_service", title: "Tus meseros se dedican a atender", text: "Llevan platos y cobran, en vez de anotar." },
  { icon: "desktop_windows", title: "Ves todo en tiempo real", text: "Qué mesa pidió, qué está en cocina y qué falta cobrar." },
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
      "Los pedidos llegan al instante.",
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

const BOLIVIA: { icon: IconName; label: string }[] = [
  { icon: "qr_code_scanner", label: "Piden sin esperar al mesero" },
  { icon: "receipt_long", label: "Su pedido llega a cocina como lo pidieron" },
  { icon: "schedule", label: "Ven en su celular cómo va su plato" },
  { icon: "payments", label: "Pagan como prefieren: efectivo o QR" },
];

const GEAR: { icon: IconName; title: string; text: string }[] = [
  { icon: "tv", title: "Una pantalla para cocina", text: "TV, tablet o PC." },
  { icon: "mobile", title: "Los celulares de tus meseros", text: "Los que ya usan todos los días." },
  { icon: "nfc", title: "Stickers QR/NFC en las mesas", text: "Uno por mesa." },
  { icon: "wifi", title: "Internet", text: "La conexión de tu local." },
];

const FAQ = [
  { q: "¿Cuánto cuesta?", a: "[POR CONFIRMAR]" },
  {
    q: "Mis meseros no saben de tecnología",
    a: "Si usan WhatsApp, pueden usar Sirvo. Ven un mapa de mesas con colores y avisos, y el pedido lo hace el cliente.",
  },
  { q: "¿Y si se cae el internet?", a: "[POR CONFIRMAR]" },
  { q: "¿Necesito comprar equipos?", a: "[POR CONFIRMAR]" },
  { q: "¿Y la facturación?", a: "[POR CONFIRMAR]" },
  { q: "¿Funciona con varias sucursales?", a: "[POR CONFIRMAR]" },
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
              <h1 id="hero-title">Tus clientes piden desde la mesa. La cocina lo recibe al instante.</h1>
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
          <div className="container problem__grid">
            <PhotoSlot
              className="problem__photo"
              file="mesero-libreta.avif"
              label="mesero anotando un pedido a mano en su libreta, en un restaurante de Cochabamba"
              alt="Un mesero anota un pedido a mano en su libreta junto a una mesa"
              sizes="(min-width: 60rem) 40vw, 100vw"
            />
            <div className="problem__body">
              <h2 id="problem-title">¿Recuerdas cuando pasaste por esto?</h2>
              <ul className="problem__list">
                {PROBLEMS.map((p) => (
                  <li key={p.title} className="card">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3b. Gancho: la respuesta al problema */}
        <section className="section hook" aria-labelledby="hook-title">
          <div className="container hook__grid">
            <div className="hook__body">
              <h2 id="hook-title">Que nadie levante la mano para pedir.</h2>
              <p className="hook__lede">Cada mesa tiene su QR. Tu cliente pide cuando tiene hambre, no cuando alguien lo ve.</p>
              <ul className="hook__list">
                <li>Se sienta, escanea y pide.</li>
                <li>No espera a que pase el mesero.</li>
                <li>Si quiere algo más, lo pide desde su celular.</li>
              </ul>
            </div>
            <Shot
              className="hook__visual"
              desc="Atril de mesa de un restaurante de demostración: Mesa 4, con un código QR y la indicación Escanea y pide, o acerca tu celular al símbolo NFC."
            >
              <div className="tent">
                <p className="tent__table">Mesa 4</p>
                <Icon name="qr_code_scanner" size={120} />
                <p className="tent__cta">Escanea y pide</p>
                <p className="tent__nfc">
                  <Icon name="nfc" size={20} />
                  o acerca tu celular
                </p>
              </div>
            </Shot>
          </div>
        </section>

        {/* 4. Cómo funciona */}
        <section id="como-funciona" className="section how" aria-labelledby="how-title">
          <div className="container">
            <h2 id="how-title">Así llega un pedido de la mesa a la cocina</h2>
            <ol className="how__steps">
              <li className="how__step">
                <Shot
                  className="how__visual how__visual--phone"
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
                  className="how__visual how__visual--ticket"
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
                  <h3>Llega al instante a Cocina</h3>
                  <p>La comanda entra a la pantalla con la alergia resaltada.</p>
                  <p className="how__who">
                    <Icon name="skillet" size={20} />
                    Cocina
                  </p>
                </div>
              </li>
              <li className="how__step">
                <Shot
                  className="how__visual how__visual--phone"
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
              <p className="states__lead">Tu cliente ve el estado de su pedido en su celular.</p>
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
            <h2 id="benefits-title">Más mesas atendidas, menos errores.</h2>
            <ul className="benefits__list">
              {BENEFITS.map((b) => (
                <li key={b.title}>
                  <div className="benefits__head">
                    <Icon name={b.icon} size={24} />
                    <h3>{b.title}</h3>
                  </div>
                  <p>{b.text}</p>
                </li>
              ))}
            </ul>
            <div className="promo">
              <div className="promo__text">
                <h3>Promociones que se aplican solas</h3>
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
                    <MenuQrScreen />
                    <OrderStatusScreen />
                  </div>
                </Shot>,
                <Shot key="w" className="screens__shot screens__shot--phone" desc="App del mesero: aviso de cocina de que la Mesa 4 está lista para entregar, filtros de mesas y el mapa del salón con nueve mesas, cada una con su estado escrito: libre, ocupada, nuevo, listo o cuenta.">
                  <WaiterTablesScreen />
                </Shot>,
                <Shot key="k" className="screens__shot" desc="Pantalla de cocina con el filtro de estación en Cocina y las columnas Nuevos, En preparación y Listos para entregar: la comanda de la Mesa 4 con la alergia al maní resaltada, una comanda atrasada con un plato ya listo y otra en el mostrador con el mesero avisado.">
                  <KdsScreen />
                </Shot>,
                <Shot key="a" className="screens__shot" desc="Administración en escritorio, sección Menú y catálogo: los cuatro platos con su categoría y precio en Bs, la promoción 2×1 en Mocochinchi activa y el panel Editar plato del Pique Macho con su precio base de Bs 45,00, la estación Cocina y los ingredientes que el cliente puede quitar: locoto, cebolla y tomate.">
                  <AdminScreen />
                </Shot>,
              ]}
            />
          </div>
        </section>

        {/* 7. Hecho para Bolivia */}
        <section className="section bolivia" aria-labelledby="bolivia-title">
          <div className="container bolivia__grid">
            <div className="bolivia__body">
              <h2 id="bolivia-title">Diseñado para que tus clientes vuelvan</h2>
              <ul className="bolivia__list">
                {BOLIVIA.map((b) => (
                  <li key={b.label}>
                    <Icon name={b.icon} size={32} />
                    {b.label}
                  </li>
                ))}
              </ul>
            </div>
            <PhotoSlot
              className="bolivia__photo"
              file="silpancho.avif"
              label="silpancho cochabambino servido en plato, vista cenital, en un restaurante boliviano"
              alt="Silpancho cochabambino servido en un plato"
              sizes="(min-width: 60rem) 50vw, 100vw"
            />
          </div>
        </section>

        {/* 8. Equipos */}
        <section id="equipos" className="section gear" aria-labelledby="gear-title">
          <div className="container">
            <h2 id="gear-title">Sin comprar equipos especiales.</h2>
            <ul className="gear__list">
              {GEAR.map((g) => (
                <li key={g.title}>
                  <h3>
                    <Icon name={g.icon} size={28} />
                    {g.title}
                  </h3>
                  <p>{g.text}</p>
                </li>
              ))}
            </ul>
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
              {EMAIL_PLACEHOLDER}
            </li>
          </ul>
          <ul className="site-footer__cities" aria-label="Ciudades">
            <li>Cochabamba</li>
            <li>Santa Cruz</li>
            <li>La Paz</li>
          </ul>
          <ul className="site-footer__legal">
            <li>Política de privacidad [ENLACE POR CONFIRMAR]</li>
            <li>Redes sociales [POR CONFIRMAR]</li>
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
