import { useEffect, useEffectEvent, useState } from 'react'
import './App.css'
import { ThemeContext, ThemeProvider } from './contexts/Theme'
import ThemeButton from './components/ThemeButton'
import Card from './components/Card'

function App() {
 const [thememode, setThemeMode] = useState("light")

 const darkTheme = () => {
  setThemeMode("dark")
 }
 const lightTheme = () => {
  setThemeMode("light")
 }

 // actual change in theme

 useEffect( () => {
  document.querySelector('html').classList.remove("light", "dark")
  document.querySelector('html').classList.add(thememode)
 }, [thememode])

  return (
    <>
    <ThemeProvider value={{ themeMode: thememode, darkTheme, lightTheme }}>
    <div className="flex flex-wrap min-h-screen items-center">
  <div className="w-full">
    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
      <ThemeButton/>
    </div>


    <div className="w-full max-w-sm mx-auto">
      <Card />
    </div>

  </div>
</div>
</ThemeProvider>
    </>
  )
}

export default App
