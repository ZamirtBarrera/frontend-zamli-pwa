import { useAuthStore } from '../../store/auth.store'

export const Header = () => {
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  const name =
    (typeof user === 'object' && user && 'name' in user && typeof user.name === 'string'
      ? user.name
      : '') || 'Usuario'

  return (
    <header className="w-full h-16 border-b border-slate-200 flex items-center justify-between px-6 bg-white">
      <div>
        <p className="text-sm text-slate-500">Usuario</p>
        <p className="font-semibold">{name}</p>
      </div>
      <button
        onClick={logout}
        className="px-4 py-2 border border-slate-300 rounded-md hover:bg-slate-50 transition"
      >
        Cerrar sesión
      </button>
    </header>
  )
}


