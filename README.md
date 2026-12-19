# Shikhar Shukla — Windows 11 Portfolio

An interactive portfolio that looks and works like a Windows 11 desktop: lock screen, sign-in, Start menu,
taskbar, draggable windows with Snap Layouts, File Explorer for projects, Windows Terminal for skills,
Edge for publications, Photos for achievements and Mail for contact. A password-protected **Settings**
app lets you add, edit, hide, reorder and delete everything — including cover images, your photo and your resume.

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React 19 + Vite, Tailwind CSS v4, GSAP (+ Draggable, @gsap/react), Zustand + Immer, Inter variable font |
| Backend | Node.js + Express 5, MongoDB Atlas + Mongoose, Zod validation, Helmet, CORS, rate limiting |
| Auth | bcrypt-hashed admin password, JWT in an httpOnly cookie, optional 2FA (authenticator app, otplib) |
| Files | Cloudinary (images and PDFs), uploaded through Multer |
| Hosting | Vercel (site) + Render (API) + MongoDB Atlas (database) — all free tiers |

## Project structure

```
shikhar-portfolio/
├── client/                      React site → Vercel
│   ├── public/                  favicon.svg, resume.pdf (built-in copy)
│   ├── src/
│   │   ├── api/client.js        fetch wrapper for /api
│   │   ├── constants/           built-in content, icons, taskbar apps, colours
│   │   ├── store/               Zustand stores: window.js, system.js, content.js
│   │   ├── hoc/WindowWrapper.jsx  turns any component into a draggable Windows 11 window
│   │   ├── components/          LockScreen, Welcome, Taskbar, StartMenu, QuickSettings, ProjectCard…
│   │   ├── windows/             Explorer, Edge, Terminal, Photos, Mail, Resume, Settings, RecycleBin
│   │   │   ├── registry.js      title, icon and size of every window
│   │   │   └── settings/        admin pages (profile, projects, achievements, publications, skills, messages)
│   │   ├── App.jsx  main.jsx  index.css
│   ├── vite.config.js           dev proxy /api → localhost:5000
│   └── vercel.json              production proxy /api → Render
├── server/                      Express API → Render
│   ├── src/
│   │   ├── config/              env.js, db.js, cloudinary.js
│   │   ├── models/index.js      Profile, Project, Achievement, Publication, SkillCategory, Message
│   │   ├── routes/              auth, content, crud (shared), messages, upload
│   │   ├── middleware/index.js  requireAdmin, validation, rate limits, uploads
│   │   ├── scripts/             seed.js, hash-password.js, setup-2fa.js
│   │   ├── seed-data.js         starting content from the resume
│   │   ├── validators.js        Zod schemas
│   │   ├── app.js  index.js
│   └── .env.example
└── README.md
```

---

## 1. Run it on your computer (PowerShell)

Install Node.js 20+ and Git if you don't have them:

```powershell
winget install OpenJS.NodeJS.LTS
winget install Git.Git
```

Close and reopen PowerShell, then check: `node -v` and `git -v`.

> If PowerShell says *"running scripts is disabled on this system"* when you run `npm`, run this once:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

### Install packages

```powershell
cd shikhar-portfolio\server
npm install
cd ..\client
npm install
cd ..
```

### Create the free accounts

1. **MongoDB Atlas** (https://www.mongodb.com/cloud/atlas/register): create a free **M0** cluster.
   - *Database Access* → add a database user with a password.
   - *Network Access* → **Add IP Address → Allow access from anywhere (0.0.0.0/0)**. Render's free plan has no fixed IP, so this is needed.
   - *Connect → Drivers* → copy the connection string.
2. **Cloudinary** (https://cloudinary.com/users/register_free): copy the *Cloud name*, *API Key* and *API Secret* from the dashboard.

### Fill in server settings

```powershell
cd server
Copy-Item .env.example .env
npm run secret          # prints JWT_SECRET=...  → copy it into .env
npm run hash-password   # choose your admin password → prints ADMIN_PASSWORD_HASH=...  → copy into .env
notepad .env
```

In `.env`, set:
- `MONGODB_URI` — your Atlas string, with `<password>` replaced and `/portfolio` before the `?`
  e.g. `mongodb+srv://shikhar:MyDbPass@cluster0.abcde.mongodb.net/portfolio?retryWrites=true&w=majority`
- `JWT_SECRET` and `ADMIN_PASSWORD_HASH` — from the two commands above
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`

Optional two-factor sign-in: `npm run setup-2fa`, scan the QR code with Google/Microsoft Authenticator, and paste the `ADMIN_TOTP_SECRET=` line into `.env`.

### Load your content and start

```powershell
npm run seed      # copies the resume content into MongoDB (run once)
npm run dev       # API on http://localhost:5000
```

Open a **second** PowerShell window:

```powershell
cd shikhar-portfolio\client
npm run dev       # site on http://localhost:5173
```

Open http://localhost:5173 → click the lock screen → **Sign in**. To edit content: **Start → Settings →** click any locked item → enter your admin password.

---

## 2. Put the code on GitHub

Create an empty repository on github.com (e.g. `portfolio`), then:

```powershell
cd shikhar-portfolio
git init
git add .
git commit -m "Windows 11 portfolio"
git branch -M main
git remote add origin https://github.com/ShikharKrishnatreya/portfolio.git
git push -u origin main
```

`.env` is in `.gitignore`, so your passwords and keys are never uploaded.

## 3. Deploy the API on Render

1. https://render.com → **New → Web Service** → connect your GitHub repo.
2. **Root Directory:** `server` · **Build Command:** `npm install` · **Start Command:** `npm start` · **Instance type:** Free.
3. **Environment** → add every line from your `server/.env`, but change:
   - `NODE_ENV` = `production`
   - `CLIENT_ORIGIN` = your Vercel URL (add it after step 4, e.g. `https://shikhar-portfolio.vercel.app`)
4. Deploy, then copy the service URL, e.g. `https://shikhar-portfolio-api.onrender.com`. Check it works: open `…onrender.com/api/health` — it should say `{"ok":true}`.

> Free Render services sleep after 15 minutes without visits and take about a minute to wake. The site
> still loads instantly — it shows its built-in content until the API answers.

## 4. Deploy the site on Vercel

1. Open `client/vercel.json` and replace `YOUR-RENDER-SERVICE.onrender.com` with your Render URL. Commit and push:
   ```powershell
   git add client/vercel.json
   git commit -m "Point API to Render"
   git push
   ```
2. https://vercel.com → **Add New → Project** → import the repo.
3. **Root Directory:** `client` · Framework: **Vite** (detected automatically) → **Deploy**.
4. Copy your Vercel URL into Render's `CLIENT_ORIGIN` and redeploy the Render service.

Every `git push` now redeploys both automatically.

---

## Updating content later

Everything is editable from **Settings** on the live site — no code changes:

| What | Where in Settings |
|---|---|
| Your photo, name, headline, bio, links, resume PDF | Profile |
| Add / edit / hide / reorder / delete projects, cover images, GitHub + live links | Projects |
| Achievements and their photos (shown in Photos) | Achievements |
| Papers and DOI links (shown in Edge) | Publications |
| Skill categories and skills (shown in Terminal) | Skills |
| Contact-form messages | Messages |

Want to change the built-in fallback content or the resume shipped with the site? Edit
`client/src/constants/index.js` and replace `client/public/resume.pdf`.

## Useful commands

| Folder | Command | What it does |
|---|---|---|
| server | `npm run dev` | API with auto-restart |
| server | `npm run seed` | Fill an empty database (`npm run seed -- --force` resets portfolio content; messages are kept) |
| server | `npm run hash-password` | Make a new admin password hash |
| server | `npm run setup-2fa` | Turn on two-factor sign-in |
| server | `npm run secret` | Generate a JWT secret |
| client | `npm run dev` | Site with hot reload |
| client | `npm run build` | Production build into `client/dist` |

## Troubleshooting

- **"Could not connect to MongoDB"** — check `MONGODB_URI` (password, `/portfolio` part) and that Atlas *Network Access* allows `0.0.0.0/0`.
- **Admin sign-in says it isn't set up** — `ADMIN_PASSWORD_HASH` is empty; run `npm run hash-password`.
- **"Uploads aren't set up"** — add the three `CLOUDINARY_*` values to `.env` (and to Render).
- **Uploaded resume shows an error instead of the PDF** — in Cloudinary go to *Settings → Security* and enable *Allow delivery of PDF and ZIP files*.
- **Signed out right after signing in on the live site** — make sure the site calls the API through Vercel (`vercel.json` rewrite), not the Render URL directly.
- **"Too many attempts"** — 5 wrong passwords lock sign-in for 15 minutes.
