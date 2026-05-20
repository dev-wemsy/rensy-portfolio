# Rensy Lomboy — Portfolio

Personal portfolio site for an Automation & Solutions Engineer. Plain
HTML/CSS/JS served by a tiny Express server — no build step, deploys cleanly to
Railway.

## Run it locally

```bash
npm install
npm start
```

Then open http://localhost:3000

## Personalize it

**Everything you need to edit lives in one file: [`public/content.js`](public/content.js).**
Replace anything marked `TODO` — your contact links, projects, skills, and
experience. Save and refresh; no rebuild needed.

- Hide a contact button by setting its link to an empty string `""`.
- To add a downloadable résumé, drop `resume.pdf` into `public/` and set
  `links.resume` to `"/resume.pdf"`.

Other files:

| File                 | What it is                                |
| -------------------- | ----------------------------------------- |
| `public/content.js`  | **Your content — edit this.**             |
| `public/index.html`  | Page structure                            |
| `public/styles.css`  | Dark & techy theme                        |
| `public/main.js`     | Renders content + small interactions      |
| `server.js`          | Express static server                     |

## Deploy to Railway (with your personal GitHub)

1. **Create a new repo on your personal GitHub** (e.g. `portfolio`). Don't add a
   README/.gitignore — this project already has them.
2. **Push this project** to that repo. From this folder:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```

3. **Connect it in Railway:**
   - Go to https://railway.app → **New Project** → **Deploy from GitHub repo**.
   - Authorize Railway for your **personal** GitHub account and pick the repo.
   - Railway auto-detects Node, runs `npm install`, and starts with `npm start`.
   - It injects a `PORT` env var automatically — the server already reads it.
4. **Add a public URL:** in the service → **Settings → Networking → Generate
   Domain**. (Or add a custom domain.)

Any push to `main` will auto-redeploy.
