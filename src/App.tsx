import { useState } from 'react'
import MallMap from './components/MallMap.tsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app-container">
      {/*Parter Mall*/}
      <MallMap />
    </main>
  )
}

export default App
