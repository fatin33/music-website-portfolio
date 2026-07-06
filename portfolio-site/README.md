# Jia Wei Lee — Music Portfolio Website

A personal portfolio website built for a music arranger, pianist, and educator based in Kuala Lumpur, Malaysia. The site showcases orchestration and arrangement work across genres (orchestral, choral, jazz, worship, and contemporary), alongside credentials, teaching experience, and client testimonials — designed to support freelance and job-seeking opportunities in Malaysia's music industry.

Built with plain HTML, CSS, and JavaScript for fast load times, zero dependencies, and easy long-term maintenance.

## Tech stack
- HTML5 / CSS3 / vanilla JavaScript — no build step, no package manager
- Fonts: Fraunces (display), Inter (body), IBM Plex Mono (labels/utility)
- Hosting: GitHub Pages or Netlify

## Structure
```
├── index.html          Home
├── about.html
├── portfolio.html       Category tabs: Arrangements / Compositions / Session / Teaching
├── services.html
├── resume.html
├── testimonials.html
├── contact.html
├── css/style.css
├── js/main.js           Mobile nav + portfolio tab switching
└── assets/
    ├── images/          Replace placeholders with real photos
    ├── audio/           Add real MP3 samples here (or swap <audio> for embeds)
    └── resume.pdf        Add your résumé PDF here
```

## Before going live
1. Replace all placeholder text (name, bio, credentials, testimonials) with real content.
2. Add real photos to `assets/images/` and audio files to `assets/audio/` (or swap the `<audio>` tags for SoundCloud/YouTube embeds).
3. Add your résumé PDF at `assets/resume.pdf`.
4. Set up a free form endpoint at formspree.io or web3forms.com and replace `YOUR_FORM_ID` in `contact.html`.
5. Update the email/social links in `contact.html` and the footer.

## Deploy
**GitHub Pages:** Push to GitHub → repo Settings → Pages → set source to `main` branch.
**Netlify:** Connect the GitHub repo → auto-deploys on every push.

Live site: _add link once deployed_
