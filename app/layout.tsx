import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ICEPRO — El helado que NO se esconde",
  description: "Cremoso Helado + Proteína Top + Tagatosa. El helado que vende diciendo la verdad. Granada y Málaga.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
