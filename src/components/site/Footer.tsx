import { legacyServiceLink } from "@/lib/services";
import { Link } from "@tanstack/react-router";
import logoDark from "@/assets/fraxler-logo-header.png";
import { CONTACT, SOLUTIONS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <img src={logoDark} alt="Fraxler" width={1920} height={663} loading="lazy" className="-ml-3 h-14 w-auto" />
          <p className="mt-4 max-w-xs text-navy-muted">Tecnología que impulsa tu negocio.</p>
          <p className="mt-6 text-sm text-navy-muted">{CONTACT.city}</p>
        </div>
        <FooterCol title="Soluciones">
          {SOLUTIONS.slice(0, 5).map((s) => (
            <Link key={s.slug} {...legacyServiceLink(s.slug)} className="hover:text-navy-foreground">{s.title}</Link>
          ))}
        </FooterCol>
        <FooterCol title="Empresa">
          <Link to="/nosotros" className="hover:text-navy-foreground">Nosotros</Link>
          <Link to="/proyectos" className="hover:text-navy-foreground">Proyectos</Link>
          <Link to="/servicios" className="hover:text-navy-foreground">Servicios</Link>
        </FooterCol>
        <FooterCol title="Contacto">
          <a href={`tel:+${CONTACT.phoneRaw}`} className="hover:text-navy-foreground">{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-navy-foreground">{CONTACT.email}</a>
          <div className="mt-2 flex gap-4">
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Fraxler (abre en una pestaña nueva)" className="hover:text-navy-foreground">Instagram</a>
          </div>
        </FooterCol>
      </div>
      <div className="border-t border-navy-border">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-navy-muted md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} Fraxler · Tecnología & Marketing</span>
          <span>{CONTACT.web}</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-4 flex flex-col gap-3 text-sm text-navy-muted">{children}</div>
    </div>
  );
}
