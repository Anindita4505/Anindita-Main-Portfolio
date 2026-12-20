# Anindita Das — Developer Portfolio

A personal, anime-inspired developer portfolio built with clean, beginner-friendly **HTML, CSS, and vanilla JavaScript** — no build tools or frameworks required.

## Running Locally

Open Terminal, move into this folder, and start a simple local server with Python:

```bash
cd /Users/anindita/.gemini/antigravity/scratch/anindita-portfolio
python3 -m http.server 8000
```

Then open **http://localhost:8000** in your browser. Press `Ctrl + C` in Terminal when you want to stop the server.

## Folder Structure

```
anindita-portfolio/
├── index.html                  # Main page structure & semantic HTML
├── css/
│   ├── styles.css              # Design system, Twilight & Morning Washi themes, layout
│   └── animations.css          # Subtle scroll reveals, hero motion & reduced-motion support
├── js/
│   ├── data.js                 # ⭐ Edit your personal info, projects, skills, education, certs & hobbies here
│   ├── atmosphere.js           # Subtle drifting sakura petals & twilight dust motes
│   └── main.js                 # Navigation, modals, Cmd+K palette, converter demo, theme toggle
├── assets/
│   ├── favicon.svg             # AD monogram favicon
│   ├── images/                 # Original anime-inspired scenery & illustrations
│   └── certificates/           # Real certificate previews + original PDF files
└── README.md                   # This guide
```

## How to Update Your Information

- **Personal details, bio, links:** Open `js/data.js` and edit the `profile` and `about` sections. Save and refresh.
- **Projects:** In `js/data.js`, edit or add an object inside the `projects` array. Update its image inside `assets/images/`.
- **Skills:** Edit the `skillGroups` array in `js/data.js`. Keep proficiency labels honest.
- **Education:** Edit the `education` array in `js/data.js`.
- **Certificates:**
  1. Put your preview image (`.jpg` or `.png`) and original `.pdf` inside `assets/certificates/`.
  2. Add or edit an entry inside the `certificates` array in `js/data.js`.
- **Hobbies:** Edit the `hobbies` array in `js/data.js`.

## Deployment

This is a static website and is ready to deploy directly to **GitHub Pages**, **Netlify**, or **Vercel**:

- **GitHub Pages:** Push this folder to a GitHub repository, go to *Settings → Pages*, select the `main` branch and `/ (root)` folder, and save.
- **Netlify:** Drag and drop the `anindita-portfolio` folder into [Netlify Drop](https://app.netlify.com/drop).

## Optional External Configuration

- The **Draft a Message** form in the Contact section currently opens the visitor's own email app (`mailto:`). If you later want messages submitted directly from the page, create a free [Formspree](https://formspree.io/) endpoint and connect it to `#email-draft-form` in `js/main.js`.
