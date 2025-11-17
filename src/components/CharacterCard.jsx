import { Link } from 'react-router-dom'

function CharacterCard({ character }) {
  const name = character.title ?? character.name
  const image = character.movie_banner ?? character.image ?? ''
  const description = character.description ?? 'Sin descripción'

  return (
    <li>
      <h3>{name}</h3>
      {image && <img src={image} alt={name} />}
      <p>{description.substring(0, 100)}...</p>
      <Link to={`/characters/${character.id}`}>Ver más</Link>
    </li>
  )
}

export default CharacterCard
