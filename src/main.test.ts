import { readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

describe("ponytail-cn smoke", () => {
  it("ships the v5.4 headline metrics", () => {
    expect(html).toContain("Ponytail 5");
    expect(html).toContain("20 agents");
    expect(html).toContain("/ponytail-task-to-pr");
    expect(html).toContain("−53%");
  });

  it("all images are sized and lazy except the hero", () => {
    const imgs = [...html.matchAll(/<img\b[^>]*>/gs)].map((m) => m[0]);
    expect(imgs.length).toBeGreaterThanOrEqual(9);
    for (const img of imgs) {
      expect(img).toMatch(/width="\d+"/);
      expect(img).toMatch(/height="\d+"/);
    }
    const lazy = imgs.filter((i) => i.includes('loading="lazy"'));
    expect(lazy.length).toBe(imgs.length - 1); // hero is eager/high-priority
    expect(html).toContain('fetchpriority="high"');
  });

  it("has SEO/social meta and no external preconnect bloat", () => {
    expect(html).toContain('property="og:image"');
    expect(html).toContain('name="twitter:card"');
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('name="theme-color"');
    // Trimmed font weights: no Inter 300, no Noto Serif 400/500
    expect(html).not.toContain("Inter:wght@300");
    expect(html).not.toContain("Noto+Serif+SC:wght@400");
  });

  it("tabs expose ARIA tab semantics and external links are safe", () => {
    expect(html).toContain('role="tablist"');
    expect(html).toContain('role="tabpanel"');
    expect(html).toContain('aria-selected="true"');
    // Formatter puts rel on its own line; count both markers independently
    expect(html.match(/target="_blank"/g)?.length).toBeGreaterThanOrEqual(10);
    expect(html.match(/rel="noopener noreferrer"/g)?.length).toBeGreaterThanOrEqual(10);
  });

  it("has skip link, main landmark and mobile nav", () => {
    expect(html).toContain('href="#main"');
    expect(html).toContain('<main id="main">');
    expect(html).toContain('id="mobile-nav"');
    expect(html).toContain('id="nav-toggle"');
  });
});
