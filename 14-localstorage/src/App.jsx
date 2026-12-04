import React from 'react'

const App = () => {
 
  let user = JSON.parse(localStorage.getItem('user'))
  console.log(user)
  
  return (
    
    <div>
      app
    </div>
  )
}

export default App
