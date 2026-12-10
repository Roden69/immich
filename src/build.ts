import less from "less";
import { flavorEntries } from "@catppuccin/palette";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const SRC_DIR = import.meta.dir;
const THEME_DIR = join(SRC_DIR, "../themes");
const DEFAULT_ACCENT = "mauve";

const base = await readFile(join(SRC_DIR, "base.less"), "utf8");

async function render(globalVars: Record<string, string>) {
  const { css } = await less.render(base, { globalVars });
  return css;
}

await rm(THEME_DIR, { recursive: true, force: true });
await mkdir(THEME_DIR, { recursive: true });

// Static themes: one file per flavor and accent, `<flavor>.css` uses the default accent.
for (const [flavor, { colorEntries, dark }] of flavorEntries) {
  const vars: Record<string, string> = { "is-light": String(!dark) };
  for (const [name, { hex, rgb }] of colorEntries) {
    vars[name] = hex;
    vars[`${name}-rgb`] = `${rgb.r} ${rgb.g} ${rgb.b}`;
  }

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

// Variable themes for userstyles: colors reference `--ctp-<color>`, `--ctp-<color>-rgb`
// and `--ctp-accent`, `--ctp-accent-rgb`, which the importing userstyle defines.
// Light and dark differ only in the neutral ramp direction.
const names = flavorEntries[0][1].colorEntries.map(([name]) => name);
const vars: Record<string, string> = {};
for (const name of [...names, "accent"]) {
  vars[name] = `var(--ctp-${name})`;
  vars[`${name}-rgb`] = `var(--ctp-${name}-rgb)`;
}
for (const mode of ["light", "dark"]) {
  const css = await render({ ...vars, "is-light": String(mode === "light") });
  await writeFile(join(THEME_DIR, `variables-${mode}.css`), css);
}
