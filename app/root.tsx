import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import { Footer } from "~/components/Footer";
import { useReveal } from "~/hooks/useReveal";
import "./styles/global.css";

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Fragment+Mono&family=Lexend:wght@600&family=Lora:ital,wght@0,400..700;1,400..700&family=Major+Mono+Display&family=Poppins:wght@400;500;600;700;800&display=swap";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  { rel: "stylesheet", href: FONTS_URL },
  { rel: "icon", href: "/media/favicon/light.png", media: "(prefers-color-scheme: light)" },
  { rel: "icon", href: "/media/favicon/dark.png", media: "(prefers-color-scheme: dark)" },
  { rel: "apple-touch-icon", href: "/media/favicon/apple-touch-icon.png" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US" dir="ltr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#fcfcfc" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Outlet />
      <Footer />
    </>
  );
}

export function HydrateFallback() {
  return null;
}
