import { describe, expect, it } from "vite-plus/test";

describe("ponytail-cn smoke", () => {
  it("ships the v5.4 headline metrics in the page source", async () => {
    const html = await import("../index.html?raw").then((m) => String(m.default));
    expect(html).toContain("Ponytail 5");
    expect(html).toContain("20 agents");
    expect(html).toContain("/ponytail-task-to-pr");
    expect(html).toContain("−53%");
  });
});
