import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6">

      <h1 className="text-3xl font-bold">
        Bienvenido a Churches Planner
      </h1>

      <Link
        to="/login"
        className="px-4 py-2 bg-black text-white rounded-lg"
      >
        Ir a Login
      </Link>

    </div>
  )
}