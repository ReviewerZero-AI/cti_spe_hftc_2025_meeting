# CTI RSNA 2025 Meeting — ReviewerZero Viewer

A static web application that displays AI-generated reviews of academic conference submissions. Built with Next.js, it reads JSON data files at build time and produces a fully static site that can be deployed to GitHub Pages (or any static host).

The current instance shows RSNA 2025 Education Exhibits and Scientific Sessions reviewed by [ReviewerZero](https://reviewerzero.ai), but the architecture is designed to work with **any JSON dataset** that follows the expected schema.

**Live site:** <https://reviewerzero-ai.github.io/cti_rsna_2025_meeting/>

---

## Table of contents

1. [How the app works](#how-the-app-works)
2. [Project structure](#project-structure)
3. [Getting started](#getting-started)
4. [Data format](#data-format)
5. [Adapting for a new dataset](#adapting-for-a-new-dataset)
6. [Deployment](#deployment)

---

## How the app works

```
JSON files in ./data/
        │
        ▼
  Pre-build script          (scripts/normalize-plagiarism.mjs)
  cleans & normalizes data
        │
        ▼
  Next.js static build      (next build with output: "export")
  imports JSON at build time
  generates all HTML pages
        │
        ▼
  Static site in ./out/      (ready to deploy anywhere)
```

1. **Data lives in `./data/`** — Raw JSON arrays, one file per session type. Each item in the array represents a single submission with its metadata and ReviewerZero analysis.

2. **Pre-build normalization** — Before the build, a Node.js script (`scripts/normalize-plagiarism.mjs`) runs over the JSON files and applies business rules (e.g., flagging plagiarism when the matched percentage exceeds 5%). This step modifies the JSON files in place.

3. **Build-time data loading** — The data layer (`src/lib/rsna-data.ts`) imports the JSON files directly as ES modules. Next.js bundles this data into the static HTML at build time. There is no runtime server or API.

4. **Static page generation** — The home page lists all sessions. Each session also gets its own detail page at `/session/[id]`, pre-generated via `generateStaticParams()`. The final output is a folder of plain HTML/CSS/JS files.

5. **Client-side filtering** — On the home page, users can search and filter sessions by title, author, topic, session type, AI classification, plagiarism status, and issue severity. Filter state is stored in URL query parameters via the `nuqs` library, so filtered views are shareable.

6. **Organizer mode** — A toggle reveals additional metrics and detail sections (venue fit scores, AI text detection, plagiarism highlighting) intended for conference organizers reviewing submissions.

---

## Project structure

```
├── data/
│   └── RSNA/                          # JSON data files (one per session type)
│       ├── RSNA2025_EducationExhibits_reviewed.json
│       └── RSNA2025_ScientificSessions_reviewed.json
├── scripts/
│   └── normalize-plagiarism.mjs       # Pre-build data normalization
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout (fonts, providers, navbar)
│   │   ├── page.tsx                   # Home page — session list
│   │   ├── session/[id]/page.tsx      # Session detail page
│   │   └── globals.css                # Global styles + theme colors
│   ├── components/                    # React components (filtering, badges, etc.)
│   └── lib/
│       ├── rsna-types.ts              # TypeScript interfaces for the JSON schema
│       ├── rsna-data.ts               # Data loading & transformation functions
│       ├── topic-utils.ts             # Topic label/color helpers
│       ├── sanitize-html.ts           # HTML sanitization for abstracts
│       ├── nuqs-parsers.ts            # URL search param parsers
│       ├── constants.ts               # Base path for deployment
│       └── utils.ts                   # General utilities
├── public/logos/                       # Logo images
├── .github/workflows/deploy-pages.yml # GitHub Pages CI/CD
├── next.config.ts                     # Static export + basePath config
├── package.json
└── tsconfig.json
```

---

## Getting started

### Prerequisites

- **Node.js** 20 or later
- **pnpm** 9 or later (install with `npm install -g pnpm`)

### Install and run

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

Open <http://localhost:3000> in your browser. The page auto-updates as you edit files.

### Build for production

```bash
pnpm build
```

This runs the normalization script, then builds the static site into the `./out/` directory.

---

## Data format

Each JSON file in `./data/` is an **array of objects**. Every object represents one submission and must match the `RSNAItem` interface defined in `src/lib/rsna-types.ts`. Here is a simplified view of the required fields:

```jsonc
[
  {
    "Session.Type": "Education Exhibits",       // or "Scientific Sessions"
    "Abstract.Title": "Title of the submission",
    "Abstract.ControlNumber": 216,              // unique numeric ID
    "Abstract.Abstract1": "<p>HTML abstract...</p>",
    "Abstract.ActivityName": "Activity name",
    "Topic.Topic1": "+GIPFL - Pancreas Focal Lesions",
    "Abstract.Keyword1": "keyword",             // nullable
    "Abstract.Keyword2": null,
    "Abstract.Keyword3": null,
    "PrimaryAuthor.AuthorBlock": "<b>Author Name</b>, MD",
    "PrimaryAuthor.FirstName": "Jane",
    "PrimaryAuthor.LastName": "Doe",
    "PrimaryAuthor.Email": "jane@example.com",
    "PrimaryAuthor.ContactCountry": "US",       // nullable
    "PrimaryAuthor.Degree": "MD",
    "PrimaryAuthor.FirstInstitutionName": "Example University",
    "Abstract.PresentationPreference": null,
    "ReviewerZero": {
      "summary": "One-paragraph review summary.",
      "issues": [
        {
          "title": "Issue title",
          "description": "What the issue is.",
          "impact": "Why it matters.",
          "solution": "How to fix it.",
          "priority": "high"                    // high | major | medium | low
        }
      ],
      "additional_comments": [
        { "title": "Comment title", "description": "Details." }
      ],
      "strengths": ["Strength 1", "Strength 2"],
      "venue_fit": {
        "is_good_fit": true,
        "fit_score": 85,
        "venue_topics": ["Topic A"],
        "matching_topics": ["Topic A"],
        "missing_elements": [],
        "fit_explanation": "Explanation of the fit.",
        "venue_url_found": "https://example.com",
        "venue_description": "Description of the venue."
      },
      "ai_text_detection": {                    // optional
        "ai_probability": 0.12,
        "classification": "human",              // human | ai | mixed
        "headline": "Likely human-written."
      },
      "plagiarism_detection": {                 // optional
        "plagiarism_detected": false,
        "percent_plagiarized": 2.5,
        "matched_sources": [
          { "url": "https://...", "title": "matched passage text" }
        ]
      },
      "related_literature": [                   // optional
        {
          "title": "Paper title",
          "authors": "Author A, Author B",
          "year": "2024",
          "venue": "Journal Name",
          "url": "https://doi.org/..."
        }
      ]
    }
  }
]
```

---

## Adapting for a new dataset

Follow these steps to use this app with your own conference or review data.

### Step 1 — Prepare your JSON files

Place your JSON files in the `./data/` directory. You can organize them in a subfolder (e.g., `./data/MY_CONFERENCE/`). Each file should be an array of objects following the schema above.

If your source data uses different field names, you have two options:
- **Transform your data** externally to match the `RSNAItem` interface, or
- **Update the TypeScript types** (see Step 3).

### Step 2 — Update the data imports

Edit `src/lib/rsna-data.ts` to point to your new files:

```typescript
// Replace these imports with your own JSON files
import mySessionsA from "../../data/MY_CONFERENCE/sessions_a.json";
import mySessionsB from "../../data/MY_CONFERENCE/sessions_b.json";

const listA = mySessionsA as RSNAItem[];
const listB = mySessionsB as RSNAItem[];
```

Also update the `SESSION_TYPE_SLUG` mapping if your session types differ:

```typescript
const SESSION_TYPE_SLUG: Record<SessionType, string> = {
  "Oral Presentations": "oral",
  "Poster Sessions": "poster",
};
```

### Step 3 — Update types (if your schema differs)

Edit `src/lib/rsna-types.ts` to match your JSON structure. The key type is `RSNAItem` — update its fields to match your data. Also update `SessionType` to list your session type strings.

### Step 4 — Update or remove the normalization script

The pre-build script `scripts/normalize-plagiarism.mjs` is specific to the RSNA data. You can:
- **Modify it** to apply your own data cleaning rules.
- **Remove it** by editing `package.json` to simplify the build command:

```json
{
  "scripts": {
    "build": "next build"
  }
}
```

### Step 5 — Update branding and metadata

- **`src/app/layout.tsx`** — Change the page title, description, and fonts.
- **`src/app/globals.css`** — Update theme colors (the RSNA-specific color variables).
- **`public/logos/`** — Replace logo images.
- **`src/components/hero-section.tsx`** — Update the hero banner text and imagery.
- **`src/components/navbar.tsx`** — Update navigation links and branding.

### Step 6 — Update the deployment path

Edit `next.config.ts` to change the `basePath` for your deployment URL:

```typescript
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/your-repo-name" : "",
  images: { unoptimized: true },
};
```

Also update `src/lib/constants.ts` to match:

```typescript
export const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/your-repo-name" : "";
```

### Step 7 — Build and test

```bash
pnpm build
```

The static site is generated in `./out/`. You can preview it locally:

```bash
npx serve out
```

---

## Deployment

### GitHub Pages (automated)

The repository includes a GitHub Actions workflow (`.github/workflows/deploy-pages.yml`) that builds and deploys on every push to `main`.

**One-time setup:**

1. In your GitHub repository, go to **Settings > Pages**.
2. Under "Build and deployment", set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow will build and deploy automatically.

The site will be available at `https://<your-org>.github.io/<repo-name>/`.

### Other static hosts

Since the app produces a plain static site in `./out/`, you can deploy it anywhere:

- **Vercel** — Connect the repo; Vercel auto-detects Next.js.
- **Netlify** — Set the build command to `pnpm build` and the publish directory to `out`.
- **Any web server** — Just copy the `./out/` folder to your server's document root.

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, static export) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 + shadcn/ui |
| Animations | Motion (Framer Motion) |
| URL state | nuqs |
| HTML sanitization | isomorphic-dompurify |
| Package manager | pnpm |
| Deployment | GitHub Pages via GitHub Actions |
