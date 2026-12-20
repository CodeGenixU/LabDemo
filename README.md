# Labs — demo site

Frontend-only demo built with **React + Vite + Tailwind CSS + React Router**.

## Pages

| Route | Page |
|---|---|
| `/` | Profile — details, quiz stats, quiz scores and resource progress bars |
| `/quizzes` | Quiz Centre — list of quizzes, filter by topic |
| `/quizzes/:quizId` | Attempt a quiz (questions shuffled every attempt) |
| `/quizzes/:quizId/result` | Score + review of every question with explanations |
| `/resources` | Resource domains |
| `/resources/:domainId` | Links for a domain |

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content

All content is placeholder data in `src/data/`:

- `site.json` — site name and tagline.
- `profile.json` — person details, skills, education and placeholder progress
  (`totalQuizzes`, `quizHistory` scores, `resourceProgress` percentages).
  Set `avatar` to an image URL to replace the initials avatar.
- `quizzes.json` — quizzes. Each question has `options`, `correctIndex` (0-based) and `explanation`.
  Question `id`s must be unique within a quiz.
- `resources.json` — domains, each with `links` (`title`, `url`, `type`, `description`).
  `type` can be `docs`, `course`, `video`, `practice`, `article`, `tool` or `book`.

Progress is not saved yet; quiz results reset on refresh. Only the light/dark theme choice is remembered.

## Deploy

Any static host works. `vercel.json` (Vercel) and `public/_redirects` (Netlify) make page refreshes on routes work.
