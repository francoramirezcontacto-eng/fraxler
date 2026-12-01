import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "@/assets/fraxler-logo-header.png";
import { Button } from "@/components/ui/button";
import { serviceGroups, serviceLink } from "@/lib/services";
import { industryMenuGroups } from "@/lib/industries";

const NAV = [
  { to: "/proyectos", label: "Proyectos" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<"services" | "industries" | null>(null);
  const header = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const servicesToggle = useRef<HTMLButtonElement>(null);
  const industriesToggle = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeMenus = () => {
    setOpen(false);
    setDropdown(null);
  };
  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) closeMenus();
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (open) mobileToggle.current?.focus();
      else if (dropdown === "services") servicesToggle.current?.focus();
      else if (dropdown === "industries") industriesToggle.current?.focus();
      closeMenus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open, dropdown]);
  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 1280px)");
    const onChange = () => closeMenus();
    breakpoint.addEventListener("change", onChange);
    return () => breakpoint.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      ref={header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
      className={`sticky top-0 z-50 bg-background/90 backdrop-blur transition-[border-color] ${scrolled ? "border-b" : "border-b border-transparent"}`}
    >
      <div className="container-x relative flex h-18 items-center justify-between gap-5 py-4">
        <Link to="/" onClick={closeMenus} aria-label="Fraxler, inicio" className="shrink-0">
          <img src={logo} alt="Fraxler" width={2134} height={737} className="h-auto w-44 md:w-52" />
        </Link>
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Principal">
          <Link
            to="/"
            onClick={closeMenus}
            activeOptions={{ exact: true }}
            className="text-sm font-medium text-muted-foreground hover:text-foreground data-[status=active]:text-foreground"
          >
            Inicio
          </Link>
          <div
            className="-my-4 py-4"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setDropdown(null);
            }}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setDropdown("services");
            }}
            onPointerLeave={(event) => {
              if (!event.currentTarget.contains(document.activeElement)) setDropdown(null);
            }}
          >
            <button
              ref={servicesToggle}
              aria-expanded={dropdown === "services"}
              aria-controls="desktop-services"
              onClick={() => setDropdown(dropdown === "services" ? null : "services")}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  setDropdown("services");
                  requestAnimationFrame(() =>
                    document.querySelector<HTMLAnchorElement>("#desktop-services a")?.focus(),
                  );
                }
              }}
              className="flex items-center gap-1.5 py-3 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Servicios{" "}
              <ChevronDown
                className={`size-3.5 transition-transform ${dropdown === "services" ? "rotate-180" : ""}`}
                aria-hidden
              />
            </button>
            {dropdown === "services" && (
              <div
                id="desktop-services"
                className="absolute left-1/2 top-full max-h-[calc(100dvh-6rem)] overflow-y-auto w-[760px] max-w-[calc(100vw-3rem)] -translate-x-1/2 rounded-b-xl border bg-navy p-6 shadow-xl"
              >
                <div className="grid grid-cols-2 gap-8">
                  {serviceGroups.map((group) => (
                    <div key={group.id}>
                      <p className="eyebrow mb-3">{group.title}</p>
                      <ul className="space-y-1">
                        {group.services.map((service) => (
                          <li key={service.slug}>
                            <Link
                              {...serviceLink(service)}
                              onClick={closeMenus}
                              className="flex min-h-10 w-full items-center gap-3 rounded-md px-3 py-2 text-sm leading-5 text-muted-foreground transition-colors hover:bg-primary/5 hover:text-foreground focus-visible:bg-primary/5 focus-visible:text-foreground focus-visible:outline-offset-0"
                            >
                              <service.icon className="size-4 shrink-0 text-primary" aria-hidden />
                              {service.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link
                  to="/soluciones"
                  onClick={closeMenus}
                  className="mt-5 block border-t pt-4 text-sm font-medium text-primary"
                >
                  Ver todas las soluciones →
                </Link>
              </div>
            )}
          </div>
          <div
            className="-my-4 py-4"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setDropdown(null);
            }}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setDropdown("industries");
            }}
            onPointerLeave={(event) => {
              if (!event.currentTarget.contains(document.activeElement)) setDropdown(null);
            }}
          >
            <button
              ref={industriesToggle}
              aria-expanded={dropdown === "industries"}
              aria-controls="desktop-industries"
              onClick={() => setDropdown(dropdown === "industries" ? null : "industries")}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  setDropdown("industries");
                  requestAnimationFrame(() =>
                    document.querySelector<HTMLAnchorElement>("#desktop-industries a")?.focus(),
                  );
                }
              }}
              className="flex items-center gap-1.5 py-3 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Industrias{" "}
              <ChevronDown
                className={`size-3.5 transition-transform ${dropdown === "industries" ? "rotate-180" : ""}`}
                aria-hidden
              />
            </button>
            {dropdown === "industries" && (
              <div
                id="desktop-industries"
                className="absolute left-1/2 top-full max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain w-[1160px] max-w-[calc(100vw-3rem)] -translate-x-1/2 rounded-b-xl border bg-navy p-6 shadow-xl"
              >
                <div className="grid grid-cols-2 gap-6 xl:grid-cols-4">
                  {industryMenuGroups.map((group) => (
                    <div key={group.id} className="min-w-0">
                      <h2 className="eyebrow mb-3 text-[11px] tracking-[0.1em]">{group.title}</h2>
                      <ul className="space-y-1">
                        {group.industries.map((industry) => (
                          <li key={industry.slug}>
                            <Link
                              to="/industrias"
                              hash={industry.slug}
                              onClick={closeMenus}
                              className="flex min-h-10 w-full items-center rounded-md px-3 py-2 text-sm leading-5 text-muted-foreground transition-colors hover:bg-primary/5 hover:text-foreground focus-visible:bg-primary/5 focus-visible:text-foreground focus-visible:outline-offset-0"
                            >
                              {industry.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link
                  to="/industrias"
                  onClick={closeMenus}
                  className="mt-5 block border-t pt-4 text-sm font-medium text-primary"
                >
                  Ver todas las industrias →
                </Link>
              </div>
            )}
          </div>
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={closeMenus}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden xl:block">
          <Button asChild>
            <Link to="/contacto">Cuéntanos tu proyecto</Link>
          </Button>
        </div>
        <button
          ref={mobileToggle}
          className="rounded-md p-2 xl:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t bg-background xl:hidden"
        >
          <nav className="container-x flex flex-col py-4" aria-label="Móvil">
            <Link
              to="/"
              onClick={closeMenus}
              className="border-b py-4 font-display text-lg font-semibold"
            >
              Inicio
            </Link>
            <details name="mobile-main-menu" className="border-b py-4">
              <summary className="cursor-pointer font-display text-lg font-semibold">
                Servicios
              </summary>
              <div className="mt-3 space-y-2 pl-3">
                {serviceGroups.map((group) => (
                  <details
                    name="mobile-service-groups"
                    key={group.id}
                    className="rounded-lg border p-3"
                  >
                    <summary className="cursor-pointer font-medium text-primary">
                      {group.id === "technology" ? "Technology" : "Growth"}
                    </summary>
                    <ul className="mt-3 space-y-1">
                      {group.services.map((service) => (
                        <li key={service.slug}>
                          <Link
                            {...serviceLink(service)}
                            onClick={closeMenus}
                            className="block rounded px-2 py-3 text-sm leading-relaxed text-muted-foreground hover:bg-surface"
                          >
                            {service.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
                <Link
                  to="/soluciones"
                  onClick={closeMenus}
                  className="block py-3 text-sm text-primary"
                >
                  Ver todas las soluciones →
                </Link>
              </div>
            </details>
            <details name="mobile-main-menu" className="border-b py-4">
              <summary className="cursor-pointer font-display text-lg font-semibold">
                Industrias
              </summary>
              <div className="mt-3 space-y-2 pl-3">
                {industryMenuGroups.map((group) => (
                  <details
                    name="mobile-industry-groups"
                    key={group.id}
                    className="rounded-lg border p-3"
                  >
                    <summary className="cursor-pointer font-medium text-primary">
                      {group.title}
                    </summary>
                    <ul className="mt-3 space-y-1">
                      {group.industries.map((industry) => (
                        <li key={industry.slug}>
                          <Link
                            to="/industrias"
                            hash={industry.slug}
                            onClick={closeMenus}
                            className="block rounded px-2 py-3 text-sm leading-relaxed text-muted-foreground transition-colors hover:bg-primary/5 hover:text-foreground focus-visible:bg-primary/5 focus-visible:text-foreground"
                          >
                            {industry.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
              <Link
                to="/industrias"
                onClick={closeMenus}
                className="block py-3 pl-3 text-sm text-primary"
              >
                Ver todas las industrias →
              </Link>
            </details>
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={closeMenus}
                className="border-b py-4 font-display text-lg font-semibold last:border-0 data-[status=active]:text-primary"
              >
                {n.label}
              </Link>
            ))}
            <Button asChild size="lg" className="mt-4 h-12">
              <Link to="/contacto" onClick={() => setOpen(false)}>
                Cuéntanos tu proyecto
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
