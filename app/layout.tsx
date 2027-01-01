import type { Metadata, Viewport } from "next";
import { Courier_Prime, Libre_Caslon_Display, Literata } from "next/font/google";
import Stage from "@/components/book/Stage";
import { profile, roles } from "@/lib/cv";
import "./globals.css";

const caslon = Libre_Caslon_Display({ variable: "--font-caslon", subsets: ["latin"], weight: "400" });
const literata = Literata({ variable: "--font-literata", subsets: ["latin"], style: ["normal", "italic"] });
const courier = Courier_Prime({ variable: "--font-courier", subsets: ["latin"], weight: ["400", "700"] });

const title = `${profile.name} | ${profile.headline}`;
const description = "The engineering journey of Muhammad Shoaib Tippu, a Senior Full Stack Software Engineer in Islamabad building enterprise applications with .NET, Azure and AI, told as an interactive 3D book.";
const preview = { url: "/preview.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.headline}` };
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.PAGES_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title,
  description,
  authors: [{ name: profile.name }],
  openGraph: { title, description, type: "profile", images: [preview] },
  twitter: { card: "summary_large_image", title, description, images: [preview] },
};
export const viewport: Viewport = { themeColor: "#171614", colorScheme: "light" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: roles.at(-1)!.title,
  worksFor: { "@type": "Organization", name: profile.employer },
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  sameAs: [profile.linkedin, profile.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-world="loading" suppressHydrationWarning className={`${caslon.variable} ${literata.variable} ${courier.variable}`}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <Stage />
        {children}
      </body>
    </html>
  );
}
