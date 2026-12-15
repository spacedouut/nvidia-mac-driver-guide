# NVIDIA macOS Driver Guide

Documentation site for NVIDIA GPU support, drivers, and troubleshooting on macOS.

## Local development

```sh
npm install
npm run docs:dev
```

## Build

```sh
npm run docs:build
npm run docs:preview
```

The site source lives in [`docs/`](docs/). GitHub Actions builds and deploys it to GitHub Pages when changes are pushed to `main`.
