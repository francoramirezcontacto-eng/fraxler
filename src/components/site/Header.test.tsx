import { fireEvent, render, screen, cleanup, within, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { MouseEventHandler, ReactNode } from "react";
import { Header } from "./Header";
import { industries, industryMenuGroups } from "@/lib/industries";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    hash,
    params,
    children,
    activeOptions: _activeOptions,
    onClick,
    ...props
  }: {
    to: string;
    hash?: string;
    params?: { slug: string };
    children: ReactNode;
    activeOptions?: unknown;
    onClick?: MouseEventHandler<HTMLAnchorElement>;
  }) => (
    <a
      href={`${params ? to.replace("$slug", params.slug) : to}${hash ? `#${hash}` : ""}`}
      {...props}
      onClick={(event) => {
        event.preventDefault();
        onClick?.(event);
      }}
    >
      {children}
    </a>
  ),
}));

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Header disclosures", () => {
  it("opens on mouse hover and closes on leave without keyboard focus", () => {
    render(<Header />);
    const trigger = screen.getByRole("button", { name: "Servicios" });
    const enter = new Event("pointerover", { bubbles: true });
    Object.defineProperty(enter, "pointerType", { value: "mouse" });
    fireEvent(trigger, enter);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const leave = new Event("pointerout", { bubbles: true });
    Object.defineProperty(leave, "relatedTarget", { value: document.body });
    fireEvent(trigger, leave);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
  it("opens all service links and closes with Escape, restoring trigger focus", () => {
    render(<Header />);
    const trigger = screen.getByRole("button", { name: "Servicios" });
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(document.querySelectorAll('#desktop-services a[href^="/soluciones#"]')).toHaveLength(0);
    expect(document.querySelectorAll('#desktop-services a[href^="/servicios/"]')).toHaveLength(15);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });

  it("lets keyboard users focus and select a Growth page from the services dropdown", async () => {
    render(<Header />);
    const trigger = screen.getByRole("button", { name: "Servicios" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    await waitFor(() =>
      expect(screen.getByRole("link", { name: "Software & Digitalización" })).toHaveFocus(),
    );
    const growthLink = screen.getByRole("link", { name: "Analítica" });
    growthLink.focus();
    expect(growthLink).toHaveFocus();
    expect(growthLink).toHaveAttribute("href", "/servicios/analitica");
    fireEvent.click(growthLink);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("links the mobile Growth accordion to the seven published pages", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir menú" }));
    const nav = screen.getByRole("navigation", { name: "Móvil" });
    const group = within(nav).getByText("Growth").closest("details")!;
    expect(group.querySelectorAll('a[href^="/servicios/"]')).toHaveLength(7);
    const link = group.querySelector<HTMLAnchorElement>('a[href="/servicios/generacion-leads"]')!;
    fireEvent.click(link);
    expect(screen.queryByRole("navigation", { name: "Móvil" })).not.toBeInTheDocument();
  });

  it("closes when clicking outside or moving keyboard focus outside the group", () => {
    render(<Header />);
    const trigger = screen.getByRole("button", { name: "Servicios" });
    fireEvent.click(trigger);
    fireEvent.pointerDown(document.body);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    fireEvent.blur(trigger, { relatedTarget: screen.getByRole("button", { name: "Industrias" }) });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("links all requested industries to existing anchors and closes on navigation", () => {
    render(<Header />);
    const trigger = screen.getByRole("button", { name: "Industrias" });
    fireEvent.click(trigger);
    const menu = document.getElementById("desktop-industries")!;
    const links = menu.querySelectorAll('a[href^="/industrias#"]');
    expect(links).toHaveLength(17);
    for (const link of links) {
      const slug = link.getAttribute("href")!.split("#")[1];
      expect(industries.some((industry) => industry.slug === slug)).toBe(true);
    }
    expect(industryMenuGroups.map((group) => group.industries.length)).toEqual([5, 2, 5, 5]);
    expect(industryMenuGroups[0]!.industries.map((industry) => industry.slug)).toContain(
      "servicios-acuicolas",
    );
    const link = screen.getByRole("link", { name: "Acuicultura & Salmonicultura" });
    expect(link).toHaveAttribute("href", "/industrias#acuicultura");
    fireEvent.click(link);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("opens from the keyboard and puts focus on the first industry", async () => {
    render(<Header />);
    const trigger = screen.getByRole("button", { name: "Industrias" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    await waitFor(() =>
      expect(screen.getByRole("link", { name: "Acuicultura & Salmonicultura" })).toHaveFocus(),
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("provides nested mobile industry groups and keeps close available", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir menú" }));
    const nav = screen.getByRole("navigation", { name: "Móvil" });
    expect(nav.querySelectorAll('details[name="mobile-industry-groups"]')).toHaveLength(4);
    expect(nav.querySelectorAll('a[href^="/industrias#"]')).toHaveLength(17);
    expect(
      within(nav).getByText("Servicios Acuícolas").closest("details")?.querySelector("summary"),
    ).toHaveTextContent("Industrias productivas");
    const link = nav.querySelector<HTMLAnchorElement>('a[href="/industrias#legal"]')!;
    fireEvent.click(link);
    expect(screen.queryByRole("navigation", { name: "Móvil" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Abrir menú" }));
    fireEvent.click(screen.getByRole("button", { name: "Cerrar menú" }));
    expect(screen.queryByRole("navigation", { name: "Móvil" })).not.toBeInTheDocument();
  });

  it("provides nested mobile accordions and closes after choosing a service", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir menú" }));
    const nav = screen.getByRole("navigation", { name: "Móvil" });
    expect(within(nav).getByText("Technology").closest("details")).not.toBeNull();
    expect(within(nav).getByText("Growth").closest("details")).not.toBeNull();
    const link = nav.querySelector<HTMLAnchorElement>('a[href="/servicios/ia-automatizacion"]');
    expect(link).not.toBeNull();
    fireEvent.click(link!);
    expect(screen.queryByRole("navigation", { name: "Móvil" })).not.toBeInTheDocument();
  });
});
