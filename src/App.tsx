import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { MyCheckbox } from './components/MyCheckbox'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <MyCheckbox />
    </>
  )
}

export default App
