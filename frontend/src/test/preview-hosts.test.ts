import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const config = readFileSync("vite.config.ts", "utf8");

describe("preview hosting", () => {
  it("allows the Lovable preview hostname", () => {
    const allowedHosts = config.match(/allowedHosts:\s*\[([^\]]*)\]/)?.[1];
    expect(allowedHosts).toContain('".lovable.app"');
  });

  it("preserves the Hostinger production subfolder", () => {
    expect(config).toMatch(/mode === "production" \? "\/laser-treatments\/" : "\/"/);
  });
});