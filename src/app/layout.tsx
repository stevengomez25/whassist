import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Importamos los componentes que acabamos de crear
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "WhAssist | Automatiza tu negocio por WhatsApp",
  description: "Motor de ventas, reservas y cobranza 24/7 sin instalar apps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={inter.className}>
        {/* El Navbar se renderiza en todas las páginas */}
        <Navbar />
        
        {/* children es tu page.tsx (o cualquier otra ruta que crees) */}
        {children} 
        
        {/* El Footer se renderiza al final de todas las páginas */}
        <Footer />
      </body>
    </html>
  );
}