import { useState } from 'react'
import './App.css'
// import { MyCheckbox } from './components/MyCheckbox';
import { MyPhrase } from './components/MyPhrase';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <MyCheckbox /> */}
     <MyPhrase />
    </>
  )
}

export default App
