import { LoginForm } from '../features/auth/components/LoginForm'

export const LoginPage = () => {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <section className="w-full max-w-md border rounded-lg p-6 shadow-sm space-y-4">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold">Iniciar sesión</h1>
          <p className="text-sm text-gray-500">
            Ingresa tus credenciales para acceder a Zamli.
          </p>
        </header>
        <LoginForm />
      </section>
    </main>
  )
}


