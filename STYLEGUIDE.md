# HiringTrust style guide

## Font
**Poppins** (Google Fonts), fallback `system-ui, sans-serif`. Weights: 400 body, 600 buttons and labels, 700 headings and logo.

| Use | Desktop | Mobile | Weight | Line height |
|---|---|---|---|---|
| Hero heading | 46px | 32px | 700 | 1.2 |
| H1 | 28px | 28px | 700 | 1.2 |
| H2 | 18px | 18px | 700 | 1.5 |
| Stat number | 30px | 30px | 700 | 1.5 |
| Body | 14px | 14px | 400 | 1.5 |
| Tag | 12px | 12px | 400 | 1.5 |

## Colours
| Name | Hex | Use |
|---|---|---|
| Ink | #10233F | text, top bar |
| Trust green | #0F7B5F | buttons, active link, logo |
| Mint | #E1F3EC | hero, active sidebar item |
| Active line | #35D3A4 | top bar underline |
| Gold | #E8A317 | premium |
| Danger | #B83A3A | delete, errors |
| Paper | #F4F7F6 | page background |
| Muted | #5B6B7F | small text |
| Border | #D9E2E0 | cards |

## Logo
Files are in `logo/`: `logo` for light backgrounds, `logo-white` for dark, `icon` for small spaces. SVG and transparent PNG. Leave space around it of at least half the icon's height. Don't stretch or recolour it.

## Components
- Spacing: 4, 8, 12, 16, 24, 32px
- Radius: buttons and inputs 8px, cards 12px, tags fully round
- Primary button: green, white text. Hover #0B614B, pressed #08483A
- Secondary button: white, ink text, border #B9C7C4
- Input focus: 2px green border
- Active link: mint fill in sidebar, underline in top bar
- Mobile: 600px and below


Tailwind's `sm:` starts at 640px.
