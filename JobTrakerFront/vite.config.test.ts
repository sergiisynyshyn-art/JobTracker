import { describe, it, expect } from "vitest";
import react from "@vitejs/plugin-react";
import config from "./vite.config";

type DefinedConfig = {
  plugins: Array<{ name: string } | unknown>;
  css?: {
    lightningcss?: {
      minify?: boolean;
    };
  };
};

const getConfig = (): DefinedConfig => config as unknown as DefinedConfig;

describe("vite.config", () => {
  it("disables LightningCSS minify so Tailwind v4 directives are processed", () => {
    const cfg = getConfig();
    expect(cfg.css?.lightningcss?.minify).toBe(false);
  });

  it("registers the React plugin", () => {
    const cfg = getConfig();
    const reactPlugin = react();
    const pluginNames = cfg.plugins.map((p) =>
      typeof p === "object" && p !== null && "name" in p
        ? (p as { name: string }).name
        : String(p)
    );
    expect(pluginNames).toContain(reactPlugin.name);
  });
});
