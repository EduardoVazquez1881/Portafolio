import type { Metadata } from "next";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/archivo/400.css";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/600.css";
import "@fontsource/archivo/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eduardo Vazquez — Desarrollador de Software",
  description:
    "Portafolio de Eduardo Vazquez, Ingeniero en Sistemas Computacionales enfocado en desarrollo backend, full stack, móvil y sistemas.",
  openGraph: {
    title: "Eduardo Vazquez — Desarrollador de Software",
    description:
      "Ingeniero en Sistemas Computacionales enfocado en desarrollo backend, full stack, móvil y sistemas.",
    type: "website",
    locale: "es_MX",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eduardo Vazquez — Desarrollador de Software",
    description:
      "Portafolio de Eduardo Vazquez: desarrollo backend, full stack, móvil y sistemas.",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var theme = saved === 'dark' || saved === 'light'
      ? saved
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
