# Amir's Portfolio — Next.js 14

A professional academic portfolio for **Amir**, Applied Chemist & Educator.

## Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Google Fonts**: Playfair Display (display) + Source Serif 4 (body) + JetBrains Mono

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customizing Content

All portfolio data is in one file:

```
src/app/data.ts
```

Edit it to fill in real details:
- `profile` — name, email, location, LinkedIn, ORCID, summary
- `education` — degrees, institutions, GPA
- `experience` — roles, organizations, bullet points
- `publications` — journal articles with DOIs
- `projects` — research projects with tags
- `skills` — proficiency levels (0–100)
- `awards` — honors and conference participation
- `references` — academic/professional references

## Replacing the Avatar

Replace the placeholder circle in `page.tsx` (search for `"A"` in the hero section) with an `<Image>` component pointing to a photo placed in `/public/avatar.jpg`.

```tsx
import Image from "next/image";
// ...
<Image src="/avatar.jpg" alt="Amir" width={140} height={140} style={{ borderRadius: "50%" }} />
```

## Build for Production

```bash
npm run build
npm start
```

## Deploy

Works out of the box on **Vercel** — just push to GitHub and connect the repo.
