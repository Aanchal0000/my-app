import { useEffect, useState } from 'react'
import ClassCard from '../components/ClassCard'
import { deleteClass, getClasses } from '../services/classService'
import type { FitnessClass } from '../types'
import { Link } from 'react-router-dom'
export default function ListPage() {
  const [classes, setClasses] = useState<FitnessClass[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    getClasses()
      .then(setClasses)
      .catch(() => setError('Sorry, we could not load the classes. Please try again.'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = classes.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  )
  const handleDelete = async (id: number) => {
    try {
      await deleteClass(id)
      setClasses((current) => current.filter((item) => item.id !== id))
    } catch {
      setError('Sorry, we could not delete that class. Please try again.')
    }
  }
  return (
    <main>
      <h1>Fitness Classes</h1>
      <p><Link to="/add">Add a class</Link></p>
      <label htmlFor="search">Search classes</label>{' '}
      <input
        id="search"
        type="text"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {loading && <p>Loading classes...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && filtered.length === 0 && (
        <p>No classes match your search.</p>
      )}

      <ul>
        {filtered.map((item) => (
                    <ClassCard key={item.id} fitnessClass={item} onDelete={handleDelete} />
        ))}
      </ul>
    </main>
  )
}