# SUMEDHA P — Portfolio

A cinematic dark-editorial developer portfolio showcasing full-stack web applications, biotechnology research projects, and Python problem solving.

**Live site:** https://sumedha-p-editorial-portfolio.vercel.app/

## Tech stack

- React 19
- Vite
- Tailwind CSS 4
- GSAP + ScrollTrigger
- EmailJS

## Run locally

```bash
npm install
npm run dev
npm run build
```

## Environment variables

To send contact form submissions via EmailJS, add these variables to a `.env.local` file in the project root (or in your hosting provider's environment settings):

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

If left unset, the contact form falls back to opening the visitor's default email app (`mailto:`).

## Credits

Built during the placement training program at [TAP Academy](https://thetapacademy.com/) (full-stack development, AI and augmented reality training).
