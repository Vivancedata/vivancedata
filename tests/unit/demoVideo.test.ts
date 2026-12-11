// @vitest-environment jsdom
import { existsSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import DemoVideo from "../../src/components/home/DemoVideo";

afterEach(cleanup);

describe("DemoVideo", () => {
  it("renders a labelled section with the demo video under its heading", () => {
    render(createElement(DemoVideo));

    const section = screen.getByRole("region", { name: /what i build/i });
    const video = section.querySelector("video");

    expect(video).not.toBeNull();
    expect(video?.getAttribute("src")).toBe("/videos/vivancedata-demo.mp4");
    expect(video?.getAttribute("aria-label")).toBe("VivanceData demo video");
    expect(video?.hasAttribute("controls")).toBe(true);
    expect(video?.getAttribute("preload")).toBe("metadata");
  });

  it("points at a video file that ships in public/", () => {
    expect(existsSync(join(process.cwd(), "public/videos/vivancedata-demo.mp4"))).toBe(true);
  });
});
