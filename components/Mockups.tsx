import { Icon, type IconName } from "./Icon";
import { Steam } from "./Steam";
import { HeroDeck } from "./HeroDeck";

// Mockups de producto construidos en HTML/CSS a partir de las pantallas reales de Sirvo (proyecto de Stitch),
// con la paleta de la landing. Todos son decorativos (aria-hidden) y van dentro de una <figure> con su descripción.
// Medidas en em: cada pantalla toma su tamaño de letra del ancho de su marco (cqi), así escala como una imagen.
// Datos de ejemplo, siempre bajo "Restaurante de demostración". El pedido de la Mesa 4 es 1 Pique Macho (Bs 45).

const DEMO = "Restaurante de demostración";

export const MENU = [
  { name: "Silpancho Cochabambino", price: 38, tag: "Popular" },
  { name: "Pique Macho", price: 45, tag: "Especialidad" },
  { name: "Sopa de Maní", price: 22, tag: "Entrada caliente" },
  { name: "Mocochinchi", price: 8, tag: "2×1" },
];
const PICKED = "Pique Macho";

function Shot({ desc, className, children }: { desc: string; className?: string; children: React.ReactNode }) {
  return (
    <figure className={className ? `shot ${className}` : "shot"} data-slot="producto" data-kind="product">
      <div aria-hidden="true" className="shot__art">
        {children}
      </div>
      <figcaption className="visually-hidden">{desc}</figcaption>
    </figure>
  );
}

function Phone({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div className="mk-phone">
      <div className={`mk-screen ${className}`}>{children}</div>
    </div>
  );
}

/* ---------- Hero: KDS + celular del cliente ---------- */

type HeroTicketData = { table: number; time: string; items: string[]; note?: string; ready?: boolean; fresh?: boolean };

const HERO_COLS: { title: string; icon: IconName; tickets: HeroTicketData[] }[] = [
  {
    title: "Nuevos",
    icon: "receipt",
    tickets: [
      { table: 4, time: "00:12", items: ["1× Pique macho"], note: "Sin locoto", fresh: true },
      { table: 2, time: "01:05", items: ["2× Mocochinchi"] },
    ],
  },
  {
    title: "En preparación",
    icon: "skillet",
    tickets: [
      { table: 7, time: "06:40", items: ["1× Silpancho cochabambino", "1× Sopa de maní"] },
      { table: 1, time: "08:15", items: ["2× Silpancho cochabambino"] },
    ],
  },
  { title: "Listos", icon: "check_circle", tickets: [{ table: 3, time: "11:02", items: ["2× Sopa de maní"], ready: true }] },
];

function HeroTicket({ t }: { t: HeroTicketData }) {
  return (
    <div className={t.fresh ? "hk-ticket is-new is-fresh" : "hk-ticket"}>
      <p className="hk-ticket__head">
        <strong>
          Mesa {t.table}
          {t.fresh && <Steam className="hk-ticket__steam" />}
        </strong>
        <span className="hk-timer">
          <Icon name="timer" size={12} />
          {t.time}
        </span>
      </p>
      {t.items.map((i) => (
        <p key={i}>{i}</p>
      ))}
      {t.note && (
        <p className="hk-note">
          <Icon name="warning" size={12} />
          {t.note}
        </p>
      )}
      {t.ready && (
        <p className="hk-ready">
          <Icon name="check_circle" size={12} />
          Listo para entregar
        </p>
      )}
    </div>
  );
}

function HeroKds() {
  return (
    <div className="mk-tv hk-tv">
      <div className="mk-screen hk-kds">
        <div className="hk-bar">
          <span className="hk-bar__name">
            <Icon name="soup_kitchen" size={16} />
            Cocina<span className="hk-demo"> · {DEMO}</span>
          </span>
          <span className="hk-live">
            <Icon name="check_circle" size={12} />
            En vivo
          </span>
        </div>
        <div className="hk-cols">
          {HERO_COLS.map((c) => (
            <div key={c.title} className="hk-col">
              <p className="hk-col__head">
                <Icon name={c.icon} size={14} />
                {c.title}
                <span className="hk-count">{c.tickets.length}</span>
              </p>
              {c.tickets.map((t) => (
                <HeroTicket key={t.table} t={t} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroPhone() {
  return (
    <div className="mk-phone hk-phone">
      <div className="mk-screen hp">
        <span className="hp-notch" />
        <p className="hp-demo">{DEMO}</p>
        <p className="hp-title">
          <strong>Mesa 4</strong>
          <span className="hp-you">
            <Icon name="check_circle" size={12} />
            Tú pides
          </span>
        </p>
        <p className="hp-tabs">
          <span className="is-on">Platos</span>
          <span>Bebidas</span>
          <span>Promos</span>
        </p>
        <ul className="hp-list">
          {MENU.map((d) => {
            const picked = d.name === PICKED;
            return (
              <li key={d.name} className={picked ? "is-picked" : undefined}>
                <span className="hp-thumb">
                  <Icon name="restaurant_menu" size={20} />
                </span>
                <span className="hp-name">
                  {d.name}
                  <span className="hp-price">
                    Bs {d.price}
                    {picked && <span className="hp-mod">Sin locoto</span>}
                  </span>
                </span>
                <span className="hp-add">{picked ? "1" : <Icon name="add" size={16} />}</span>
              </li>
            );
          })}
        </ul>
        <p className="hp-send">
          <span>Enviar pedido · 1</span>
          <span className="hp-send__total">Bs 45</span>
        </p>
      </div>
    </div>
  );
}

// Mismo instante que el KDS: la Mesa 4 acaba de pedir y la Mesa 3 ya está lista para entregar.
const HERO_TABLES: TableRow[] = [
  { n: 1, s: "Ocupada", meta: "En cocina" },
  { n: 2, s: "Nuevo", meta: "2 ítems" },
  { n: 3, s: "Listo", meta: "Sopa de maní" },
  { n: 4, s: "Nuevo", meta: "Pique Macho" },
  { n: 5, s: "Libre" },
  { n: 6, s: "Cuenta", meta: "Bs 60" },
  { n: 7, s: "Ocupada", meta: "En cocina" },
  { n: 8, s: "Libre" },
  { n: 9, s: "Libre" },
];

// El orden del arreglo es el apilado inicial: el celular del cliente queda al frente, como antes.
export function HeroShot() {
  return (
    <HeroDeck
      desc="Ejemplo de Sirvo en un restaurante de demostración, como un mazo de tres pantallas: la cocina en vivo recibe el pedido de la Mesa 4 en la columna Nuevos con el aviso Sin locoto resaltado; la app del mesero avisa que la Mesa 3 está lista para entregar y muestra el mapa de mesas; y el celular del cliente muestra el menú QR de la Mesa 4 con un Pique Macho sin locoto listo para enviar por Bs 45. Cada pantalla se puede traer al frente."
      cards={[
        { id: "kds", label: "Traer al frente la pantalla de cocina", art: <HeroKds /> },
        {
          id: "waiter",
          label: "Traer al frente la app del mesero",
          art: <WaiterTablesScreen tables={HERO_TABLES} alert={{ table: 3, items: "2× Sopa de maní" }} />,
        },
        { id: "menu", label: "Traer al frente el menú del cliente", art: <HeroPhone /> },
      ]}
    />
  );
}

/* ---------- Menú QR (Stitch: Menú digital, Revisar pedido, Estado del pedido) ---------- */

function MenuTop() {
  return (
    <div className="mq-top">
      <span className="mq-avatar">
        <Icon name="restaurant" size={16} />
      </span>
      <span className="mq-place">
        <strong>{DEMO}</strong>
        <span className="mq-table">
          <Icon name="table_restaurant" size={12} />
          Mesa 4
        </span>
      </span>
      <span className="mq-call">
        <Icon name="notifications_active" size={14} />
        Mesero
      </span>
    </div>
  );
}

export function MenuQrScreen() {
  return (
    <Phone className="mq">
      <MenuTop />
      <p className="mq-search">
        <Icon name="search" size={14} />
        Buscar plato o bebida
      </p>
      <p className="mq-banner">
        <Icon name="sell" size={14} />
        2×1 en Mocochinchi hasta el domingo
      </p>
      <ul className="mq-list">
        {MENU.map((d) => {
          const picked = d.name === PICKED;
          return (
            <li key={d.name} className={picked ? "is-picked" : undefined}>
              <span className="mq-dish">
                <span className={d.tag === "2×1" ? "mq-tag mq-tag--promo" : "mq-tag"}>
                  {d.tag === "2×1" && <Icon name="sell" size={10} />}
                  {d.tag}
                </span>
                <strong>{d.name}</strong>
                {picked && <span className="mq-mod">Sin locoto</span>}
                <span className="mq-price">Bs {d.price}</span>
              </span>
              <span className="mq-img">
                <Icon name="restaurant_menu" size={24} />
                <span className="mq-add">{picked ? "1" : <Icon name="add" size={14} />}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mq-cart">
        <span className="mq-cart__icon">
          <Icon name="receipt_long" size={14} />
        </span>
        <span className="mq-cart__label">Ver pedido (1)</span>
        <span className="mq-cart__total">Bs 45</span>
      </p>
    </Phone>
  );
}

export function OrderReviewScreen() {
  return (
    <Phone className="mq mq--review">
      <p className="mq-head">
        <strong>Tu pedido</strong>
        <span className="mq-chip">
          <Icon name="table_restaurant" size={12} />
          Mesa 4
        </span>
      </p>
      <p className="mq-more">
        <Icon name="add" size={14} />
        Agregar más
      </p>
      <div className="mq-card">
        <p className="mq-card__name">
          <strong>Pique Macho</strong>
          <span className="mq-img mq-img--sm">
            <Icon name="restaurant_menu" size={18} />
          </span>
        </p>
        <p className="mq-card__notes">Sin locoto. Alergia: maní</p>
        <p className="mq-card__row">
          <span className="mq-step">
            <Icon name="remove" size={12} />
            <b>1</b>
            <Icon name="add" size={12} />
          </span>
          <span className="mq-money">Bs 45,00</span>
        </p>
      </div>
      <div className="mq-card">
        <p className="mq-line">
          <span>Subtotal</span>
          <span>Bs 45,00</span>
        </p>
        <p className="mq-line mq-line--total">
          <span>Total estimado</span>
          <span>Bs 45,00</span>
        </p>
      </div>
      <p className="mq-nit">
        <Icon name="receipt_long" size={14} />
        Datos para factura (NIT)
        <Icon name="keyboard_arrow_down" size={14} />
      </p>
      <p className="mq-hint">
        <Icon name="payments" size={14} />
        Pagas al final, en efectivo o con QR.
      </p>
      <p className="mq-cta">
        <Icon name="restaurant" size={14} />
        Enviar pedido a cocina
      </p>
    </Phone>
  );
}

const PROGRESS: { label: string; time: string; icon: IconName; state: "done" | "now" | "next" }[] = [
  { label: "Recibido", time: "13:42", icon: "check_circle", state: "done" },
  { label: "Preparando", time: "Ahora", icon: "skillet", state: "now" },
  { label: "Listo", time: "~13:58", icon: "room_service", state: "next" },
  { label: "Entregado", time: "~14:02", icon: "table_restaurant", state: "next" },
];

export function OrderStatusScreen() {
  return (
    <Phone className="mq mq--status">
      <p className="mq-head">
        <strong>Estado del pedido</strong>
        <span className="mq-chip">Mesa 4</span>
      </p>
      <div className="mq-card">
        <p className="mq-small">Pedido activo</p>
        <p className="mq-order">#A-042</p>
        <p className="mq-eta">
          <Icon name="schedule" size={16} />
          <span>
            <span className="mq-small">Tiempo estimado</span>
            <strong>15 a 20 min</strong>
          </span>
        </p>
      </div>
      <div className="mq-card">
        <p className="mq-card__title">Progreso del pedido</p>
        <ol className="mq-steps">
          {PROGRESS.map((s) => (
            <li key={s.label} data-state={s.state}>
              <span className="mq-steps__dot">
                <Icon name={s.icon} size={12} />
              </span>
              <strong>{s.label}</strong>
              <span className="mq-steps__time">{s.time}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="mq-card">
        <p className="mq-line">
          <span>1× Pique Macho</span>
          <span>Bs 45,00</span>
        </p>
        <p className="mq-line mq-line--total">
          <span>Total de la mesa</span>
          <span>Bs 45,00</span>
        </p>
      </div>
      <p className="mq-cta">
        <Icon name="add" size={14} />
        Agregar más platos
      </p>
      <p className="mq-cta mq-cta--quiet">
        <Icon name="receipt_long" size={14} />
        Pedir la cuenta
      </p>
    </Phone>
  );
}

/* ---------- Cocina, KDS (Stitch: KDS Cocina v2) ---------- */

type KdsItem = { qty: number; name: string; done?: boolean };

function KdsHead({ table, code, time, late, sub, steam }: { table: number; code: string; time: string; late?: boolean; sub: React.ReactNode; steam?: boolean }) {
  return (
    <div className="kd-ticket__head">
      <span className="kd-table">
        Mesa <b>{table}</b>
        {steam && <Steam className="kd-steam" />}
      </span>
      <span className="kd-code">
        <strong>{code}</strong>
        <span className="kd-code__sub">{sub}</span>
      </span>
      <span className={late ? "kd-timer is-late" : "kd-timer"}>
        <Icon name="timer" size={12} />
        {time}
        {late && <b>+2 min</b>}
      </span>
    </div>
  );
}

export function KdsTicket({ steam = false }: { steam?: boolean }) {
  return (
    <div className="kd-ticket kd-ticket--new">
      <KdsHead
        table={4}
        code="#A-042"
        time="00:40"
        steam={steam}
        sub={
          <>
            <Icon name="qr_code_2" size={10} />
            Pedido QR
          </>
        }
      />
      <div className="kd-ticket__body">
        <div className="kd-dish">
          <p className="kd-dish__name">
            <b>1×</b> Pique Macho
          </p>
          <p className="kd-allergy">
            <Icon name="warning" size={14} />
            Alergia: maní
          </p>
          <p className="kd-mods">
            <span>Sin locoto</span>
          </p>
        </div>
        <p className="kd-action">
          <Icon name="skillet" size={14} />
          Empezar preparación
        </p>
      </div>
    </div>
  );
}

function KdsPrepTicket({ table, code, time, waiter, items, late }: { table: number; code: string; time: string; waiter: string; items: KdsItem[]; late?: boolean }) {
  const done = items.filter((i) => i.done).length;
  return (
    <div className={late ? "kd-ticket kd-ticket--late" : "kd-ticket"}>
      <KdsHead table={table} code={code} time={time} late={late} sub={waiter} />
      <div className="kd-ticket__body">
        <p className="kd-progress">
          Platos de la orden
          <b>
            {done} de {items.length} listos
          </b>
        </p>
        {items.map((i) => (
          <p key={i.name} className={i.done ? "kd-item is-done" : "kd-item"}>
            <span>
              <b>{i.qty}×</b> {i.name}
            </span>
            {i.done ? (
              <span className="kd-item__ok">
                <Icon name="check_circle" size={12} />
                Listo
              </span>
            ) : (
              <span className="kd-item__btn">
                <Icon name="check_circle" size={12} />
                Listo
              </span>
            )}
          </p>
        ))}
      </div>
    </div>
  );
}

function KdsReadyTicket() {
  return (
    <div className="kd-ticket kd-ticket--ready">
      <KdsHead table={7} code="#A-037" time="04:00" sub="En mostrador" />
      <div className="kd-ticket__body">
        <p className="kd-called">
          <Icon name="notifications_active" size={12} />
          Mesero avisado hace 1 min
        </p>
        {["Silpancho Cochabambino", "Sopa de Maní"].map((n) => (
          <p key={n} className="kd-item is-ready">
            <span>
              <b>1×</b> {n}
            </span>
            <Icon name="check_circle" size={14} />
          </p>
        ))}
        <p className="kd-actions">
          <span className="kd-actions__main">
            <Icon name="notifications_active" size={12} />
            Volver a avisar
          </span>
          <span>Entregado</span>
        </p>
      </div>
    </div>
  );
}

export function KdsScreen() {
  return (
    <div className="mk-tv">
      <div className="mk-screen kd">
        <div className="kd-bar">
          <span className="kd-brand">
            <span className="kd-brand__mark">
              <Icon name="soup_kitchen" size={16} />
            </span>
            Cocina
          </span>
          <span className="kd-seg">
            <span>Todas</span>
            <span className="is-on">Cocina</span>
            <span>
              Barra <b>1</b>
            </span>
          </span>
          <span className="kd-clock">
            <Icon name="schedule" size={14} />
            13:42
          </span>
          <span className="kd-ok">
            <Icon name="check_circle" size={14} />
            Sistema OK
          </span>
        </div>
        <div className="kd-cols">
          <div className="kd-col">
            <p className="kd-col__head">
              Nuevos
              <span className="kd-count">1</span>
            </p>
            <KdsTicket />
          </div>
          <div className="kd-col">
            <p className="kd-col__head">
              En preparación
              <span className="kd-count">2</span>
            </p>
            <KdsPrepTicket
              table={2}
              code="#A-039"
              time="17:20"
              late
              waiter="Mesero: Luis"
              items={[
                { qty: 1, name: "Sopa de Maní", done: true },
                { qty: 1, name: "Silpancho Cochabambino" },
              ]}
            />
            <KdsPrepTicket table={9} code="#A-041" time="08:10" waiter="Pedido QR" items={[{ qty: 2, name: "Silpancho Cochabambino" }]} />
          </div>
          <div className="kd-col">
            <p className="kd-col__head">
              Listos para entregar
              <span className="kd-count kd-count--ok">1</span>
            </p>
            <KdsReadyTicket />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- App Mesero (Stitch: Gestión de mesas, Pedidos listos, Detalle de mesa) ---------- */

type TableState = "Libre" | "Ocupada" | "Nuevo" | "Listo" | "Cuenta";
type TableRow = { n: number; s: TableState; meta?: string };
const TABLES: TableRow[] = [
  { n: 1, s: "Libre" },
  { n: 2, s: "Ocupada", meta: "2 pers., 35 min" },
  { n: 3, s: "Nuevo", meta: "2 ítems" },
  { n: 4, s: "Listo", meta: "Pique Macho" },
  { n: 5, s: "Cuenta", meta: "Bs 60" },
  { n: 6, s: "Libre" },
  { n: 7, s: "Ocupada", meta: "4 pers., 15 min" },
  { n: 8, s: "Libre" },
  { n: 9, s: "Nuevo", meta: "1 ítem" },
];
const TABLE_ICON: Record<TableState, IconName> = {
  Libre: "table_restaurant",
  Ocupada: "restaurant",
  Nuevo: "receipt",
  Listo: "check_circle",
  Cuenta: "payments",
};

function WaiterTop({ title }: { title: string }) {
  return (
    <div className="mw-top">
      <span className="mw-avatar">
        <Icon name="room_service" size={16} />
      </span>
      <span className="mw-who">
        <strong>{title}</strong>
        <span className="mw-shift">
          <Icon name="check_circle" size={10} />
          En turno
        </span>
      </span>
      <span className="mw-bell">
        <Icon name="notifications_active" size={16} />
        <b>1</b>
      </span>
    </div>
  );
}

export function WaiterTablesScreen({
  tables = TABLES,
  alert = { table: 4, items: "1× Pique Macho, sin locoto" },
}: { tables?: TableRow[]; alert?: { table: number; items: string } }) {
  const count = (s: TableState) => tables.filter((t) => t.s === s).length;
  return (
    <Phone className="mw">
      <WaiterTop title="Salón" />
      <div className="mw-alert">
        <p className="mw-alert__kicker">
          <Icon name="notifications_active" size={12} />
          Aviso de cocina
        </p>
        <p className="mw-alert__title">Mesa {alert.table} lista para entregar</p>
        <p>{alert.items}</p>
        <p className="mw-alert__btn">
          <Icon name="check_circle" size={12} />
          Entregar en Mesa {alert.table}
        </p>
      </div>
      <p className="mw-chips">
        <span className="is-on">
          Todas <b>{tables.length}</b>
        </span>
        <span>
          Libres <b>{count("Libre")}</b>
        </span>
        <span>
          Ocupadas <b>{count("Ocupada")}</b>
        </span>
        <span>
          Nuevos <b>{count("Nuevo")}</b>
        </span>
      </p>
      <p className="mw-section">
        <strong>Mapa de salón</strong>
        <span className="mw-meta">Turno almuerzo</span>
      </p>
      <ul className="mw-map">
        {tables.map((t) => (
          <li key={t.n} data-state={t.s}>
            <span className="mw-map__n">
              M{t.n}
              <Icon name={TABLE_ICON[t.s]} size={12} />
            </span>
            <span className="mw-map__s">{t.s}</span>
            {t.meta && <span className="mw-map__meta">{t.meta}</span>}
          </li>
        ))}
      </ul>
      <p className="mw-nav">
        <span className="is-on">
          <Icon name="table_restaurant" size={16} />
          Mesas
        </span>
        <span>
          <Icon name="room_service" size={16} />
          Listos
        </span>
        <span>
          <Icon name="schedule" size={16} />
          Historial
        </span>
      </p>
    </Phone>
  );
}

export function WaiterTableScreen() {
  return (
    <Phone className="mw mw--detail">
      <p className="mq-head">
        <strong>Mesa 4</strong>
        <span className="mw-meta">2 personas, 18 min</span>
      </p>
      <p className="mw-section">
        <strong>
          <Icon name="notifications_active" size={14} />
          Listo para entregar
        </strong>
      </p>
      <div className="mw-ready">
        <p className="mw-ready__when">
          <Icon name="check_circle" size={12} />
          Listo hace 1 min
        </p>
        <strong>Pique Macho</strong>
        <p className="mw-ready__note">Sin locoto</p>
        <p className="mw-ready__price">Bs 45,00</p>
        <p className="mw-ready__btn">
          <Icon name="check_circle" size={12} />
          Marcar entregado
        </p>
      </div>
      <div className="mq-card">
        <p className="mq-line">
          <span>Consumo total</span>
          <span>Bs 45,00</span>
        </p>
        <p className="mq-line mq-line--total">
          <span>Por cobrar</span>
          <span>Bs 45,00</span>
        </p>
      </div>
      <p className="mw-section">
        <strong>Cobrar con</strong>
      </p>
      <p className="mw-pay">
        <span className="is-on">
          <Icon name="payments" size={14} />
          Efectivo
        </span>
        <span>
          <Icon name="qr_code_2" size={14} />
          QR Simple
        </span>
      </p>
    </Phone>
  );
}

/* ---------- Administración (Stitch: Menú y catálogo, Promociones y descuentos) ---------- */

const CATALOG = [
  { name: "Silpancho Cochabambino", cat: "Platos fuertes", price: "38,00" },
  { name: "Pique Macho", cat: "Platos fuertes", price: "45,00" },
  { name: "Sopa de Maní", cat: "Sopas y entradas", price: "22,00" },
  { name: "Mocochinchi", cat: "Bebidas", price: "8,00", promo: true },
];
const ADMIN_NAV: [IconName, string][] = [
  ["table_restaurant", "Mesas"],
  ["restaurant_menu", "Menú"],
  ["soup_kitchen", "Cocina (KDS)"],
  ["sell", "Promociones"],
  ["monitoring", "Ventas y reportes"],
];

export function AdminScreen() {
  return (
    <div className="mk-desk">
      <div className="mk-screen ad">
        <div className="ad-side">
          <p className="ad-brand">
            <strong>Sirvo</strong>
            <span className="ad-brand__sub">Administración</span>
          </p>
          {ADMIN_NAV.map(([icon, label]) => (
            <p key={label} className={label === "Menú" ? "ad-nav is-on" : "ad-nav"}>
              <Icon name={icon} size={14} />
              {label}
            </p>
          ))}
        </div>
        <div className="ad-main">
          <p className="ad-head">
            <span>
              <strong className="ad-title">Menú y catálogo</strong>
              <span className="ad-sub">{DEMO}, 4 platos</span>
            </span>
            <span className="ad-new">
              <Icon name="add" size={12} />
              Nuevo plato
            </span>
          </p>
          <p className="ad-promo">
            <span className="ad-promo__icon">
              <Icon name="sell" size={14} />
            </span>
            <span>
              <strong>2×1 en Mocochinchi</strong>
              <span>Promoción automática en el menú QR</span>
            </span>
            <span className="ad-on">
              <Icon name="check_circle" size={10} />
              Activa
            </span>
          </p>
          <ul className="ad-list">
            {CATALOG.map((d) => (
              <li key={d.name} className={d.name === PICKED ? "is-on" : undefined}>
                <span className="ad-thumb">
                  <Icon name="restaurant_menu" size={14} />
                </span>
                <span className="ad-dish">
                  <strong>{d.name}</strong>
                  <span className="ad-tags">
                    <span>{d.cat}</span>
                    {d.promo && <span className="ad-tags__promo">2×1</span>}
                  </span>
                </span>
                <span className="ad-price">Bs {d.price}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="ad-drawer">
          <p className="ad-kicker">Edición rápida</p>
          <p className="ad-drawer__title">Editar plato: Pique Macho</p>
          <p className="ad-label">Precio base</p>
          <p className="ad-field ad-field--price">Bs 45,00</p>
          <p className="ad-label">Estación</p>
          <p className="ad-seg">
            <span className="is-on">Cocina</span>
            <span>Barra</span>
          </p>
          <p className="ad-label">Ingredientes que el cliente puede quitar</p>
          <p className="ad-pills">
            <span>
              Locoto <Icon name="close" size={10} />
            </span>
            <span>
              Cebolla <Icon name="close" size={10} />
            </span>
            <span>
              Tomate <Icon name="close" size={10} />
            </span>
          </p>
          <p className="ad-foot">
            <span>Cancelar</span>
            <span className="ad-foot__save">Guardar cambios</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export { Shot };
