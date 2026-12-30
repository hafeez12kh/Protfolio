# Hafeez KH — Portfolio

A light-themed, responsive personal portfolio for Hafeez KH — Python Full-Stack Developer | Django & REST APIs, built with React, Vite, and Tailwind CSS.

## Project structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.example
├── public/
│   ├── favicon.svg
│   ├── hafeez-portrait.jpg
│   └── Hafeez_KH_Resume.pdf
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── portfolioData.js      # All content lives here — edit this file to update text
    └── components/
        ├── Container.jsx
        ├── SectionHeading.jsx
        ├── Reveal.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── ProjectCard.jsx
        ├── Experience.jsx
        ├── Education.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

## Install dependencies

```bash
cd portfolio
npm install
```

## Run locally

```bash
npm run dev
```

This starts Vite's dev server (usually at `http://localhost:5173`) with hot reload.

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Configuration & Setup

### 1. Contact form
The form works with no setup: it opens the visitor's email app with the message filled in, and offers Gmail and a copy-address button as backups.

To receive messages directly instead, create a form on [Formspree](https://formspree.io) and add its URL as `VITE_FORMSPREE_URL`:
- **On Vercel:** Project → Settings → Environment Variables, then redeploy.
- **Locally:** copy `.env.example` to `.env` and add the URL there.

### 2. Resume PDF
Place your resume PDF named `Hafeez_KH_Resume.pdf` inside the `public/` directory. The "Download Resume" buttons across the Navbar, Hero, and Footer are wired to `/Hafeez_KH_Resume.pdf`.

### 3. Social & Repository Links
All links are configured directly in `src/data/portfolioData.js`:
- GitHub: [https://github.com/hafeez12kh](https://github.com/hafeez12kh)
- LinkedIn: [https://linkedin.com/in/hafeez-kh](https://linkedin.com/in/hafeez-kh)
- Email: [hafeez12kh@gmail.com](mailto:hafeez12kh@gmail.com)
- Project Repositories:
  - IqraaMart: [https://github.com/hafeez12kh/iqraamart-ecommerce-backend](https://github.com/hafeez12kh/iqraamart-ecommerce-backend)

## Notes

- All content reflects the resume of Hafeez KH (Python Full-Stack Developer | Django & REST APIs).
- Colors, type, and spacing are defined as design tokens in `tailwind.config.js`.
- Animations respect `prefers-reduced-motion`.
