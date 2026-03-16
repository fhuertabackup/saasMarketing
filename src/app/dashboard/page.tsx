import { OverviewCards } from "@/features/dashboard/overview-cards";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">
          Resumen de campañas, análisis y ejecuciones recientes de agentes.
        </p>
      </section>
      <OverviewCards />
      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-lg border border-border bg-white p-5">
          <h2 className="font-medium">Pendientes de aprobación</h2>
          <p className="mt-2 text-sm text-muted">3 campañas, 4 borradores de contenido.</p>
        </article>
        <article className="rounded-lg border border-border bg-white p-5">
          <h2 className="font-medium">Último análisis</h2>
          <p className="mt-2 text-sm text-muted">
            5 competidores analizados. Tendencias top: #promos, reels con CTA directo.
          </p>
        </article>
      </section>
    </div>
  );
}
