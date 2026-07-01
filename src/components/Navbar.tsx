"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { name: "Inicio", href: "/" },
  { name: "Soluciones", href: "#soluciones" },
  { name: "Sobre Nosotros", href: "/nosotros" },
  { name: "Contacto", href: "/contacto" },
  { name: "Soporte", href: "/soporte" },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* HEADER PRINCIPAL */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link href="/" className="text-xl font-bold text-slate-900 h-full">
            <img src="/logo.png" alt="" className="h-full" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-green-600"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden items-center gap-4 md:flex">
            <Link href="/login" className="text-sm font-medium text-slate-700 transition-colors hover:text-green-600">
              Iniciar sesión
            </Link>
            <Link
              href="/registro"
              className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-green-700"
            >
              Prueba gratis
            </Link>
          </div>

          {/* Botón Hamburguesa */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100 md:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <span className="sr-only">Abrir menú</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </header>

      {/* MENÚ MÓVIL AISLADO - Z-Index 999 para sobreescribir todo */}
      <div
        className={`fixed inset-0 z-999 flex md:hidden transition-all duration-300 ${
          isMobileMenuOpen ? "visible" : "invisible"
        }`}
      >
        {/* Fondo oscuro */}
        <div
          className={`absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 ${
            isMobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Panel lateral */}
        <div
          className={`relative ml-auto flex h-full w-[80%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header del menú */}
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
            <span className="text-xl font-bold text-slate-900">WhAssist</span>
            <button
              type="button"
              className="rounded-md p-2 text-slate-500 hover:bg-slate-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Links de Navegación */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block rounded-lg px-4 py-3 text-lg font-medium text-slate-700 transition-colors hover:bg-green-50 hover:text-green-700"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Botones inferiores fijos */}
          <div className="border-t border-slate-100 p-6">
            <Link
              href="/login"
              className="mb-3 block w-full rounded-lg border border-slate-200 px-4 py-3 text-center text-base font-medium text-slate-700 transition-colors hover:bg-slate-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Iniciar sesión
            </Link>
            <Link
              href="/registro"
              className="block w-full rounded-lg bg-green-600 px-4 py-3 text-center text-base font-bold text-white transition-colors hover:bg-green-700"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Prueba gratis
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}