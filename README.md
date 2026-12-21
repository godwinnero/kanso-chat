# Kanso

A static Kanso waitlist site with clean page routes and a small Rust HTTP server.

## Project layout

- `index.html`: home page
- `pages/`: the secondary page documents
- `public/assets/`: shared page CSS and navigation script
- `public/images/`: SVG artwork
- `src/main.rs`: optional Rust server

## Run with Vite

```sh
npm install
npm run dev
```

## Run with Python

```sh
python3 -m http.server 8000
```

## Run with Rust

```sh
cargo run
```
