import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SalvaBocado | Rescata comida. Disfruta más.",
  description: "Descubre ofertas de comida apta para consumo y ayuda a reducir el desperdicio en Ibagué."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
