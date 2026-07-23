import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center px-5 py-20 text-center">
      <div>
        <div className="text-7xl">⚽</div>
        <h1 className="mt-4 text-5xl font-extrabold">
          4<span className="text-brand-red">0</span>4
        </h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-muted">
          Off target! The page you're looking for has gone out of bounds.
        </p>
        <Link to="/" className="btn btn-primary mt-6">Back to home</Link>
      </div>
    </section>
  )
}
