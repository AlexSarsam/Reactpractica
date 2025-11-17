import { useEffect, useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = `Contador: ${count}`
  }, [count])

  return (
    <section>
      <strong>Contador:</strong> {count}
      <div>
        <button onClick={() => setCount(c => c + 1)}>Sumar 1</button>
      </div>
    </section>
  )
}
