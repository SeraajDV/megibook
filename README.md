# megibook

A reading tracker where you add books and see your progress through each one.

**Live demo:** https://megibook.netlify.app

## Overview

Add a book with its title, total pages and pages read. Each book is shown as a card with a progress bar and a "Not started" or "Completed" label where relevant. Books are stored in the browser's `localStorage`.

## Features

- Add books through a drawer form
- Form validation with Zod (title required, total pages at least 1, pages read at least 0)
- Progress bar per book showing pages read out of total pages
- Empty state with a Lottie animation when there are no books
- Data persisted in `localStorage`

## Tech stack

- React 18, TypeScript and Vite
- Tailwind CSS with shadcn/ui-style components (Radix UI, `vaul`)
- `react-hook-form` and `zod`
- `lottie-react`, `lucide-react`
- ESLint

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build to dist/
npm run preview   # preview the production build
npm run lint      # run ESLint
```

No environment variables are needed.

## Project structure

```
src/
  context/        BookContext (state and localStorage sync)
  components/     Header, BookList, Book, BookForm, AddBookDrawer, NoBooks
  components/ui/  Reusable UI primitives
  assets/         Lottie animations
```

## Deployment

Deployed on Netlify. Use `npm run build` as the build command and `dist` as the publish directory.
