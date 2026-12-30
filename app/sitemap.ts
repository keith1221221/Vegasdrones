import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.vegasdrones.com";
  const now = new Date();

  const routes = [
    "/",
    "/nationwide-drone-shows",
    "/california-drone-shows",
    "/arizona-drone-shows",
    "/utah-drone-shows",
    "/new-mexico-drone-shows",
    "/colorado-drone-shows",
    "/oregon-drone-shows",
    "/idaho-drone-shows",
    "/las-vegas-drone-light-shows",
    "/las-vegas-drone-show",
    "/las-vegas-drone-show-cost",
    "/how-to-choose-a-drone-show-company",
    "/best-drone-show-company-las-vegas",
    "/faa-drone-show-permits-las-vegas",
    "/drone-show-environmental-impact",
    "/drone-shows-vs-fireworks",
    "/drone-advertising",
    "/product-launch-drone-shows",
    "/corporate-experiential-marketing",
    "/drone-show-entertainment",
    "/events",
    "/casino-resort-drone-shows",
    "/corporate-events",
    "/private-events",
    "/weddings",
    "/conventions-trade-shows",
    "/see-our-shows",
    "/holidays",
    "/july-4th-drone-shows",
    "/memorial-day-drone-shows",
    "/labor-day-drone-shows",
    "/christmas-drone-light-shows",
    "/blog",
    "/blog/lake-havasu-boat-parade-of-lights-2026-drone-show",
    "/blog/opportunity-village-magical-forest-2026-drone-show",
    "/blog/seal-beach-christmas-parade-2026-drone-show",
    "/blog/seal-beach-christmas-parade-2025-drone-show",
    "/blog/college-of-american-pathologists-drone-show-las-vegas",
    "/blog/pioche-labor-day-2026-drone-show",
    "/blog/mobilize-recovery-narcan-at-night-drone-show-las-vegas",
    "/blog/amazon-prime-the-boys-drone-show",
    "/blog/why-venues-are-choosing-drone-light-shows",
    "/blog/st-patricks-day-drone-light-show-las-vegas-strip",
    "/blog/st-patricks-day-drone-show-las-vegas-strip-recap",
    "/contact",
    "/faq",
    "/privacy",
  ];

  return routes.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority:
      path === "/"
        ? 1
        : [
              "/las-vegas-drone-light-shows",
              "/las-vegas-drone-show",
              "/corporate-events",
              "/contact",
            ].includes(path)
          ? 0.9
          : 0.7,
  }));
}
