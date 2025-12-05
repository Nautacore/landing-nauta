// src/app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      {/* HERO */}
      <section className="text-center py-20">
        <h1 className="text-5xl md:text-7xl font-black mb-6">
          Hola, soy <span className="bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent">Nauta</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto">
          Desarrollo webs y apps que convierten visitantes en clientes.  
          Rápidas, modernas y que generan plata real.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="#contacto"
            className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold text-lg px-10 py-5 rounded-full transition transform hover:scale-105"
          >
            Quiero mi web YA
          </a>
          <a
            href="#proyectos"
            className="border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-black font-bold text-lg px-10 py-5 rounded-full transition"
          >
            Ver proyectos
          </a>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Qué hago por ti</h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-gray-100 dark:bg-gray-900 p-8 rounded-2xl text-center">
            <div className="text-6xl mb-6">Website</div>
            <h3 className="text-2xl font-bold mb-4">Landing Pages que venden</h3>
            <p className="text-gray-600 dark:text-gray-400">Desde $450.000</p>
          </div>
          <div className="bg-gray-100 dark:bg-gray-900 p-8 rounded-2xl text-center">
            <div className="text-6xl mb-6">Mobile</div>
            <h3 className="text-2xl font-bold mb-4">Apps móviles y web</h3>
            <p className="text-gray-600 dark:text-gray-400">Desde $1.200.000</p>
          </div>
          <div className="bg-gray-100 dark:bg-gray-900 p-8 rounded-2xl text-center">
            <div className="text-6xl mb-6">Rocket</div>
            <h3 className="text-2xl font-bold mb-4">MVP en 7 días</h3>
            <p className="text-gray-600 dark:text-gray-400">Tu idea viva rápido</p>
          </div>
        </div>
      </section>
    </main>
  );
}