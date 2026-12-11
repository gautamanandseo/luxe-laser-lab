import { describe, expect, it } from "vitest";
import { resolvePublicAsset } from "./public-asset";

const live = { origin: "https://empathylaserclinic.com", pathname: "/laser-treatments/blog" };

describe("blog public image paths", () => {
  it("keeps the fallback inside the live subfolder even for a root build", () => {
    expect(resolvePublicAsset("/images/blog-fallback-laser.jpg", "/", live))
      .toBe("/laser-treatments/images/blog-fallback-laser.jpg");
  });
  it("repairs same-origin absolute image addresses", () => {
    expect(resolvePublicAsset("https://empathylaserclinic.com/images/blog-fallback-laser.jpg", "/", live))
      .toBe("/laser-treatments/images/blog-fallback-laser.jpg");
  });
  it("does not duplicate the deployment prefix", () => {
    expect(resolvePublicAsset("/laser-treatments/images/blog-fallback-laser.jpg", "/laser-treatments/", live))
      .toBe("/laser-treatments/images/blog-fallback-laser.jpg");
  });
  it("uses root image paths in the preview", () => {
    expect(resolvePublicAsset("/images/blog-fallback-laser.jpg", "/", { origin: "http://localhost:8080", pathname: "/blog" }))
      .toBe("/images/blog-fallback-laser.jpg");
  });
  it("preserves external media", () => {
    expect(resolvePublicAsset("https://example.com/photo.jpg", "/", live)).toBe("https://example.com/photo.jpg");
  });
});