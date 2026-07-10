# fn-ui-avatars-svelte

[![npm version](https://img.shields.io/npm/v/fn-ui-avatars-svelte.svg)](https://www.npmjs.com/package/fn-ui-avatars-svelte)
[![npm bundle size](https://img.shields.io/bundlephobia/minzip/fn-ui-avatars-svelte)](https://bundlephobia.com/result?p=fn-ui-avatars-svelte)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

A lightweight, zero-dependency Svelte 5 component for generating deterministic initials-based avatars with automatic smart text contrast.

Powered by the [fn-ui-avatars](https://github.com/fnasciment0/fn-ui-avatars) core engine.

🎮 **[Try the Interactive Playground](https://fn-ui-avatars-docs.vercel.app/)**

## The Problem It Solves

When using standard avatar generators with `background=random`, users get completely random colors on every render or device, causing a chaotic UI. If you try to fix this by using a fixed color, your entire user list looks like a boring gray wall. On top of that, text contrast is rarely optimized for the generated background.

**fn-ui-avatars-svelte** solves this by:
1.  Hashing the user's name to generate a **deterministic color** (the same name *always* gets the same color).
2.  Calculating the background's YIQ luminance to **automatically output white or black text** for optimal accessibility.

## Installation

```bash
npm install fn-ui-avatars-svelte
```

## Basic Usage

```svelte
<script>
  import { Avatar } from 'fn-ui-avatars-svelte';
</script>

<Avatar name="John Doe" />
<Avatar name="Alice" />
```

## Advanced Usage

Since this component is built with Svelte 5 best practices, it perfectly forwards all native HTML `<img>` attributes (`class`, `style`, `data-*`, etc.) via `...restProps`. This makes it incredibly easy to style with tools like **Tailwind CSS**.

```svelte
<script>
  import { Avatar } from 'fn-ui-avatars-svelte';
</script>

<Avatar 
  name="John Doe" 
  size={120} 
  rounded={false}
  palette={['#FF3E00', '#1F2937', '#676778']}
  class="rounded-xl shadow-lg border-4 border-white hover:scale-105 transition-transform"
  onclick={() => alert('Avatar clicked!')}
/>
```

## Props

The `Avatar` component accepts all native `<img>` HTML attributes, plus the following specific configuration options:

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | **Required** | The name used to generate the initials and deterministic background color. |
| `size` | `number` | `192` | Avatar image size in pixels. |
| `fontSize` | `number` | `0.33` | Font size ratio (`0.1` – `1`). |
| `length` | `number` | `2` | Number of initials to display. |
| `rounded` | `boolean` | `true` | Renders a circular avatar if `true`, square if `false`. |
| `color` | `string` | `'fff'` | Custom text color (hex with or without #). Overrides the default Smart Contrast. |
| `palette` | `string[]` | `[]` | Array of custom hex colors to be used as the background. If provided, the algorithm will deterministically pick from this list instead of the full hex space. |
| `format` | `'svg' \| 'png'` | `'svg'` | The image format returned by the API. |
| `baseUrl` | `string` | `'https://ui-avatars.com/api/'` | Custom API base URL if you are hosting your own instance. |
| `...restProps` | `HTMLImgAttributes` | `undefined` | Accepts any standard HTML image attributes like `class`, `id`, `style`, `alt`, etc. |
---

## 🧠 How Colors Work

Under the hood, it uses the core [fn-ui-avatars](https://www.npmjs.com/package/fn-ui-avatars) engine:

- The name is hashed using a djb2-style algorithm.

- The numeric hash is converted into a deterministic 6-digit hex color. If a palette is provided, the hash is instead mapped to one of the colors in your curated array using a modulo operation.

- The relative YIQ luminance of the background is calculated to output either white or black text for optimal accessibility (unless a specific text color is forced).

---

## License

MIT