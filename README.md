# Solana landing page clone

A copy of the [solana.com](https://solana.com/) landing page, built to practise layout and animation in React.

**[Live demo](https://muhammadhussain29.github.io/solana-landing-clone/)**

![The full landing page](Preview/preview.jpg)

## Features

- Navbar with dropdowns on desktop, an animated menu on phones and a search panel
- News slider with arrows, dots and autoplay
- Community, network data, case study and growth sections
- Animations made with GSAP
- Works on phones and desktops

The numbers in the network data section are fixed sample values, and the transaction counter only counts up in the browser.

## Built with

React 19, Vite, Tailwind CSS 4, GSAP and React Icons.

## Run it locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/muhammadhussain29/solana-landing-clone.git
cd solana-landing-clone
npm install
npm run dev
```

Vite prints the address, usually `http://localhost:5173/solana-landing-clone/`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist` |
| `npm run preview` | Serves the build |
| `npm run lint` | Runs ESLint |
| `npm run deploy` | Builds and publishes to GitHub Pages |

## Project structure

```
src/
├── components/
│   ├── layout/     Navbar, search panel and footer
│   ├── sections/   The sections of the page
│   └── ui/         Cards and boxes used by the sections
├── fonts/
├── pages/Home.jsx
└── index.css
```

## Author

[Muhammad Hussain](https://www.linkedin.com/in/muhammad-hussain-mughal-213069248/)

This project is for learning only and isn't affiliated with the Solana Foundation. The Solana name, logo and images belong to their owners.
