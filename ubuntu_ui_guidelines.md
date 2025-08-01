Ubuntu 24.04 LTS (Noble Numbat) – Comprehensive UI/UX Specification (Official-Grade Documentation)  
Version 1.0 – 2024-08-01  

---

## 1. Purpose & Scope
This document is the canonical reference for designers, developers, OEMs, and community contributors who need to build experiences that **look, feel, and behave like Ubuntu 24.04 LTS**. It replaces and supersedes all earlier UI/UX fragments. Where GNOME 46 upstream patterns differ, Ubuntu-specific deltas are explicitly called out.

---

## 2. Design Foundations

### 2.1 Brand Personality
- **Human** – first-time users must feel guided; power-users must never feel slowed down.  
- **Precise** – every interaction has a single, predictable outcome.  
- **Open** – visual language must be reproducible with 100 % open-source assets (Yaru, Ubuntu Font, Adwaita icons where applicable).

---

## 3. Color System (WCAG 2.2 AA+ compliant)

| Token               | Hex   | Usage                                                                 | Contrast vs #FFF | Contrast vs #0D0D0D |
|---------------------|--------|------------------------------------------------------------------------|------------------|----------------------|
| **Aubergine 500**   | #5E2750 | Shell chrome, dark-mode backgrounds, selected check-box fill           | 7.2 : 1          | 3.1 : 1              |
| **White**           | #FFFFFF | Primary surface (light theme), inverse text on dark surfaces          | —                | 21 : 1               |
| **Warm Grey 100**   | #F7F7F7 | Secondary surface, tooltip bg, code block bg                          | 1.4 : 1          | 15.4 : 1             |
| **Mid Grey 400**    | #C3C3C3 | Disabled text/input borders                                           | 2.1 : 1          | 10.9 : 1             |
| **Ink 900**         | #0D0D0D | Primary surface (dark theme), text on light surfaces                  | 21 : 1           | —                    |
| **Orange 500**      | #E95420 | Accent, focus rings, destructive action buttons                       | 4.5 : 1          | 8.8 : 1              |
| **Blue 500**        | #0073B3 | Links, info banners, toggle switches ON state                         | 4.6 : 1          | 8.7 : 1              |

**Dark-mode palette mapping:**  
- Replace White → Ink 900, Warm Grey 100 → Ink 800 (#1E1E1E), Mid Grey 400 → Ink 600 (#4D4D4D).

---

## 4. Typography

### 4.1 Type Scale (1 rem = 11 pt @ 96 dpi)
| Level         | Font Weight | Size / Line height | Letter-spacing | Use Case |
|---------------|-------------|--------------------|----------------|----------|
| **Display-L** | Ubuntu Light 36 px/44 px | -0.5 % | Marketing hero (not in-shell) |
| **Title-M**   | Ubuntu Medium 22 px/28 px | 0 % | Dialog titles, first-run wizard headers |
| **Heading-S** | Ubuntu Medium 15 px/22 px | 0 % | Section headers in Settings |
| **Body**      | Ubuntu Regular 11 pt/16 pt | 0.5 % | Default paragraph & list items |
| **Caption**   | Ubuntu Regular 9 pt/12 pt | 1 % | Status bar, footnotes |

### 4.2 Monospace  
Ubuntu Mono is reserved for terminal and code snippets. Weight 400 / 11 pt / 0.5 % letter-spacing.

---

## 5. Iconography

- **System icon set:** Yaru 24.04 revision (≈ 1 300 icons)  
  – Style: flat with 1 dp soft-shadow at 45° elevation.  
  – Shape grammar: 20 % squircle radius on all glyphs (no sharp corners).  
  – Grid: 16 × 16 base, optical corrections for 24 px and 32 px densities.  
- **Symbolic vs full-color:**  
  – Symbolic (monochrome) for toolbar, menu, and 16 px list views.  
  – Full-color for 32 px+ app launcher and about dialogs.  
- **Recoloring rules:** Icons inherit system accent color when used as stateful buttons.

---

## 6. Layout & Navigation Model

### 6.1 Shell Zones
| Zone        | Position & Size | Behavior |
|-------------|-----------------|----------|
| **Top Bar** | 28 px high, left-to-right: Activities pill (24 px icon), App Menu, Spacer, Clock + Calendar, System Menu | Always visible except in full-screen apps. |
| **Dock**    | Vertical, 64 px default width, left-edge, autohide on ≤ 1366×768 displays | Icons 48 px; separators every 10 icons; running apps have 2 px Orange 500 underline. |
| **Workspace Grid** | 2 × 2 default (user can expand to 4 × 2) | Animated 250 ms slide on Ctrl+Alt+Arrow; quarter-tiling triggered by drag-to-corner. |

### 6.2 Window Chrome  
- **Header Bar (CSD)** – 38 px high, contains window menu, title (ellipsized at 256 px), and traffic lights.  
- **Resize Handles** – 8 px invisible grab area on all sides, 16 px at corners.  
- **Shadows** – 3 elevations:  
  – Rest: 0 dp 2 dp 4 dp 0 % #00000014  
  – Active: 0 dp 4 dp 12 dp 12 % #0000002E  
  – Modal: 0 dp 8 dp 24 dp 24 % #00000047

---

## 7. Motion & Micro-interactions

| Interaction                     | Duration | Easing | Notes |
|---------------------------------|----------|--------|-------|
| Window open/close               | 200 ms   | Out-expo | Fade + scale 90 % → 100 % |
| Notification slide              | 350 ms   | Out-cubic | Slides from top bar, auto-dismiss 4 s idle |
| Dock reveal (autohide)          | 200 ms   | In-out-cubic | Translate -64 px → 0 px |
| Toggle switch                   | 150 ms   | Out-back | 2 px track-slide, 16 px thumb |
| Pointer ripple (touch)          | 450 ms   | Linear | 48 dp circle from pointer coords, 8 % → 0 % opacity |

Accessibility: All motion respects `gtk-enable-animations=0` and `prefers-reduced-motion`.

---

## 8. Theming & Customisation Endpoints

- **Accent color override:** Users can pick any sRGB color via Settings → Appearance. Orange 500 remains default.  
- **Dark style preference:** Follows freedesktop color-scheme setting; apps must support `AdwStyleManager` for automatic switching.  
- **High-contrast:** Ships HC variant of Yaru with 4 px borders and 3× focus ring thickness.

---

## 9. New & Changed Components in 24.04 LTS

| Component         | Delta vs 22.04 | Specification Notes |
|-------------------|----------------|---------------------|
| **App Center**    | Flutter rewrite; snap-first, toggle for deb | Uses Yaru theme, 2-column responsive layout (< 900 px collapses to single).  |
| **Firmware Updater** | Split from Software | Dedicated 32 px device-category icons, wizard-style flow. |
| **Installer**     | Flutter front-end, Subiquity back-end | Live session inherits desktop theme; dark-mode toggle in accessibility panel.  |
| **GNOME 46**      | Adopted upstream | Ubuntu-specific extensions: Tiling Assistant, triple-buffering, color accent sync.  |
| **Global Menu**   | Removed | Application menus now live strictly inside header bars.  |

---

## 10. Accessibility Checklist (Mandatory)

- Minimum 4.5:1 text contrast (7:1 for 18 pt+).  
- Focus ring: 2 px Orange 500 solid, 2 px offset from control.  
- Keyboard nav order must match visual order.  
- All icons must have symbolic fallbacks for high-contrast mode.  
- Animations can be disabled via a single toggle (Settings → Accessibility).

---

## 11. Reference & Asset Links

- Yaru icon repository: https://github.com/ubuntu/yaru  
- Ubuntu Font: https://design.ubuntu.com/font  
- Color tokens (JSON): https://github.com/ubuntu/yaru.dart/blob/main/lib/src/colors.dart  
- GNOME HIG deltas: https://gitlab.gnome.org/Teams/Design/hig/-/issues?label_name%5B%5D=ubuntu-delta

---