import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginRequest } from '../services/auth.service'
import { useAuthStore } from '../../../store/auth.store'

export const LoginForm = () => {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const { token, user } = await loginRequest({ email, password })
      login(token, user)
      navigate('/', { replace: true })
    } catch (err) {
      console.error(err)
      setError('Credenciales inválidas. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-sm w-full">
      <div className="flex flex-col gap-1">
        <label htmlFor="email">Correo electrónico</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </div>

      {error ? <p className="text-red-500 text-sm">{error}</p> : null}

      <button type="submit" disabled={loading}>
        {loading ? 'Accediendo...' : 'Iniciar sesión'}
      </button>
    </form>
  )
}


