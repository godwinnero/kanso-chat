# Kanso

A small React and TypeScript waitlist site for Kanso.

## Run the site

```sh
npm install
npm run dev
```

Vite prints the local address, usually `http://localhost:5173`. The home page and the About, How it works, and What we leave out views share one React entry in `src/App.tsx`.

## Build

```sh
npm run build
```

## Optional Rust static server

After building the site, run `cargo run` to serve the `dist/` output at `http://127.0.0.1:3000`.
