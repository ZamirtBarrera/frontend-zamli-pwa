import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/pos', label: 'Punto de Venta' },
  { to: '/products', label: 'Productos' },
]

export const Sidebar = () => {
  const location = useLocation()

  return (
    <aside className="w-64 h-screen bg-slate-900 text-white flex flex-col p-6 gap-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-400">Zamli</p>
        <h2 className="text-2xl font-semibold">Panel</h2>
      </div>
      <nav className="flex flex-col gap-2">
        {links.map((link) => {
          const isActive = location.pathname === link.to

          return (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded px-3 py-2 transition ${
                isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}


