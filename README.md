# Clarenn Pacardo | Virtual Assistant Portfolio

A clean, responsive portfolio website for **Clarenn Pacardo**, a Virtual Assistant specializing in **Customer Support**, **Client Communication**, and **Customer Experience**.

## Features

- **Responsive Editorial Layout**: Built with React, TypeScript, and Tailwind CSS v4.
- **3-Mode Theme Switcher**: Supports Light, Dark, and System theme preferences persisted in `localStorage`.
- **Service & Process Showcase**: Highlights core support services and a 4-step workflow (`Understand`, `Communicate`, `Assist`, `Follow Through`).
- **Interactive Client-Fit Quiz**: Helps prospective clients identify their support priorities and pre-fills their inquiry message.
- **Contact Panel**: Includes client-side form validation, one-click email copying, and direct `mailto:` contact.

## Deploying to GitHub Pages

This repository includes a pre-configured GitHub Actions workflow at `.github/workflows/deploy.yml` that installs dependencies with `npm install --legacy-peer-deps`, runs type-checking, builds the production bundle into `./dist`, and deploys directly to GitHub Pages.

### Setup Steps

1. Push this repository to GitHub with `main` as your default branch.
2. Open your repository on GitHub and go to **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push a commit to `main` (or trigger **Deploy to GitHub Pages** manually from the **Actions** tab).

> **Note:** `vite.config.ts` automatically adapts the `base` path via `VITE_BASE_PATH` in the workflow, so your site works whether you publish it as a project repository (`https://<username>.github.io/<repo-name>/`) or a user site (`https://<username>.github.io/`).

## Local Development

### Prerequisites

- Node.js 20+
- npm 10+

### Commands

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start local development server on port 3000
npm run dev

# Run TypeScript type check
npm run lint

# Build production static files into ./dist
npm run build
```

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages build & deploy workflow
├── src/
│   ├── components/                # Modular UI sections (Header, Hero, About, Services, etc.)
│   ├── data/portfolioData.ts      # Structured portfolio content & quiz questions
│   ├── App.tsx                    # Theme state, scroll-spy, and inquiry pre-fill logic
│   ├── index.css                  # Tailwind CSS v4 theme tokens & custom dark variant
│   └── main.tsx                   # React entry point
├── index.html                     # Document metadata, fonts, and pre-paint theme script
└── vite.config.ts                 # Vite configuration with configurable GitHub Pages base path
```

## Contact

For inquiries, reach out directly at [clarennpacardo.va@gmail.com](mailto:clarennpacardo.va@gmail.com).
