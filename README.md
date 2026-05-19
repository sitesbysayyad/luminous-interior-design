<div align="center">
  <img width="1200" height="475" alt="Luminous Interior Banner" src="https://sitesbysayyad.com/Logo.png" />

  # 🌟 Luminous Interior Design

  **Crafting Bespoke Luxury Living Spaces with Unmatched Elegance**

  [![React](https://img.shields.io/badge/React-19.0-blue?logo=react&logoColor=white&style=flat-square)](https://react.dev)
  [![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white&style=flat-square)](https://vitejs.dev)
  [![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?logo=tailwind-css&logoColor=white&style=flat-square)](https://tailwindcss.com)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white&style=flat-square)](https://www.typescriptlang.org)
  [![License](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

  <p align="center">
    <a href="https://luminosinterior.nichesite.org/"><strong>🌐 View Live Project Demo</strong></a>
  </p>
</div>

---

## ✨ Project Overview

**Luminous Interior** is a premium, single-page portfolio application designed for a luxury interior design and real estate construction studio. The application showcases elegant layout designs, pricing guidelines, architectural modules, and custom project locations. 

Built with **React 19**, **Vite 6**, and **Tailwind CSS v4**, the user interface provides a state-of-the-art visual presentation with smooth gradients, glassmorphism, responsive sections, and fluid micro-animations powered by **Motion**.

---

## 🚀 Key Features

*   **💎 Premium Aesthetics:** Implements a sophisticated dark and light theme palette matching high-end design sensibilities.
*   **📐 Architectural Services Showcase:** Sections highlighting elite interiors, modern styling options, turnkey real estate development, and luxury estates.
*   **💰 Interactive Price Guides:** Clear formatting for various spaces (e.g. PVC paneling, fluted panels, premium building construction, and luxury villas) to give clients transparent cost expectations.
*   **🌓 Smooth Theme Switching:** Integrated light/dark mode configuration using React state and Tailwind CSS classes, matching user system settings or custom preferences.
*   **🍃 Fluid Micro-Animations:** Leveraging `motion/react` for elegant scroll-reveals, responsive hover actions on cards, and animated logo lines.
*   **📍 Location Grid & Distances:** Visually charts the brand presence and logistical coverage mapping.
*   **📱 fully Responsive Design:** Pixel-perfect layouts across mobile, tablet, and desktop viewports, with collapsible structures and adaptable typography.

---

## 🛠️ Technology Stack

| Technology | Category | Purpose |
| :--- | :--- | :--- |
| **React 19** | Core Library | UI construction, state management, and componentization. |
| **Vite 6** | Build Tool | Lightning-fast Hot Module Replacement (HMR) and optimized building. |
| **Tailwind CSS v4** | Styling System | Modern styling utilizing css-in-css variables, custom themes, and utility classes. |
| **Motion** | Animation Library | Declarative animations and physics-based motion for elements. |
| **TypeScript** | Language | Type safety, enhanced IDE auto-completion, and code reliability. |
| **Lucide React** | Icons | Crisp, outline SVG icons. |

---

## 📂 Project Structure

```bash
luminous-interior-design/
├── src/
│   ├── App.tsx          # Main component housing all portfolio sections & cards
│   ├── index.css        # Tailwind v4 configuration, Google Fonts imports, and theme styles
│   ├── main.tsx         # Application entry point rendering React DOM
│   └── vite-env.d.ts    # TypeScript environment references
├── dist/                # Production build artifacts (compiled output)
├── package.json         # Project manifests, dependencies, and script declarations
├── tsconfig.json        # TypeScript compiler specifications
└── vite.config.ts       # Vite bundler options, plugins, and port settings
```

---

## ⚙️ Getting Started & Run Locally

Follow these instructions to run the application on your local machine.

### Prerequisites
Make sure you have **Node.js** installed on your system.

### Installation Steps

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/your-username/luminous-interior-design.git
    cd luminous-interior-design
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Setup Environment Variables:**
    If you integrate custom features (like Gemini API), copy `.env.example` to `.env.local` and add your keys:
    ```bash
    cp .env.example .env.local
    # Edit .env.local to include your GEMINI_API_KEY if needed.
    ```

4.  **Run Development Server:**
    ```bash
    npm run dev
    ```
    The application will be served locally on `http://localhost:3000`.

5.  **Build for Production:**
    ```bash
    npm run build
    ```
    This builds the production-ready assets into the `dist` folder.

---

## 🎨 Styling Details

This project leverages the brand-new **Tailwind CSS v4** styling framework:
*   **CSS Theme Customization:** Built-in variables defined directly in `src/index.css` inside the `@theme` block.
*   **Fluid Animations:** Transitions for light/dark mode are defined globally in `index.css` to allow smooth 0.4s fades.
*   **Glassmorphic Navbars:** Uses `backdrop-filter` alongside transparency controls to render a premium frosted-glass aesthetic.

---

## 🤝 Attribution & Credits

*   **Designed & Developed by:** [Sites by Sayyad](https://sitesbysayyad.com/)
*   **Stock Photography:** [Unsplash](https://unsplash.com/)

---

<div align="center">
  <sub>Created with ❤️ for luxury space designing.</sub>
</div>
