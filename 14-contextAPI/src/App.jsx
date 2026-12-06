import { useState } from 'react'
import './App.css'
import UserContext from './context/UserContext'
import ContextProvider from './context/UserContextProvider'
import Login from './components/Login'
import Profile from './components/Profile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <ContextProvider>
      <h1>hello my name is batman!</h1>
      <Login />
      <Profile />
    </ContextProvider>
  )
}

export default App
