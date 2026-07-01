import Link from "next/link";
import { PipelineAnimation } from "./PipelineAnimation";
// Subcomponente para no repetir el código del SVG 7 veces
const GearIcon = ({ className }: { className: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={`absolute ${className}`}
  >
    <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.06-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.73,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.06,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.43-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.49-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z" />
  </svg>
);

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-900 py-16 text-slate-400">
      {/* Canvas animado de fondo */}
      <div className="absolute inset-0 z-0 flex justify-end items-end opacity-30">
        <PipelineAnimation />
      </div>
      {/* Contenido Principal */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Columna 1: Logo y Descripción */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="text-2xl font-bold text-white">
              <img src="/logo_contrasted.png" alt="" className="h-full" />
            </Link>
            <p className="text-sm leading-relaxed">
              El motor perfecto para automatizar las ventas, reservas y
              cobranzas de tu negocio a través de WhatsApp.
            </p>
          </div>

          {/* Columna 2: Plataforma */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-white">Plataforma</h3>
            <Link
              href="#servicios"
              className="text-sm transition-colors hover:text-white"
            >
              Servicios
            </Link>
            <Link
              href="#precios"
              className="text-sm transition-colors hover:text-white"
            >
              Precios
            </Link>
            <Link
              href="/login"
              className="text-sm transition-colors hover:text-white"
            >
              Iniciar Sesión
            </Link>
          </div>

          {/* Columna 3: Empresa y Soporte */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-white">Compañía</h3>
            <Link
              href="/contacto"
              className="text-sm transition-colors hover:text-white"
            >
              Contacto
            </Link>
            <Link
              href="/soporte"
              className="text-sm transition-colors hover:text-white"
            >
              Soporte Técnico
            </Link>
            <Link
              href="/empleo"
              className="text-sm transition-colors hover:text-white"
            >
              Trabaja con nosotros
            </Link>
            <Link
              href="/legal"
              className="text-sm transition-colors hover:text-white"
            >
              Políticas y Privacidad
            </Link>
          </div>

          {/* Columna 4: Redes Sociales */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-white">Conecta</h3>
            <div className="flex gap-4">
              {/* WhatsApp */}
              <a
                href="#"
                className="rounded-full bg-slate-800 p-2 transition-all hover:bg-[#25D366] hover:text-white"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.115.552 4.103 1.516 5.86L.073 24l6.3-1.64c1.688.88 3.593 1.344 5.658 1.344 6.646 0 12.031-5.385 12.031-12.031S18.677 0 12.031 0zm3.87 17.202c-.596 1.696-2.906 1.83-4.04 1.706-1.12-.12-2.825-.566-5.06-2.802-2.237-2.236-2.684-3.938-2.802-5.059-.12-1.12.01-3.444 1.706-4.04.484-.17 1.025-.098 1.385.263.36.36 1.05 2.585 1.156 2.826.105.242.062.593-.134.82-.196.228-.48.432-.693.645-.213.213-.44.444-.202.85.238.406 1.05 1.733 2.253 2.81 1.2 1.077 2.453 1.8 2.86 2.038.406.238.746.196.958-.018.213-.213.418-.497.645-.693.227-.196.578-.24.82-.134.24.105 2.465.795 2.825 1.156.36.36.433.9.264 1.385z" />
                </svg>
              </a>
              {/* Email */}
              <a
                href="#"
                className="rounded-full bg-slate-800 p-2 transition-all hover:bg-slate-700 hover:text-white"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </a>
              {/* GitHub */}
              <a
                href="#"
                className="rounded-full bg-slate-800 p-2 transition-all hover:bg-slate-700 hover:text-white"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.895-.015 3.285 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} WhAssist. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
