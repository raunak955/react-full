import React, { useContext } from 'react'
import { PostData } from '../context/ThemeContext'

const Button = () => {

  const [theme,setTheme] = useContext(PostData)

  const changeTheme = () =>{
    setTheme('dark')
  }
  return (
    <div>
      <button onClick={changeTheme}>Change Theme {theme}</button>
    </div>
  )
}

export default Button
