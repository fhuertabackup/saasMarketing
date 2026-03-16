const stats = [
  { label: "Campañas activas", value: "4" },
  { label: "Aprobaciones pendientes", value: "7" },
  { label: "Tendencias detectadas", value: "23" },
  { label: "Últimos agent runs", value: "12" },
];

export function OverviewCards() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <article key={item.label} className="rounded-lg border border-border bg-white p-5">
          <p className="text-sm text-muted">{item.label}</p>
          <p className="mt-2 text-3xl font-semibold">{item.value}</p>
        </article>
      ))}
    </section>
  );
}
