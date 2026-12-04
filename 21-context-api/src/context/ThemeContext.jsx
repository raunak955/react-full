import { createContext } from "react"
import { useState } from "react"
 
export const PostData = createContext()


const ThemeContext = (props) => {

  const [theme, setTheme] = useState('light')
  return (
    <div>
      <PostData.Provider value={[theme,setTheme]}>
        {props.children}
      </PostData.Provider>
    </div>
  )
}

export default ThemeContext
