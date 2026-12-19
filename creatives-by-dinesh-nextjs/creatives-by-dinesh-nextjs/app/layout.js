import "./globals.css";

export const metadata = {
  title: "Creatives by Dinesh | Freelance Graphic Designer for Brands, Social & Packaging",
  description: "Creatives by Dinesh is a freelance graphic designer creating brand identities, social media designs, catalogues, packaging, website UI/UX and photo editing for businesses that want to stand out.",
  applicationName: "Creatives by Dinesh",
  authors: [{ name: "Dinesh" }],
  openGraph: {
    title: "Creatives by Dinesh | Freelance Graphic Designer",
    description: "Brand identity, social media, packaging, website UI/UX and photo editing. Design beyond ordinary.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
