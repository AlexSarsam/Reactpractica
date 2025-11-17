import { NavLink, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Characters from './pages/Characters.jsx'
import Contact from './pages/Contact.jsx'
import Game from './pages/Game.jsx'
import FilmDetail from './pages/FilmDetail.jsx'

export default function App() {
  return (
    <>
      <header>
        <h1>Ghibli App</h1>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/characters">Characters</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/game">Game</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/game" element={<Game />} />
          <Route path="/characters/:id" element={<FilmDetail />} />
        </Routes>
      </main>
    </>
  )
}
