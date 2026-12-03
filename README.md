# 🔴🟢🔵 ORM Texture Packer & Splitter

**Free online tool to pack and split ORM (Occlusion, Roughness, Metallic) and Unity Mask Map textures, right in your browser.**

### 👉 [Open the tool: g-soos.github.io/ORM-Packer](https://g-soos.github.io/ORM-Packer/)

![ORM Texture Packer & Splitter](preview.png)

- ✅ Pack maps for **Unreal / Godot / glTF / Blender (ORM)**, **Unity HDRP Mask Map**, **Unity URP/Built-in Metallic-Smoothness** or a custom layout
- ✅ Drop all your maps at once: they are assigned by file name (`_AO`, `_Roughness`, `_Metallic`, `_Gloss`, `_Height`…)
- ✅ **Invert** and **Levels** on every channel (Roughness ↔ Smoothness is inverted automatically)
- ✅ Convert between formats (ORM ⇄ Mask Map) by switching the target
- ✅ Split any packed texture back into grayscale maps
- ✅ Add or remove transparency (alpha) from albedo / diffuse textures, with an RGBA preview
- ✅ Lossless, pixel-exact PNG output, with optional alpha channel
- ✔️ 100% in-browser: your images are never uploaded

---

## ❓ What is an ORM texture?

An ORM texture stores three grayscale PBR maps in one image, one per color channel:

| Channel | Map | Meaning |
|---|---|---|
| 🔴 R | Ambient **O**cclusion | white = fully lit, dark = occluded |
| 🟢 G | **R**oughness | black = glossy, white = matte |
| 🔵 B | **M**etallic | white = metal, black = non-metal |

One texture instead of three means less memory and fewer texture samplers. It is the standard layout in Unreal Engine, Godot and glTF (Blender, Sketchfab, web). Unity uses its own packed layouts, which this tool also creates.

---

## 🎯 Targets

| Target | R | G | B | A |
|---|---|---|---|---|
| ORM: Unreal / Godot / glTF / Blender | Occlusion | Roughness | Metallic | optional Height |
| Unity HDRP: Mask Map | Metallic | Occlusion | Detail Mask | Smoothness |
| Unity URP / Built-in: Metallic | Metallic | — | — | Smoothness |
| Custom | any | any | any | any |

Switching the target re-routes the maps you already loaded, so a Roughness map moves to the Smoothness channel and is inverted automatically.

---

## 🚀 Features

### 🎨 Packer
- One color-coded square per channel showing exactly what goes into it (map or solid value, after adjustments)
- Load maps by clicking a square, drag & drop, dropping several files anywhere, or **Ctrl+V**
- No map? Use a solid value with a hint of what it means (e.g. *0 · Dielectric*)
- Values shown from **0 to 1** like in game engines, or **0–255** (8-bit) with one click; the output is identical
- Choose which part of the source image to read: Gray / R / G / B / A
- **Invert** and **Levels** (output min/max) on every channel
- Size badge per map, with a warning when sizes differ

### 🖼️ Color images & transparency
- Files named `_Albedo`, `_BaseColor`, `_Diffuse`, `_Color` (or ending in `_A`, `_BC`, `_D`) go straight to R, G, B (and their transparency to A)
- Any other color image: drop it on a channel and click **Use as color (RGB)**
- Turn Alpha off to remove transparency, or drop an opacity mask on A to add it
- **RGBA** preview over a checkerboard

### 🔧 Splitter
- Load any packed RGB/RGBA texture and get one grayscale map per channel
- Drag a channel onto the packer, or **Send all to packer** and change the target to convert formats
- Download all channels as a single `.zip`

### 📦 Output
- Size 64 → 8192 (longest side, aspect ratio kept) or Original
- Resize filter: Smooth (area average / bilinear) or Nearest
- Lossless 8-bit PNG, written pixel-exact (RGB, or RGBA with straight alpha)
- Preview RGB or each channel, zoom 1:1
- Automatic file name, e.g. `T_Rock_ORM.png`, `T_Rock_MaskMap.png`

---

## 🧩 How to use

1. Choose the **Target** for your engine
2. Drop your maps (or load them one by one / use solid values)
3. Adjust with Invert or Levels if needed, and check the preview
4. Pick the output size and **Download**

### Importing the texture

Packed textures are **data, not color**:

- **Unreal Engine:** uncheck sRGB, Compression Settings → `Masks (no sRGB)`
- **Unity:** uncheck sRGB (Color Texture). HDRP → *Mask Map* slot; URP/Built-in → *Metallic* slot with *Smoothness Source = Metallic Alpha*
- **Godot:** `ORMMaterial3D` → ORM slot
- **Blender:** Image Texture with Color Space **Non-Color** → *Separate Color* → G to Roughness, B to Metallic (R to the *glTF Material Output* Occlusion input when exporting glTF)

The tool includes a full guide and FAQ below the app.

---

## 🔒 Privacy

All processing happens locally in your browser with the Canvas API. Images never leave your computer. The site uses Google Analytics only for anonymous visit statistics.

---

## 🧠 Built with

HTML5 · Vanilla JavaScript · Canvas 2D API · TailwindCSS · GitHub Pages

A single static `index.html`, with no build step and no dependencies to install.

---

## 📄 License

© 2025-2026 Gsoos. All rights reserved. The tool is free to use and the textures you create with it are yours, including for commercial work. The source code is public so it can be read, but it is **not open source**: it may not be copied, re-hosted or redistributed without permission. See [LICENSE](LICENSE).

---

## ☕ Support

The tool is free and ad-free. If it saves you time, you can support its development:

<a href="https://www.buymeacoffee.com/Gsoos">
  <img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&emoji=%E2%98%95&slug=Gsoos&button_colour=FFDD00&font_colour=000000&font_family=Cookie&outline_colour=000000&coffee_colour=ffffff" height="50" alt="Buy me a coffee" />
</a>
&nbsp;&nbsp;
<a href="https://www.paypal.com/donate/?hosted_button_id=MKU4HJ2MHUNGJ">
  <img src="https://www.paypalobjects.com/en_US/i/btn/btn_donateCC_LG.gif" height="50" alt="Donate with PayPal" />
</a>

---

## ✨ Author

**Gsoos** · Tools for 3D artists and developers.
