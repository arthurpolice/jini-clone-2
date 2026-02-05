# Visual Design Guide

This guide captures the visual design decisions for the site. Each section
will specify layout, typography, color, and component behaviors so the
implementation can be verified against the Figma source.

## Project Definition

- Site purpose: front page for a developer agency
- Motion: multiple moving animations defined here and in Figma
- Imagery: many design images sourced from Figma assets

## Figma Sources

- Color palette: https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=12-784&m=dev
- Typography system: https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=10-1938&m=dev
- Components (navbar, footer, inputs, buttons): https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=229-16324&m=dev
- Icons: https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=235-3695&m=dev
- Full page (reference): https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=1-6044&m=dev
- Full page (mobile reference): https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=1-20648&m=dev

## Sections

### Banner

- Figma: https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=1-20249&m=dev
- Description: marquee-style text rolling over a banner image
- Text: "Navigating the world of web development can be both costly and complex."
- Color treatment: text is white when over the image and black when not over the image

### Centered Text Divider

- Figma: https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=1-20257&m=dev
- Description: simple divider section with centered text

### Services

- Figma: https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=1-20263&m=dev
- Description: use the Figma design for layout and content specifics

### Our Work

- Figma (mobile): https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=1-20695&m=dev
- Figma (desktop): https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=1-20300&m=dev
- Layout: carousel on desktop; vertical column on mobile with 4 featured projects
- Motion: start items centered, move older items left as the user scrolls right
- Opacity: centered item animates 50% -> 100% over 0.8s; items leaving center animate 100% -> 50% over 0.8s

### Our Clients

- Figma: https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=1-20235&m=dev
- Assets: 7 client icons (download from Figma)
- Layout: 4 icons on top row, 3 on bottom row aligned to the gaps between the top icons

### Team Members

- Figma: https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=1-20387&m=dev
- Content: image of two team members as shown in the design

### Our Clients / Team Members Parallax

- Interaction: Team Members section scrolls over the Our Clients section
- Color shift: Our Clients section transitions to grey over 0.5s during the overlap

### CTA

- Figma: https://www.figma.com/design/cGaz6FkBfkKtH8QYOXxMfW/-Eug--Jini_Web-Design?node-id=1-20400&m=dev
- Content: large text with two font intensities and differing sizes
- Interaction: hover on "Get in touch" animates an underline from left to right

## Technology

- Framework: Next.js 15.2.3 (App Router)
- UI library: React 19.0.0
- Language: TypeScript 5.8.2 (strict)
- Styling: Tailwind CSS 4.0.15 with PostCSS 8.5.3
- Linting: ESLint 9.23.0 with `eslint-config-next` 15.2.3
- Formatting: Prettier 3.5.3 with `prettier-plugin-tailwindcss` 0.6.11
- Validation: Zod 3.24.2 and `@t3-oss/env-nextjs` 0.12.0
- Package manager: pnpm 10.4.1
