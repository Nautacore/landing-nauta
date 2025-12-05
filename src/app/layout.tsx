// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Fuente bonita de Google (Inter = la que usa casi todo el mundo moderno)
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NautaCore – Desarrollo Web Chile",
  description: "Landing pages y apps que convierten. Hecho por Nauta.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${inter.className} min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300`}
      >
        {/* Header fijo arriba */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent">
              NautaCore
            </h1>
            <nav className="hidden md:flex gap-8">
              <a href="#servicios" className="hover:text-cyan-500 transition">Servicios</a>
              <a href="#proyectos" className="hover:text-cyan-500 transition">Proyectos</a>
              <a href="#contacto" className="hover:text-cyan-500 transition">Contacto</a>
            </nav>
          </div>
        </header>

        {/* Espacio para que el contenido no quede debajo del header */}
        <div className="pt-20">
          {children}
        </div>

        {/* Footer */}
        <footer className="bg-gray-100 dark:bg-gray-900 py-12 mt-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              © 2025 NautaCore – Desarrollo web que genera plata real 🇨🇱
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}