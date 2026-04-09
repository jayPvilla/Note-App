import { useState } from 'react'
import './App.css'
import AddNote from './components/AddNote'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='page'>
        <div className='container'>
          <AddNote />
        </div>
      </div>
    </>
  )
}

export default App
