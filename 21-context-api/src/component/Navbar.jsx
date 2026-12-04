
import { useContext } from 'react'
import Nav2 from './Nav2'
import { PostData } from '../context/ThemeContext'


const Navbar = () => {
   const [theme] = useContext(PostData)
   console.log([theme]);

  return (
    <div className={theme}>
      <h1>Raunak</h1>
      <Nav2/>
    </div>
  )
}

export default Navbar
