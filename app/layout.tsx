import "@fontsource/roboto/latin-300.css";
import "@fontsource/roboto/latin-300-italic.css";
import "@fontsource/roboto/latin-400.css";
import "@fontsource/roboto/latin-500.css";
import "@fontsource/roboto/latin-700.css";
import "@fortawesome/fontawesome-free/css/fontawesome.min.css";
import "@fortawesome/fontawesome-free/css/solid.min.css";
import "@fortawesome/fontawesome-free/css/brands.min.css";
import "academicons/css/academicons.min.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import Script from "next/script";

export const metadata: Metadata = {
  title: { default: "Jinmo Lee", template: "%s | Jinmo Lee" },
  description: "Jinmo Lee, Founding Research Scientist at NUMS AI and PhD student at SNU CSE, researching tabular foundation models and heterogeneous graphs.",
  metadataBase: new URL("https://morcellinus.github.io"),
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "light dark" };

const analyticsId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html:
          "try { const t=localStorage.getItem('theme'); if(t==='dark'||t==='light') document.documentElement.dataset.theme=t } catch {}"
        }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <NavBar />
        <main id="main-content" className="site-container site-main">{children}</main>
        <Footer />
        {analyticsId && (
          <Script
            src="https://cloud.umami.is/script.js"
            strategy="afterInteractive"
            data-website-id={analyticsId}
            data-domains="morcellinus.github.io"
            data-exclude-search="true"
            data-exclude-hash="true"
            data-do-not-track="true"
          />
        )}
      </body>
    </html>
  );
}
