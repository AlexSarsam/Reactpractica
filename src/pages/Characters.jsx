import CharacterCard from '../components/CharacterCard.jsx'
import useFilms from '../hooks/useFilms.js'
import { useState } from 'react'

export default function Characters() {
  const { films, loading, error, reload } = useFilms()
  const [search, setSearch] = useState(localStorage.getItem('search') || '')

  const filteredFilms = films.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase())
  )

  function handleSearch(e) {
    const value = e.target.value
    setSearch(value)
    localStorage.setItem('search', value)
  }

  if (loading) return <p>Cargando películas...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <section>
      <h2>Películas de Studio Ghibli</h2>
      <input
        type="text"
        placeholder="Buscar película..."
        value={search}
        onChange={handleSearch}
        style={{ marginBottom: '1rem', padding: '0.5rem', width: '100%' }}
      />
      <button onClick={reload}>Recargar desde la API</button>
      <p>Total: {filteredFilms.length}</p>
      <ul>
        {filteredFilms.map(film => (
          <CharacterCard key={film.id} character={film} />
        ))}
      </ul>
    </section>
  )
}
