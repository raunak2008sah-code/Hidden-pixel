# Hidden Pixel

Hidden Pixel is a production-ready browser application for image steganography. It hides text inside image pixels, optionally encrypts the payload with a password, and decodes Hidden Pixel images without uploading files to a server.

## Features

- Encode private messages into image pixels with least-significant-bit steganography.
- Decode standard and password-protected Hidden Pixel payloads.
- Optional AES-GCM encryption using the Web Crypto API.
- Local-only image processing with Canvas APIs.
- Capacity analysis before encoding.
- Lossless PNG export for encoded images.
- Responsive SaaS-style workspace for mobile, tablet, and desktop.
- Offline-capable Progressive Web App after the first successful load.
- Static-hosting support for GitHub Pages, Netlify, Vercel, and Cloudflare Pages.

## Screenshots

![Hidden Pixel interface preview](public/og-image.svg)

The application includes three primary views:

- Home: product entry point with privacy and encoding controls.
- Workspace: two-panel encoder and decoder dashboard.
- Features: capability matrix for security and browser-only processing.

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React icons
- Web Crypto API
- Canvas ImageData APIs
- Service Worker and Web App Manifest

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the local URL printed by Vite. The app supports direct local routes:

- `/`
- `/workspace`
- `/features`

## Build

```bash
npm run build
```

The production build is emitted to `dist/`.

## Preview

```bash
npm run preview
```

## Deployment

### GitHub Pages

GitHub Actions deploys automatically on pushes to `main` using `.github/workflows/deploy.yml`.

For project pages, the workflow sets the Vite base path from the repository name.

### Netlify

Netlify uses `netlify.toml`.

- Build command: `npm run build`
- Publish directory: `dist`

SPA routing is handled by `public/_redirects`.

For drag-and-drop deployment, run `npm run build` and upload the generated `dist/` folder.

### Vercel

Vercel uses `vercel.json`.

- Build command: `npm run build`
- Output directory: `dist`

### Cloudflare Pages

Cloudflare Pages can build from the repository with:

- Build command: `npm run build`
- Output directory: `dist`

`wrangler.toml` is included for CLI-based Pages deployment.

## Usage Guide

1. Open the workspace.
2. Upload a browser-supported image.
3. Choose Standard mode or Protected mode.
4. Enter a message.
5. In Protected mode, enter an encoding password.
6. Encode the image.
7. Download the generated PNG.
8. To decode, upload a Hidden Pixel image, enter the password if required, and run Decode.

## Security Features

- Files stay in the browser.
- No server upload is required.
- Protected mode encrypts the message before pixel encoding.
- AES-GCM provides authenticated encryption.
- PBKDF2 derives encryption keys from passwords with 250,000 iterations.
- Encoded output is exported as PNG to preserve exact pixel values.

## Encryption Explanation

Protected mode uses the browser Web Crypto API. The app derives an AES-GCM key from the password with PBKDF2, a random salt, and 250,000 SHA-256 iterations. It then encrypts the UTF-8 message with a random initialization vector. The encoded payload stores the Hidden Pixel header, salt, IV, and ciphertext inside RGB channel least-significant bits.

Standard mode stores UTF-8 text directly in the payload without encryption.

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Run `npm run build`.
4. Open a pull request with a clear summary and testing notes.

## License

MIT License. See [LICENSE](LICENSE).
