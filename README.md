# Akash V — Personal Developer Portfolio Website

A modern, high-performance personal developer portfolio website built strictly in **pure HTML5, CSS3, and Vanilla JavaScript (ES6+)** with **zero dependencies, zero frameworks, and zero build steps required**.

Features a dark futuristic aesthetic with **neon cyan (`#00F5F5`)**, **electric blue (`#00CFFF`)**, and **purple accents (`#8B00FF`)**, complete with an interactive **MY TECH UNIVERSE** 3D solar constellation, custom instant preloader, skills radar, dynamic project showcase modals, and contact channels.

---

## 🌌 My Tech Universe (Interactive 3D Solar Model)

The portfolio includes **My Tech Universe**, a native HTML5 Canvas and CSS orbital constellation model situated between the Skills and Projects sections:

### 🪐 Interactive Technology Planets
1. **Python** (`Orbit III • Algorithmic Core`) — Proficient / Core Focus
2. **HTML and CSS** (`Orbit I • Foundational Web`) — Production-Ready / Strong Foundation
3. **JavaScript** (`Orbit I • Dynamic Frontend`) — Advanced Working Knowledge
4. **React.js** (`Orbit II • Component Systems`) — Actively Practicing / Intermediate
5. **SQL and Databases** (`Orbit II • Relational Data`) — Solid Working Knowledge
6. **Git and GitHub** (`Orbit III • Version Control`) — Proficient Daily Driver
7. **NumPy and Pandas** (`Orbit IV • Data Engineering`) — In Progress / Project Application
8. **Machine Learning** (`Orbit IV • Intelligent Systems`) — Specialization Focus / B.Tech CSE (AI & ML)
9. **Generative AI** (`Orbit V • Frontier Intelligence`) — Actively Exploring / Emerging Focus

### ✨ Key Interactive Features
- **Central Core Sun ("AKASH V // CORE")**: Pulsating solar corona with dynamic radial gradients and solar flares.
- **5 Concentric 2.5D Orbits**: Elliptical orbital tracks with perspective tilt and traveling action-potential synapse pulses.
- **Interactive Constellation Lines**: Glowing synapses connecting related technologies (e.g. Python ↔ NumPy/Pandas ↔ Machine Learning ↔ Generative AI).
- **Interactive Planet Detail Panel**: Glassmorphism drawer displaying technology name, honest learning status, category, detailed description, relevant skill chips, and related portfolio projects.
- **Category Filter Pills**: Filter orbits instantly by *All Systems (9)*, *AI & Data Science (4)*, *Web & Frontend (3)*, or *Core & Systems (2)*.
- **Universe Control Bar**: Reset View button to restore camera position and Pause/Resume toggle for orbital motion.
- **Quick-Access Planet Selector**: Direct one-tap pill strip below the stage for mobile devices and quick navigation.
- **Keyboard & Screen-Reader Accessibility**: Full `ArrowLeft` / `ArrowRight` cycling, `Escape` key close, and screen-reader accessible summary cards.
- **Reduced Motion Support**: Automatically pauses orbit rotations if `prefers-reduced-motion: reduce` is detected.
- **Viewport Optimization**: Animation frame loop automatically pauses via `IntersectionObserver` when scrolled offscreen to conserve CPU and battery.

## 🚀 How to Run Locally

Because this website is built purely in standard HTML5, CSS3, and Vanilla JavaScript, it runs immediately without installing Node.js, npm, or any build tools:

### Option 1: Direct File Opening
Double-click `index.html` or open it directly in any modern browser (Chrome, Edge, Firefox, Safari, Brave).

### Option 2: VS Code Live Server
Right-click `index.html` in VS Code and select **"Open with Live Server"**.

### Option 3: Lightweight Local Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .
```
Then open `http://localhost:8000/`.

---

## 🌐 GitHub Pages Deployment (Step-by-Step)

Deploy this portfolio to GitHub Pages for free in under 2 minutes:

1. **Initialize Git & Commit**:
   ```bash
   git init
   git add .
   git commit -m "Deploy Akash V portfolio with My Tech Universe"
   ```

2. **Create a GitHub Repository**:
   - Go to [github.com/new](https://github.com/new).
   - Name your repository (e.g., `portfolio` or `smartakashcode.github.io`).
   - Set visibility to **Public**.

3. **Push Code to GitHub**:
   ```bash
   git remote add origin https://github.com/<your-username>/portfolio.git
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages**:
   - In your GitHub repository, click **Settings** > **Pages** (in the left sidebar).
   - Under **Build and deployment > Source**, select **Deploy from a branch**.
   - Under **Branch**, select `main` and folder `/ (root)`.
   - Click **Save**.
   - Your website will be live at `https://<your-username>.github.io/portfolio/` within 60 seconds!

---

## ⚡ Vercel Deployment (Zero-Config Static)

Deploy this portfolio to Vercel in 1 click:

### Via Vercel Web Dashboard:
1. Push your code to GitHub.
2. Go to [vercel.com](https://vercel.com) and log in.
3. Click **"Add New..."** > **"Project"**.
4. Import your portfolio GitHub repository.
5. In the configuration screen:
   - **Framework Preset**: Select **Other**.
   - **Root Directory**: `./` (leave default).
   - **Build Command**: Leave empty (no build step needed).
   - **Output Directory**: Leave empty.
6. Click **Deploy**.
7. Vercel will deploy your website instantly with a global edge CDN URL (e.g., `https://portfolio-akash-v.vercel.app`).

### Via Vercel CLI:
```bash
npx vercel
```
Accept default settings (`Framework: Other`, `Build Command: None`).

---

## 📁 Project Structure

```
portfolio/
├── index.html              # Main semantic HTML5 structure, navigation & sections
├── css/
│   └── style.css           # Complete responsive stylesheet, design system & universe styles
├── js/
│   └── script.js           # Pure JavaScript logic, 3D universe canvas & interactions
├── projects/               # Project preview images & portfolio screenshots
│   ├── ai-vision.jpg
│   ├── dental-care.jpg
│   ├── function-hall.jpg
│   ├── monaa-medcenter.jpg
│   ├── profile-img.png
│   └── tulip-hospitals.jpg
├── favicon.svg             # Custom portfolio favicon
├── icons.svg               # SVG icons sprite
├── profile-img.png         # Circular profile portrait
├── profile.jpg             # High-res profile photograph
├── resume-akash-v.pdf      # Resume download asset
└── README.md               # Documentation & deployment guide
```

---

## 🛠️ Technology Stack & Compliance

- **HTML5**: Semantic tags (`<header>`, `<nav>`, `<section>`, `<aside>`, `<canvas>`, `<footer>`).
- **CSS3**: Custom properties (CSS variables), Flexbox, CSS Grid, keyframes, glassmorphism, responsive media queries.
- **Vanilla JavaScript (ES6+)**: Native Canvas 2D context, requestAnimationFrame, IntersectionObserver, Touch API, Event Delegation.
- **Zero Dependencies**: No React, Vue, Angular, TypeScript, Tailwind, Bootstrap, npm packages, or external CDN scripts.
- **100% Static**: Instant deployment to GitHub Pages, Vercel, Netlify, or any static host.
