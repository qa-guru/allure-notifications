/**
 * Deterministic fonts for node-canvas renders.
 *
 * DejaVu Sans / Sans Mono ship inside the package (`assets/fonts/`, see
 * LICENSE-dejavu.txt there) and are registered at import time, so renders do
 * not depend on host fonts at all. Host dependence broke twice already:
 * generic `sans-serif` could resolve to a font without Cyrillic coverage
 * (Bitstream Charter on ubuntu-latest), silently dropping glyphs like
 * "Пройден"; then the ubuntu-26.04 image 20261129.x dropped the preinstalled
 * DejaVu set entirely, leaving a fallback that paints digits but no letters.
 * The stacks still end in generic families so glyphs outside DejaVu coverage
 * (e.g. CJK) can fall through to host fonts where present.
 */

import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { GlobalFonts } from "@napi-rs/canvas";

/** dist/src/collage/fonts.js → package root is three levels up. */
const BUNDLED_FONT_DIR = fileURLToPath(
  new URL("../../../assets/fonts/", import.meta.url),
);

const FONT_FILES = [
  "DejaVuSans.ttf",
  "DejaVuSans-Bold.ttf",
  "DejaVuSansMono.ttf",
  "DejaVuSansMono-Bold.ttf",
].map((name) => `${BUNDLED_FONT_DIR}${name}`);

export function registerFonts(
  paths: readonly string[] = FONT_FILES,
  register: (path: string) => unknown = (path) =>
    GlobalFonts.registerFromPath(path),
): void {
  for (const path of paths) {
    try {
      if (existsSync(path)) {
        register(path);
      }
    } catch {
      // best effort — generic families still apply
    }
  }
}

registerFonts();

export const SANS_SERIF =
  '"DejaVu Sans", "Liberation Sans", "Noto Sans", sans-serif';
export const MONO =
  '"DejaVu Sans Mono", "Liberation Mono", "Noto Sans Mono", ui-monospace, "SF Mono", Menlo, monospace';
