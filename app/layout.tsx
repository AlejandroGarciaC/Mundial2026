import type { Metadata } from "next";
import "./globals.css"; // 

export const metadata: Metadata = {
  title: "Simulador Mundial 2026",
  description: "Pronostica los resultados del Mundial",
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