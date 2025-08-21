import "regenerator-runtime/runtime";
import type { Metadata } from "next";
import Script from "next/script";

import { ContextProvider } from "@/context";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title:
    " SuperHyre : Accelerate Interviewing, Decision Making & Hiring With SuperHyre",
  description:
    "Build AI-powered pipelines to screen candidates, conduct live interviews, and receive insights and recommendations for more informed decisions.",
  openGraph: {
    images: [
      {
        url: "https://sh-staging.vercel.app/images/social-share.png",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "noouwn6e1a");
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-M061T3CP4D"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-M061T3CP4D');
          `}
        </Script>
      </head>
      <ContextProvider>
        <body className={`max-w-screen overflow-x-hidden`}>
          {children} <Toaster richColors />
        </body>
      </ContextProvider>
    </html>
  );
}
