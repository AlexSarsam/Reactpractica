import { useEffect, useState } from 'react'

const winLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
]

function checkWinner(board) {
  for (const [a, b, c] of winLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]
    }
  }
  return null
}

export default function Game() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [turn, setTurn] = useState('X')
  const winner = checkWinner(board)

  useEffect(() => {
    document.title = winner
      ? `Ganó ${winner} — Tres en Raya`
      : `Turno: ${turn} — Tres en Raya`
  }, [winner, turn])

  function handleClick(i) {
    if (winner || board[i]) return
    const newBoard = [...board]
    newBoard[i] = turn
    setBoard(newBoard)
    setTurn(turn === 'X' ? 'O' : 'X')
  }

  function reset() {
    setBoard(Array(9).fill(null))
    setTurn('X')
  }

  return (
    <section>
      <h2>Tres en Raya</h2>
      {winner ? <p>¡Ganó {winner}!</p> : <p>Turno actual: {turn}</p>}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 70px)',
          gap: '10px',
          margin: '1rem 0'
        }}
      >
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            style={{
              height: '70px',
              fontSize: '1.5rem'
            }}
          >
            {cell}
          </button>
        ))}
      </div>
      <button onClick={reset}>Reiniciar</button>
    </section>
  )
}
