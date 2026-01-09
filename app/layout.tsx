import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import Script from "next/script"
import FontOptimizer from "@/components/font-optimizer"
import { Suspense } from "react"

// Optimizar la carga de fuentes
const inter = Inter({
  subsets: ["latin"],
  display: "swap", // Mejora la visualización durante la carga
  preload: true,
  variable: "--font-inter",
})

export const metadata = {
  title: "Active Marketing - Marketing Médico para Doctores",
  description:
    "Ayudamos a los doctores a atraer los pacientes correctos y a posicionarse como referentes en su especialidad a través de estrategias integrales de marketing médico.",
  // Añadir metadatos para mejorar SEO y rendimiento
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  themeColor: "#ffffff",
  metadataBase: new URL("https://activemarketing.agency"),
  openGraph: {
    title: "Active Marketing - Marketing Médico para Doctores",
    description: "Estrategias de marketing digital para profesionales de la salud",
    type: "website",
    locale: "es_ES",
    url: "https://activemarketing.agency",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning className={inter.variable}>
      <head>
        {/* Coolvetica Font - Precargar para mejorar rendimiento */}
        <link rel="preload" href="/fonts/coolvetica-regular.woff" as="font" type="font/woff" crossOrigin="anonymous" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Preconectar a dominios externos para mejorar rendimiento */}
        <link rel="preconnect" href="https://connect.facebook.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        <link rel="preconnect" href="https://www.youtube.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.youtube.com" />

        {/* VTURB Preload and DNS Prefetch */}
        <link rel="preload" href="https://scripts.converteai.net/20498e21-bb09-4d9a-aacf-2063f9e0a927/players/689b747b579492990994ba12/v4/player.js" as="script" />
        <link rel="preload" href="https://scripts.converteai.net/lib/js/smartplayer-wc/v4/smartplayer.js" as="script" />
        <link rel="preload" href="https://cdn.converteai.net/20498e21-bb09-4d9a-aacf-2063f9e0a927/689b71c2daf1bad279dabcbe/main.m3u8" as="fetch" />
        <link rel="dns-prefetch" href="https://cdn.converteai.net" />
        <link rel="dns-prefetch" href="https://scripts.converteai.net" />
        <link rel="dns-prefetch" href="https://images.converteai.net" />
        <link rel="dns-prefetch" href="https://api.vturb.com.br" />

        {/* Precargar recursos críticos */}
        <link rel="preload" href="/images/active-marketing-logo.png" as="image" />
        <link rel="preload" href="/images/video-poster.jpg" as="image" />

        {/* Optimización de caché */}
        <meta httpEquiv="Cache-Control" content="public, max-age=31536000, immutable" />
      </head>
      <body className={inter.className}>
        {/* Font Optimizer */}
        <Suspense fallback={null}>
          <FontOptimizer />
        </Suspense>

        {/* Meta Pixel Code - Optimizado para carga */}
        <Script id="meta-pixel" strategy="afterInteractive" async defer>
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1391837021980329');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1391837021980329&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}

        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
