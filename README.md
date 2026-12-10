<h3 align="center">
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/logos/exports/1544x1544_circle.png" width="100" alt="Logo"/><br/>
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/misc/transparent.png" height="30" width="0px"/>
	Catppuccin for <a href="https://immich.app">Immich</a>
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/misc/transparent.png" height="30" width="0px"/>
</h3>

<p align="center">
	<a href="https://github.com/Roden69/immich/stargazers"><img src="https://img.shields.io/github/stars/Roden69/immich?colorA=363a4f&colorB=b7bdf8&style=for-the-badge"></a>
	<a href="https://github.com/Roden69/immich/issues"><img src="https://img.shields.io/github/issues/Roden69/immich?colorA=363a4f&colorB=f5a97f&style=for-the-badge"></a>
	<a href="https://github.com/Roden69/immich/contributors"><img src="https://img.shields.io/github/contributors/Roden69/immich?colorA=363a4f&colorB=a6da95&style=for-the-badge"></a>
</p>

<p align="center">
	<img src="./assets/preview.webp"/>
</p>

## Previews

<details>
<summary>🌻 Latte</summary>
<img src="./assets/latte.webp"/>
</details>
<details>
<summary>🪴 Frappé</summary>
<img src="./assets/frappe.webp"/>
</details>
<details>
<summary>🌺 Macchiato</summary>
<img src="./assets/macchiato.webp"/>
</details>
<details>
<summary>🌿 Mocha</summary>
<img src="./assets/mocha.webp"/>
</details>

## Usage

1. Pick a flavor from [`themes/`](./themes). `<flavor>.css` uses the Mauve accent, `<flavor>-<accent>.css` any other accent (flavors: `latte`, `frappe`, `macchiato`, `mocha`).
2. In Immich open **Administration** > **Settings** > **Theme Settings** > **Custom CSS**.
3. Paste the contents of the file and save.

The theme overrides the CSS variables of Immich and `@immich/ui`, so it works regardless of Immich's light/dark setting. Pick `latte` for a light and one of the other flavors for a dark look.

## Userstyles

`themes/variables.css` contains the same theme with colors expressed as CSS variables. A userstyle imports it and defines these variables for the chosen flavor:

- `--ctp-<color>` for the palette colors used (hex) and `--ctp-accent`
- `--ctp-base-rgb`, `--ctp-text-rgb`, `--ctp-surface0-rgb` and `--ctp-accent-rgb` (space separated channels, e.g. `30 30 46`)
- `--ctp-neutral-50` to `--ctp-neutral-950`: the neutral ramp, running from `base` to `subtext1` for Latte and from `text` to `crust` for the other flavors

## Development

```sh
bun install
bun run build   # regenerates themes/ from src/base.less
```

Edit `src/base.less` only; `themes/` is generated and must be committed (CI runs `bun run check`).

## 💝 Thanks to

- [Roden69](https://github.com/Roden69)

&nbsp;

<p align="center">
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/footers/gray0_ctp_on_line.svg?sanitize=true" />
</p>

<p align="center">
	Copyright &copy; 2021-present <a href="https://github.com/catppuccin" target="_blank">Catppuccin Org</a>
</p>

<p align="center">
	<a href="https://github.com/catppuccin/catppuccin/blob/main/LICENSE"><img src="https://img.shields.io/static/v1.svg?style=for-the-badge&label=License&message=MIT&logoColor=d9e0ee&colorA=363a4f&colorB=b7bdf8"/></a>
</p>
