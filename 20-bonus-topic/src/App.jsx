
import React, { useState } from 'react'
import Navbar from './components/Navbar'

const App = () => {
  const [theme, setTheme] = useState('light')

  return (
    <div
      className={`min-h-screen p-5 ${
        theme === 'light'
          ? 'bg-white text-black'
          : 'bg-gray-900 text-white'
      }`}
    >
      <h1>Theme is {theme}</h1>

      <Navbar theme={theme} setTheme={setTheme} />
    </div>
  )
}

export default App
