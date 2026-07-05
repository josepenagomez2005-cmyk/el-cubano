    import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "El Cubano | Restaurante de Comida Tradicional",
  description: "Auténtica comida cubana. Reserva tu mesa.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-white">{children}</body>
    </html>
  );
}