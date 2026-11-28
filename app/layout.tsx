import type { Metadata, Viewport } from "next";
import { Fredoka, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/site";
import { BRAND } from "@/lib/brand";
import { Steam } from "@/components/Steam";
import "./globals.css";

const fredoka = Fredoka({ weight: "600", subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const inter = Inter({ weight: ["400", "600"], subsets: ["latin"], variable: "--font-inter", display: "swap" });

const title = "Sirvo | Menú QR y pedidos a cocina para restaurantes en Bolivia";
const description =
  "Menú QR para restaurantes en Bolivia. Tu cliente pide desde su celular, la cocina lo ve en pantalla y el mesero se dedica a atender y cobrar.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, locale: "es_BO", type: "website", siteName: "Sirvo", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: BRAND.bg };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-BO" className={`${fredoka.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que hay JavaScript antes de pintar: la barra móvil solo se oculta si el script puede mostrarla. */}
        {/* La intro se ve una vez por sesión, solo en la portada y no en enlaces con ancla (#preguntas...); se decide antes de pintar para que no parpadee. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'var d=document.documentElement;d.classList.add("js");try{if(sessionStorage.getItem("sirvo-intro")||location.hash||location.pathname!=="/")d.classList.add("no-intro");else sessionStorage.setItem("sirvo-intro","1")}catch(e){}',
          }}
        />
      </head>
      <body>
        {/* Pantalla de entrada: solo CSS (aparece, se tacha, sube). Decorativa: el contenido real es la página. */}
        <div className="intro" aria-hidden="true">
          <Steam />
          <p className="intro__lead">Se acabó el</p>
          <p className="intro__quote" data-text="“¿Nos puede atender, por favor?”">
            <span>“¿Nos puede atender, por favor?”</span>
          </p>
        </div>
        {children}
        {/* El script de Vercel Analytics solo existe desplegado en Vercel; en local daría un 404 en consola. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
