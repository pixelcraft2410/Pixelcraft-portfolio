# PixelCraft Studio — Agency Portfolio Website

**Tagline:** Websites That Build Your Business.  
**Service Area:** Ahmedabad & Gandhinagar, Gujarat, India

## Tech Stack
- React 18 + Vite
- Tailwind CSS
- Lucide React icons

## Quick Configuration
All business contact information, placeholder pricing, social links, and form endpoint settings live in one file:

- `src/config/studioConfig.js`

Before launching, update:
1. `contact.email` (and set `isEmailPlaceholder: false`)
2. `contact.whatsappNumberRaw` & `contact.whatsappDisplay` (and set `isWhatsappPlaceholder: false`)
3. `contactForm.endpoint` (add a Formspree or Web3Forms endpoint to enable direct form submissions)
4. `socials` (replace placeholder profile URLs and set `isPlaceholder: false`)
5. `pricing.plans[].startingPrice` (adjust starting rates as needed)

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deploying to Vercel
1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your repository.
3. Vercel detects Vite automatically using `vercel.json`:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**.
