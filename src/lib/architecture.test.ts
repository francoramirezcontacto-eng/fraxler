import { describe, expect, it } from "vitest";
import { services, technologyServices, growthServices, serviceLink, getService } from "./services";
import { industries, industryGroups } from "./industries";

describe("Public navigation data", () => {
  it("publishes Technology and Growth details with consistent destinations", () => {
    for (const service of services) {
      expect(service.detail).toBeDefined();
      expect(serviceLink(service)).toEqual({
        to: "/servicios/$slug",
        params: { slug: service.slug },
      });
    }
    expect(getService("no-existe")).toBeUndefined();
  });

  it("provides specific Growth copy, bounded audience lists and published cross-links", () => {
    expect(new Set(growthServices.map((service) => service.detail?.headline)).size).toBe(7);
    expect(new Set(growthServices.map((service) => service.detail?.problem)).size).toBe(7);
    expect(new Set(growthServices.map((service) => service.seo.title)).size).toBe(7);
    for (const service of growthServices) {
      const detail = service.detail!;
      expect(detail.audience.length).toBeGreaterThanOrEqual(3);
      expect(detail.audience.length).toBeLessThanOrEqual(4);
      expect(detail.useCases.length).toBeGreaterThanOrEqual(4);
      expect(detail.relatedServices.length).toBeGreaterThanOrEqual(2);
      expect(detail.relatedServices.length).toBeLessThanOrEqual(4);
      expect(detail.relatedServices).not.toContain(service.slug);
      for (const slug of detail.relatedServices) expect(getService(slug)?.detail).toBeDefined();
    }
    expect(getService("automatizacion-comercial")?.detail?.relatedServices).toContain(
      "ia-automatizacion",
    );
    expect(getService("analitica")?.detail?.relatedServices).toContain(
      "data-business-intelligence",
    );
  });

  it("provides distinct business content and only published related services", () => {
    expect(new Set(technologyServices.map((service) => service.detail?.headline)).size).toBe(8);
    expect(new Set(technologyServices.map((service) => service.detail?.problem)).size).toBe(8);
    expect(new Set(technologyServices.map((service) => service.seo.title)).size).toBe(8);
    for (const service of technologyServices) {
      const detail = service.detail!;
      expect(detail.useCases.length).toBeGreaterThanOrEqual(4);
      expect(detail.process.length).toBeGreaterThanOrEqual(4);
      expect(detail.cta.title).toBeTruthy();
      expect(detail.relatedServices.length).toBeLessThanOrEqual(4);
      expect(detail.relatedServices).not.toContain(service.slug);
      for (const slug of detail.relatedServices) expect(getService(slug)?.detail).toBeDefined();
    }
    expect(
      getService("ia-automatizacion")?.detail?.useCases.every((item) => item.steps?.length === 5),
    ).toBe(true);
    expect(getService("managed-it")?.detail?.comparison).toHaveLength(2);
  });
  it("provides the requested 8 Technology and 7 Growth services with unique stable slugs", () => {
    expect(technologyServices).toHaveLength(8);
    expect(growthServices).toHaveLength(7);
    expect(new Set(services.map((service) => service.slug)).size).toBe(15);
    for (const service of services) {
      expect(service.keywords.length).toBeGreaterThanOrEqual(3);
      expect(service.keywords.length).toBeLessThanOrEqual(4);
      expect(service.capabilities.length).toBeGreaterThan(0);
      expect(service.seo.canonical).toBe(`https://fraxler.cl/servicios/${service.slug}`);
    }
  });

  it("groups all 18 industries and only links to real catalog services", () => {
    expect(industries).toHaveLength(18);
    expect(new Set(industries.map((industry) => industry.slug)).size).toBe(18);
    const slugs = new Set(services.map((service) => service.slug));
    const groups = new Set<string>(industryGroups.map((group) => group.id));
    for (const industry of industries) {
      expect(groups.has(industry.group)).toBe(true);
      for (const slug of industry.solutions) expect(slugs.has(slug)).toBe(true);
    }
    expect(industries.filter((industry) => industry.priority)).toHaveLength(5);
  });
});
