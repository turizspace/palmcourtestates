This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

## Social previews & SEO ✅

Site-wide Open Graph and Twitter metadata are set in `src/app/layout.tsx` to provide rich previews when links are shared. The default preview thumbnail is `/photos/houseviewlawnandrooftop.jpeg` (used by Twitter, Facebook, WhatsApp, etc.) and includes a descriptive alt text for accessibility.

To set custom metadata per page (for example, specific listing pages), export `metadata` or implement `generateMetadata` inside the page component. Example:

```js
export const metadata = {
  title: 'Property — Waterfront 5 Bed',
  description: 'Beautiful 5-bedroom maisonette with lawn and rooftop views in Mugutha, Ruiru.',
  openGraph: {
    images: [{ url: '/photos/housesideviewwindows.jpeg', alt: 'Exterior view — Waterfront 5 Bed' }]
  },
  twitter: { images: ['/photos/housesideviewwindows.jpeg'] },
};
```

Make sure `NEXT_PUBLIC_SITE_URL` is set in your environment for absolute canonical URLs; then validate previews using the Facebook Sharing Debugger and Twitter Card Validator.
