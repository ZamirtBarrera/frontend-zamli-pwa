import { useAuthStore } from '../store/auth.store'

export const HomePage = () => {
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  const name =
    (typeof user === 'object' && user && 'name' in user && typeof user.name === 'string'
      ? user.name
      : '') || 'Usuario'

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-semibold">Bienvenido, {name}</h1>
      <button onClick={logout} className="px-4 py-2 border rounded">
        Cerrar sesión
      </button>
    </main>
  )
}


