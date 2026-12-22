import { Link } from 'react-router-dom'

export default function Placeholder({ title, text }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      <p className="mt-3 text-slate-600">{text}</p>
      <Link to="/" className="mt-8 inline-block font-semibold text-emerald-800 hover:underline">← Back to home</Link>
    </section>
  )
}
