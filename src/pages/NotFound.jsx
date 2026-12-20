import { Link } from 'react-router-dom'
import Sticker from '../components/Sticker.jsx'

export default function NotFound({ message = "This page doesn't exist (yet)." }) {
  return (
    <div className="card mx-auto max-w-lg animate-fade-up p-10 text-center">
      <Sticker tone="pink" rotate={-6}>🐛 404: page not found</Sticker>
      <h1 className="mt-6 text-2xl font-bold">Oops, wrong turn</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">{message}</p>
      <Link to="/" className="btn-primary mt-6">
        Take me home
      </Link>
    </div>
  )
}
