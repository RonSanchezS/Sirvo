import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { EMAIL, INSTAGRAM_URL, whatsappDisplay } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad | Sirvo",
  description: "Qué datos recoge el sitio de Sirvo, para qué los usamos y cómo pedir que los borremos.",
  alternates: { canonical: "/privacidad" },
};

// Describe solo este sitio (la página de presentación). La app de Sirvo para restaurantes necesita sus propios términos.
export default function Privacidad() {
  return (
    <main className="legal container">
      <Link href="/" className="legal__home" aria-label="Sirvo, volver al inicio">
        <Logo width={128} />
      </Link>
      <h1>Política de privacidad</h1>
      <p className="legal__updated">Última actualización: 27 de noviembre de 2026</p>

      <h2>Quiénes somos</h2>
      <p>
        Sirvo es un sistema de menú QR y pedidos a cocina para restaurantes, con base en Santa Cruz de la Sierra,
        Bolivia. Esta política explica qué datos recoge este sitio web y qué hacemos con ellos. Para cualquier consulta
        sobre tus datos, escríbenos a <a href={`mailto:${EMAIL}`}>{EMAIL}</a> o por WhatsApp al {whatsappDisplay()}.
      </p>

      <h2>Qué datos recoge este sitio</h2>
      <ul>
        <li>
          <strong>Métricas de uso anónimas.</strong> Usamos Vercel Web Analytics para saber cuántas personas visitan el
          sitio, qué páginas ven, desde qué tipo de dispositivo y navegador, desde qué país aproximado y qué botones de
          contacto tocan. No usa cookies ni nos permite saber quién eres.
        </li>
        <li>
          <strong>Datos técnicos del alojamiento.</strong> El sitio se aloja en Vercel, que procesa datos técnicos como la
          dirección IP para mostrar la página y protegerla de abusos.
        </li>
        <li>
          <strong>Un dato temporal en tu navegador.</strong> Para no repetirte la animación de entrada, el sitio guarda una
          marca en el almacenamiento de la pestaña. No contiene datos personales y se borra al cerrarla.
        </li>
      </ul>
      <p>Este sitio no tiene formularios, no crea cuentas, no usa cookies de publicidad y no vende datos a nadie.</p>

      <h2>Cuando nos escribes</h2>
      <p>
        Si nos contactas por WhatsApp, correo o Instagram, recibimos lo que nos envías: tu nombre, tu número o correo, el
        nombre de tu restaurante y tu mensaje. Lo usamos solo para responderte, cotizar y coordinar una demo. Esos
        servicios pertenecen a Meta y Google, y también aplican sus propias políticas de privacidad.
      </p>

      <h2>Cuánto tiempo guardamos tus datos</h2>
      <p>
        Guardamos tus mensajes mientras sigamos conversando sobre Sirvo. Puedes pedirnos en cualquier momento que los
        borremos y lo haremos, salvo lo que la ley nos obligue a conservar.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedirnos ver, corregir o borrar los datos que tengamos sobre ti. Escríbenos a{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a> y te respondemos.
      </p>

      <h2>Imágenes</h2>
      <p>Las fotos de este sitio son ilustrativas y no muestran restaurantes clientes ni a su personal.</p>

      <h2>Cambios</h2>
      <p>
        Si cambiamos esta política, actualizaremos la fecha de arriba. También puedes seguirnos en{" "}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        .
      </p>

      <p className="legal__back">
        <Link href="/">Volver al inicio</Link>
      </p>
    </main>
  );
}
