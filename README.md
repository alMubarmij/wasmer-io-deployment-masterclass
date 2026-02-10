# Wasmer.io Deployment Masterclass

[aureliabutton]

A comprehensive, professionally designed educational Single Page Application (SPA) and Progressive Web App (PWA) dedicated to teaching Arabic-speaking developers how to deploy applications using the Wasmer.io edge cloud platform.

This guide covers CLI installation across operating systems (Windows, Mac, Linux), deployment workflows, error handling, and specific deep-dive tutorials for popular frameworks like WordPress, Laravel, Python/Django/Flask, and modern JS frameworks (Next.js, Astro, Gatsby).

## Features

- **Comprehensive CLI Guides**: Step-by-step installation and usage instructions for Windows, Linux, and Mac.
- **Framework Specific Tutorials**: Detailed deployment guides for WordPress, Laravel, Python, Django, Flask, Next.js, Astro, Gatsby, and more.
- **Offline Capable (PWA)**: Built as a Progressive Web App with Service Worker support for offline access to documentation.
- **Bilingual Design**: Optimized for Arabic content (RTL) with distinct, LTR code blocks for technical commands.
- **Modern UI/UX**: Features a "Modern Clean Tech" aesthetic with dark/light mode support, smooth animations, and responsive layout.
- **Client-Side Search**: Instant search functionality powered by Fuse.js to find error codes and guides quickly.

## Tech Stack

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS, ShadCN UI, Framer Motion
- **Routing**: React Router DOM
- **State Management**: Zustand
- **Search**: Fuse.js
- **Icons**: Lucide React
- **Runtime**: Cloudflare Workers (Edge)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (v1.0.0 or higher)
- Node.js (v18 or higher recommended)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/wasmer-deploy-guide-ar.git
   cd wasmer-deploy-guide-ar
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Start the development server:
   ```bash
   bun run dev
   ```

The application will be available at `http://localhost:3000`.

## Development

### Project Structure

- `/src`: Main application source code
  - `/components`: Reusable UI components (ShadCN + Custom)
  - `/pages`: Route components
  - `/hooks`: Custom React hooks
  - `/lib`: Utility functions and configurations
- `/worker`: Cloudflare Worker backend logic (if applicable)

### Building for Production

To create a production build:

```bash
bun run build
```

This command generates a static build in the `dist` directory, ready for deployment.

## Deployment

This project is configured to be deployed on Cloudflare Workers.

### One-Click Deployment

[aureliabutton]

### Manual Deployment

1. Authenticate with Cloudflare:
   ```bash
   npx wrangler login
   ```

2. Deploy the project:
   ```bash
   bun run deploy
   ```

## License

This project is licensed under the MIT License.