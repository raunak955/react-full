import { useContext } from "react"
import { PostData } from "../context/ThemeContext"


const Nav2 = () => {

const [theme,setTheme] = useContext(PostData)


  return (
    <div className='nav2'>
      <h4>Home</h4>
      <h4>About</h4>
      <h4>Contact</h4>
      <h4>Service</h4>
      <h4>{theme}</h4>
    </div>
  )
}

export default Nav2
