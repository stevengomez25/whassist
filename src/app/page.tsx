import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900">
      {/* Hero Section */}
      <section className="mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-12 px-6 py-20 md:flex-row lg:px-8">
        <div className="flex flex-col items-start gap-6 md:w-1/2">
          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
            100% Integrado con WhatsApp
          </span>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Automatiza tu negocio sin que tus clientes bajen apps.
          </h1>
          <p className="text-lg text-slate-600">
            WhAssist convierte tu WhatsApp en un motor de ventas, reservas y cobranza que trabaja 24/7. Cero instalaciones complejas, resultados desde el primer día.
          </p>
          <div className="flex gap-4 pt-4">
            <Link
              href="/registro"
              className="rounded-lg bg-green-600 px-8 py-4 font-bold text-white shadow-lg transition-colors hover:bg-green-700"
            >
              Comenzar prueba gratis
            </Link>
            <Link
              href="#servicios"
              className="rounded-lg border border-slate-300 bg-white px-8 py-4 font-bold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Ver cómo funciona
            </Link>
          </div>
        </div>
        <div className="relative h-100 w-full md:w-1/2 lg:h-125">
          {/* img1.jpg: Mockup de un celular mostrando un chat fluido de WhatsApp */}
          <Image
            src="/img1.gif"
            alt="Cliente interactuando con el bot de WhatsApp de WhAssist"
            fill
            priority
            className="object-contain"
          />
        </div>
      </section>

      {/* Services Grid Section */}
      <section id="servicios" className="bg-white px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Todo lo que necesitas, en la app que ya usan
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Soluciones diseñadas para negocios reales que no tienen tiempo de lidiar con sistemas lentos.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Servicio 1: Bot de Pedidos */}
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6 h-48 w-full overflow-hidden rounded-xl bg-slate-100">
                {/* img2.jpg: Icono o captura del catálogo de pedidos en WA */}
                <Image src="/img2.png" alt="Bot de pedidos por WhatsApp" fill className="object-cover" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Toma de Pedidos 24/7</h3>
              <p className="text-slate-600">
                Tu bot atiende, muestra el menú, calcula envíos y te entrega el pedido estructurado listo para despachar.
              </p>
            </div>

            {/* Servicio 2: Fidelización */}
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6 h-48 w-full overflow-hidden rounded-xl bg-slate-100">
                {/* img3.jpg: Escaneo de código QR en mostrador */}
                <Image src="/img3.png" alt="Fidelización con código QR" fill className="object-cover" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Fidelización sin Tarjetas</h3>
              <p className="text-slate-600">
                Tus clientes escanean un QR en caja. El sistema registra visitas y envía cupones de descuento directo a su chat.
              </p>
            </div>

            {/* Servicio 3: Cobranza */}
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6 h-48 w-full overflow-hidden rounded-xl bg-slate-100">
                {/* img4.jpg: Notificación de recordatorio amable con link de pago */}
                <Image src="/img4.png" alt="Recordatorio de cobros amable" fill className="object-cover" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Cobranza en Piloto Automático</h3>
              <p className="text-slate-600">
                Reduce la morosidad con recordatorios amables y automáticos que incluyen links de pago directo.
              </p>
            </div>

            {/* Servicio 4: Agendamiento */}
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6 h-48 w-full overflow-hidden rounded-xl bg-slate-100">
                {/* img5.jpg: Vista de calendario sincronizado con el bot */}
                <Image src="/img5.png" alt="Agendamiento de turnos automatizado" fill className="object-cover" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Agendamiento de Turnos</h3>
              <p className="text-slate-600">
                Adiós a los cruces de horarios. El bot revisa tu disponibilidad y reserva las citas de tus clientes al instante.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Bottom Section */}
      <section className="bg-slate-900 px-6 py-20 text-center text-white lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            ¿Listo para modernizar tu negocio sin fricciones?
          </h2>
          <p className="mb-10 text-lg text-slate-300">
            Únete a los negocios que ya están ahorrando horas de trabajo manual cada semana. Configuración rápida y soporte local.
          </p>
          <Link
            href="/contacto"
            className="rounded-lg bg-green-500 px-10 py-4 text-lg font-bold text-slate-900 shadow-lg transition-colors hover:bg-green-400"
          >
            Hablar con un asesor
          </Link>
        </div>
      </section>
    </main>
  );
}