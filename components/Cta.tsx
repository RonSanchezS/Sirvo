import { Icon } from "./Icon";
import { demoHref, hasDemo, hasWhatsapp, whatsappHref, DEMO_PLACEHOLDER, WHATSAPP_PLACEHOLDER, type CtaLocation } from "@/lib/site";

type Variant = "primary" | "quiet" | "on-plum";

// Los clics se miden en ClientEffects con un listener delegado (data-cta + data-location).
export function WhatsAppCta({ location, children, variant = "primary", className = "" }: { location: CtaLocation; children: React.ReactNode; variant?: Variant; className?: string }) {
  return (
    <a
      className={`btn btn--${variant} ${className}`.trim()}
      href={whatsappHref(location)}
      data-cta="whatsapp"
      data-location={location}
      {...(hasWhatsapp ? { target: "_blank", rel: "noopener noreferrer" } : { "data-pending": WHATSAPP_PLACEHOLDER, title: WHATSAPP_PLACEHOLDER })}
    >
      <Icon name="whatsapp" size={20} />
      <span>{children}</span>
    </a>
  );
}

export function DemoCta({ location, children, variant = "quiet", className = "" }: { location: CtaLocation; children: React.ReactNode; variant?: Variant; className?: string }) {
  return (
    <a
      className={`btn btn--${variant} ${className}`.trim()}
      href={demoHref()}
      data-cta="demo"
      data-location={location}
      {...(hasDemo ? { target: "_blank", rel: "noopener noreferrer" } : { "data-pending": DEMO_PLACEHOLDER, title: DEMO_PLACEHOLDER })}
    >
      <Icon name="qr_code_scanner" size={20} />
      <span>{children}</span>
    </a>
  );
}
