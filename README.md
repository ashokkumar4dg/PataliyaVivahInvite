# Royal Rajasthani Double-Wedding Digital Invitation

Mobile-first, scroll-driven digital wedding invitation built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, **Lenis**, and **Howler.js**.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (test personalized invites with `http://localhost:3000/?to=Ramesh`).

## Web3Forms RSVP Setup

1. Go to [https://web3forms.com](https://web3forms.com) and enter `ashokpataliya2020@gmail.com` to get your **Access Key**.
2. Create `.env.local` in the project root:
   ```env
   NEXT_PUBLIC_WEB3FORMS_KEY=your_access_key_here
   ```
3. Never commit `.env.local` to Git.

## Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. In **Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_WEB3FORMS_KEY` = `your_access_key_here`
4. Click **Deploy**.

## Customizing Content & Audio

- **All Hindi/English text**: edit `content/content.json`
- **Family names & Bal Manuhar**: edit `content/families.json`
- **Audio offsets, Gallery toggle, Maps URL**: edit `config/site.ts`
