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

## Public deployment

This project is ready to deploy with GitHub Pages.

1. Create a GitHub repository for the project and push this repository to it.
2. Enable GitHub Pages for the repository in the repository settings.
3. If this is a project page, the public URL will be `https://<username>.github.io/<repository>/`.
4. If this is a user/organization page repository named `<username>.github.io`, the site will be available at `https://<username>.github.io/`.

The repository already includes a GitHub Actions workflow to build and publish the `dist/` directory automatically on push.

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