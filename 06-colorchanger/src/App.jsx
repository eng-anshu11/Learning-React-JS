
import { useState } from 'react'
import './App.css'

const App = () => {
  const [color, setColor] = useState("grey")
  return(
    <div className='w-full h-screen duration-200' style={{backgroundColor: color}}>
      <div className='fixed flex-wrap justify-center bottom-12 inset-x-0 px-2'>

        <div className="fixed flex-wrap justify-center
        gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">

          <button 
          onClick={()=> setColor('red')}
          className='outline-none px-4 py-1 rounded-full
          text-white shadow-lg' style={{backgroundColor: 'red'}}>Red
          </button>

          <button 
          onClick={()=> setColor('green')}
          className='outline-none px-4 py-1 rounded-full
          text-white shadow-lg' style={{backgroundColor: 'green'}}>Green
          </button>

          <button 
          onClick={()=> setColor('olive')}
          className='outline-none px-4 py-1 rounded-full
          text-white shadow-lg' style={{backgroundColor: 'olive'}}>Olive
          </button>
        </div>
      </div>
    </div>

  );
}

export default App





































/*const App = () => {
  const [color, setColor] = useState(" ")
  return (
    <div className="w-full h-screen duration-200" style={{backgroundColor: color}}
    >
      <div className="fixed flex flex-wrap
      justify-center bottom-12 inset-x-0 px-2">

        <div className="flex flex-wrap justify-center
        gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          <button 
          onClick={()=> setColor("red")}
          className="outline-none px-4 py-1 rounded-full
          text-white shadow-lg"
          style={{backgroundColor: "red"}}>Red
          </button>
          <button 
          onClick={() => setColor("green")}
          className="outline-none px-4 py-1 rounded-full
          text-white shadow-lg"
          style={{backgroundColor: "green"}}>Green</button>
          <button
          onClick={() => setColor("brown")}
          className="outline-none px-4 py-1 rounded-full
          text-white shadow-lg"
          style={{backgroundColor: "brown"}}>Brown</button>
          <button 
          onClick={() => setColor("black")}
          className="outline-none px-4 py-1 rounded-full
          text-white shadow-lg"
          style={{backgroundColor: "black"}}>Black</button>
          <button 
          onClick={() => setColor("orange")}
          className="outline-none px-4 py-1 rounded-full
          text-white shadow-lg"
          style={{backgroundColor: "orange"}}>Orange</button>
          <button 
          onClick={() => setColor("purple")}
          className="outline-none text-white rounded-3xl" 
          style={{backgroundColor: "purple"}}>Purple</button>

          <button 
          onClick={() => setColor("grey")}
          className='outline-none text-2xl text-white shadow-2xl'
          style={{backgroundColor: "grey"}}>Grey</button>

          <button 
          onClick={() => setColor("pink")}
          className='text-white' style={{backgroundColor: "pink"}}>Pink</button>
        </div>
      </div> 
    </div>
  )
}

export default App*/
