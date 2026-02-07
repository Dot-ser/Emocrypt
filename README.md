![Screenshot](./.assets/web.png)

## EmoCrypt

EmoCrypt is a client-side emoji cipher editor that encrypts text in your browser and renders the ciphertext as emojis. It uses AES-256-GCM with a PBKDF2-derived key so you can share encrypted text without exposing the original message.

## Features

- Client-side encryption and decryption only (no server storage).
- AES-256-GCM with PBKDF2 key derivation.
- Emoji-safe transport format for copy/paste.
- Theme toggle (light, dark, system).
- Clear feedback with toasts and copy-to-clipboard helpers.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Web Crypto API

## Screenshots 👇🏻
<details align="center">

> Website View

![ss](./.assets/web.png)

> Dark Theme

![Dark](./.assets/bg-dark-web.png)

> Mobile View

![MOB](./.assets/mob-web.png)

> Mobile Dark Theme

![DARK MOB](./.assets/bg-dark-mob-web.png)

</details>

## How It Works

1. The secret key is converted into a cryptographic key with PBKDF2 (SHA-256, 100,000 iterations).
2. The message is encrypted using AES-256-GCM in the browser.
3. The IV is prepended to the ciphertext, then the bytes are converted to a base64 string.
4. Base64 characters are mapped to a fixed emoji set for safe transport.

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Install

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Build and Start (Production)

```bash
npm run build
npm run start
```

## Usage

### Encrypt

1. Enter a secret key.
2. Type your message.
3. Click "Encrypt to Emoji".
4. Copy the emoji ciphertext.

### Decrypt

1. Paste the emoji ciphertext.
2. Enter the same secret key.
3. Click "Decrypt Message".

## Project Structure

- app/ - Next.js App Router pages and layout
- components/ - UI components (theme toggle, toast, key prompt)
- lib/ - Crypto and emoji encoding helpers
- public/ - Static assets

## Security Notes

- Anyone with the key can decrypt the emojis. Treat it like a password.
- Do not reuse your key across services.
- Messages are never sent to a backend, but clipboard and browser extensions can still access your local data.

## Scripts

- npm run dev - Start the dev server
- npm run build - Build for production
- npm run start - Run the production server
- npm run lint - Run ESLint


<p align="center"> Developed by DOT-007 </p>
