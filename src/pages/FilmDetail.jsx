import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function FilmDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [film, setFilm] = useState(null)

  useEffect(() => {
    fetch(`https://ghibliapi.vercel.app/films/${id}`)
      .then(res => res.json())
      .then(data => setFilm(data))
  }, [id])

  if (!film) return <p>Cargando...</p>

  return (
    <section>
      <button onClick={() => navigate(-1)}>⬅ Volver</button>
      <h2>{film.title}</h2>
      <img src={film.movie_banner} alt={film.title} />
      <p><strong>Director:</strong> {film.director}</p>
      <p><strong>Año:</strong> {film.release_date}</p>
      <p>{film.description}</p>
    </section>
  )
}
