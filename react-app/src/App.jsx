import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import Spinner from './Spinner'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(false)

  const timeout = function(milliSecs) {
    return new Promise((resolve, reject)=>{
      setTimeout( ()=>resolve('timeout completed'), milliSecs)
    })
  }

  const handleTimeoutClick = () => {
    setLoading(true)
    timeout(2000)
    .catch(console.warn)
    .finally(() => setLoading(false))
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        {!loading ? <button onClick={handleTimeoutClick}>Timeout now</button> : null}

        {loading ? <Spinner /> : null}
      </div>
    </>
  )
}

export default App
