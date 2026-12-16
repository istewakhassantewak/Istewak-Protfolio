# Istewak Hassan Tewak — Portfolio

Personal portfolio website built with **React**, **Vite**, and **Tailwind CSS**, featuring responsive dark glassmorphism styling, project filtering, SEO metadata, and contact form delivery.

## Tech Stack

- React 19 & React Router
- Vite 6
- Tailwind CSS v4 & DaisyUI
- Framer Motion & React Icons

## Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/istewakhassantewak/Istewak-Protfolio.git
   cd Istewak-Protfolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and add your public `VITE_WEB3FORMS_ACCESS_KEY` from Web3Forms (enable domain restriction inside your Web3Forms dashboard). Never commit `.env` or place private server secrets in `VITE_*` variables.
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   ```

## Security & Git Hygiene

- `.env` and local credential/key files are excluded in `.gitignore`.
- Production builds disable source maps (`sourcemap: false`).
- Hosting security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) are configured in `vercel.json`.
- Before pushing commits, run `git status` and `git diff --cached` or scan with `gitleaks detect --source .`.
