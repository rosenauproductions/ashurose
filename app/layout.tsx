import type { Metadata } from "next";
import Script from "next/script";
import { Libre_Franklin } from "next/font/google";
import "./globals.css";
import { TRIAL_DAYS } from "./links";

const libreFranklin = Libre_Franklin({
  variable: "--font-libre-franklin",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ashurose.com"),
  title: {
    default: "FamilyFlow by AshurRose: chores kids finish, rewards they can see",
    template: "%s · AshurRose",
  },
  description: `FamilyFlow helps kids get their chores done and earn rewards they care about, on every phone, tablet and computer in the house. Free for ${TRIAL_DAYS} days.`,
  alternates: { canonical: "./" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/icon.png",
  },
  // A shared link shows the page's own title and description, with app/opengraph-image.jpg.
  openGraph: { siteName: "AshurRose", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${libreFranklin.variable} ${libreFranklin.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Script src="https://resume-rho-taupe.vercel.app/track.js" data-site="ashurose" strategy="afterInteractive" />
      </body>
    </html>
  );
}
