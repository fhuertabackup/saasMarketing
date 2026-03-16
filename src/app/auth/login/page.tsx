export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md rounded-lg border border-border bg-white p-6">
      <h1 className="text-2xl font-semibold">Iniciar sesión</h1>
      <p className="mt-2 text-sm text-muted">Autenticación base con credenciales.</p>
      <form className="mt-6 space-y-4">
        <input className="w-full rounded-md border border-border px-3 py-2" placeholder="email@empresa.com" type="email" />
        <input className="w-full rounded-md border border-border px-3 py-2" placeholder="********" type="password" />
        <button className="w-full rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white" type="submit">
          Entrar
        </button>
      </form>
    </div>
  );
}
