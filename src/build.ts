import less from "less";
import { flavorEntries } from "@catppuccin/palette";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const SRC_DIR = import.meta.dir;
const THEME_DIR = join(SRC_DIR, "../themes");
const DEFAULT_ACCENT = "mauve";

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const RAMP_LIGHT = ["base", "mantle", "crust", "surface0", "surface1", "surface2", "overlay0", "overlay1", "overlay2", "subtext0", "subtext1"];
const RAMP_DARK = ["text", "subtext1", "subtext0", "overlay2", "overlay1", "overlay0", "surface2", "surface1", "surface0", "base", "crust"];

const base = await readFile(join(SRC_DIR, "base.less"), "utf8");

async function render(globalVars: Record<string, string>) {
  const { css } = await less.render(base, { globalVars });
  return css;
}

await rm(THEME_DIR, { recursive: true, force: true });
await mkdir(THEME_DIR, { recursive: true });

// Static themes: one file per flavor and accent, `<flavor>.css` uses the default accent.
for (const [flavor, { colorEntries, dark }] of flavorEntries) {
  const vars: Record<string, string> = {};
  for (const [name, { hex, rgb }] of colorEntries) {
    vars[name] = hex;
    vars[`${name}-rgb`] = `${rgb.r} ${rgb.g} ${rgb.b}`;
  }
  const ramp = dark ? RAMP_DARK : RAMP_LIGHT;
  SHADES.forEach((shade, i) => (vars[`neutral-${shade}`] = vars[ramp[i]]));

  for (const [accent] of colorEntries.filter(([, { accent }]) => accent)) {
    const css = await render({
      ...vars,
      accent: vars[accent],
      "accent-rgb": vars[`${accent}-rgb`],
    });
    await writeFile(join(THEME_DIR, `${flavor}-${accent}.css`), css);
    if (accent === DEFAULT_ACCENT) {
      await writeFile(join(THEME_DIR, `${flavor}.css`), css);
    }
  }
}

// Variable theme for userstyles: colors reference `--ctp-<color>` and `--ctp-<color>-rgb`
// (space separated channels), `--ctp-accent(-rgb)` and `--ctp-neutral-<50..950>`, which the
// importing userstyle defines per flavor.
const names = flavorEntries[0][1].colorEntries.map(([name]) => name);
const vars: Record<string, string> = {};
for (const name of [...names, "accent"]) {
  vars[name] = `var(--ctp-${name})`;
  vars[`${name}-rgb`] = `var(--ctp-${name}-rgb)`;
}
for (const shade of SHADES) vars[`neutral-${shade}`] = `var(--ctp-neutral-${shade})`;
await writeFile(join(THEME_DIR, "variables.css"), await render(vars));
