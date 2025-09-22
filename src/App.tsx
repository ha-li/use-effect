import { useState } from 'react'
import './App.css'
// import { MyCheckbox } from './components/MyCheckbox';
// import { MyPhrase } from './components/MyPhrase';
import { NewsFeed } from './components/NewsFeed';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <MyCheckbox /> */}
     {/* <MyPhrase /> */}
     <NewsFeed />
    </>
  )
}

export default App
