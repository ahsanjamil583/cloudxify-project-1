# Ahsan Jamil — Personal Portfolio Website

A responsive, accessible personal portfolio created for **CloudExify Web Development Month 1 — Project 1**.

## Submission information

- **Name:** Ahsan Jamil
- **Registration number:** FA23-BCS-003
- **Build track chosen:** Glass & Gradient
- **Technology:** HTML5, CSS3, Vanilla JavaScript
- **Live link:** Add the final Vercel URL here after deployment

## Signature features implemented

1. Typewriter hero introduction
2. Dark/light theme switcher with `localStorage`
3. Scroll-triggered animated skill bars
4. Live project filtering by technology
5. Hidden five-click achievement easter egg

## Bonus features

- Downloadable résumé
- Smooth scrolling and active navigation highlighting
- Scroll reveal animations
- Responsive mobile hamburger menu
- Project detail dialog
- Form validation with accessible error and success messages
- Reduced-motion support
- Desktop and mobile screenshots

## Project structure

```text
cloudexify-web-p1-ahsan-jamil/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── Ahsan_Jamil_Resume.pdf
│   └── favicon.svg
├── screenshots/
│   ├── desktop.png
│   └── mobile.png
└── README.md
```

## Run locally

No framework or build command is required.

```bash
python -m http.server 5500
```

Then open `http://localhost:5500`.

## Deploy to Vercel

1. Push this folder to a GitHub repository named `cloudexify-web-p1-ahsan-jamil`.
2. Import the repository in Vercel.
3. Select **Other** as the framework preset.
4. Leave build and output settings empty.
5. Deploy and paste the `.vercel.app` URL into this README.

## Testing checklist

- Mobile navigation opens, closes and collapses after selection
- Theme preference persists after refresh
- Typewriter animation loops correctly
- Skill bars animate only once when visible
- Project filters show and hide matching cards
- Contact form rejects empty/invalid input and shows success for valid input
- Résumé downloads through a relative path
- Desktop and mobile layouts adapt without horizontal scrolling
- All links use valid relative paths or active external destinations
