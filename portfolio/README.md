# Portfolio

My personal portfolio site. Built with React, Vite and Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

`npm run build` creates the production site in `dist/`. `npm run lint` checks the code.

## Updating the content

Almost everything on the site comes from one file: `src/data/portfolio.js`.

| I want to change | Edit |
| --- | --- |
| Name, intro, email, GitHub, LinkedIn | `profile` |
| About me, chess and gym text | `about` |
| Skills | `skills` |
| CodeDojo | `featuredProject` |
| Other projects | `projects` |
| LeetCode count, timeline, what I'm learning | `progress` |
| Currently exploring | `exploring` |
| Degree, CGPA, certificates | `education` |
| "What I'd bring to your team" | `contact` |

**Add a project:** copy an object in `projects`, change the values and pick a `size` (`wide`, `card` or `small`). Put its screenshot in `public/projects/`. A 4:3 image around 1200 x 900 works best.

**Update the resume:** replace `public/Pranjal_Raj_Jha_Resume.pdf` and keep the same file name.

**Change the colours:** edit the `@theme` block at the top of `src/index.css`.

The page title and the description that search engines show are in `index.html`.

## Structure

```text
src/
├── App.jsx            # Order of the sections
├── index.css          # Colours, fonts and shared button/card styles
├── data/portfolio.js  # All the content
└── components/        # One file per section, plus a few shared pieces
```

## Deploying on Vercel

This folder sits inside the Swiggy Clone repository, so it needs its own Vercel project:

1. Import the repository again as a new project.
2. Set **Root Directory** to `portfolio`.
3. Deploy. Vercel detects Vite by itself.

The existing Swiggy Clone project keeps working as before.
