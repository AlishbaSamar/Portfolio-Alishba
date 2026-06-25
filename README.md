# Alishba Samar Portfolio

Professional portfolio website built with Next.js 14 App Router, TypeScript, and Tailwind CSS.

## Setup

1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

3. Open `http://localhost:3000`

## Build

```bash
npm run build
```

## Deployment

Deploy to Vercel by connecting the repository and using the default Next.js build settings. Ensure the `app` directory is recognized and the root build command is `npm run build`.

## Project Structure

- `app/` - main page and global layouts/styles.
- `components/sections/` - Hero, About, Skills, Projects, Experience, Education, Contact.
- `components/ui/` - Navbar, Footer, reusable UI components.
- `data/portfolio.ts` - typed content for the website.
- `public/cv.pdf` - CV placeholder file.

## Notes

- Smooth scroll is enabled via CSS.
- Project content and links are managed in `data/portfolio.ts`.
- Replace the profile placeholder with a real image by swapping the component content.
