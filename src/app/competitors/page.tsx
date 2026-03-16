const dummyCompetitors = [
  { name: "Resto Norte", platform: "Instagram", handle: "@restonorte", status: "Activo" },
  { name: "SnackLab", platform: "TikTok", handle: "@snacklab", status: "Activo" },
];

export default function CompetitorsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Competidores</h1>
      <div className="rounded-lg border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-slate-50 text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Nombre</th>
              <th className="px-4 py-3 font-medium">Plataforma</th>
              <th className="px-4 py-3 font-medium">Handle</th>
              <th className="px-4 py-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {dummyCompetitors.map((c) => (
              <tr className="border-b border-border last:border-0" key={c.handle}>
                <td className="px-4 py-3">{c.name}</td>
                <td className="px-4 py-3">{c.platform}</td>
                <td className="px-4 py-3">{c.handle}</td>
                <td className="px-4 py-3">{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
