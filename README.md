# Reem Zaheen Design & Print

A Vite + React + Tailwind website project with a real WebGL background built with @react-three/fiber and @react-three/drei.

## Setup

1. Open a terminal in `c:\Users\Reem\Downloads\reem-zaheen-site`
2. Run:

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Then open the address shown in the terminal, usually `http://localhost:4173`.

## Public international preview

If you want the site to be reachable from anywhere, run the dev server and then start a public tunnel.

```bash
npm run dev
npm run tunnel:serveo
```

After the tunnel command connects, it will print a public URL like `https://<random>.serveousercontent.com` that anyone can open from any network.

> Note: Serveo is a free temporary tunnel service. The public URL changes each time you start it.

## Build for production

```bash
npm run build
```

## Files created

- `package.json`
- `vite.config.ts`
- `tsconfig.json`
- `tailwind.config.js`
- `postcss.config.js`
- `index.html`
- `src/main.tsx`
- `src/App.tsx`
- `src/index.css`

This project is ready for your edits and direct deployment once dependencies are installed