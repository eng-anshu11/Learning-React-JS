import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'



function App() {

  let [counter, anshuCounter] = useState(5)

  // let counter = 10
  const addValue = () => {
    console.log('clicked', counter)
    // counter = counter + 1
    // anshuCounter(counter + 1)
    if (counter < 20) {
      anshuCounter(counter + 1)
    }
  }

  const removeValue = () => {
    if (counter > 0) {
      anshuCounter(counter - 1)
    }
  }

  return (
    <>
      <h1>chai or react with anshu</h1>
      <h2>counter value: {counter}</h2>

      <button onClick={addValue}>Add value {counter}</button>
      <br/>
      <button onClick={removeValue}>Remove value {counter}</button>
      <p>sooy:{counter}</p>
    </>
  )
}

export default App


// import {useState} from "react";

// function App () {

//   const[count, setCounter] = useState(0)
//   console.log("app rendred");
//   return(
//   <div>
//     <h1>count:{count}</h1>
//     <button onClick={() => setCounter(count + 1)}>Increases</button>
//     <br />
//     <button onClick={() => setCounter(count - 1)}>Decrease</button>
//   </div>
//   );
// }

// export default App
