import React from 'react'
import Card from './components/card'

const App = () => {
  return (
    <div className='parent'>


      <Card user='aman' age={18} img='https://images.unsplash.com/photo-1788168304028-636e974976b6?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='pagal' age={28} img='https://plus.unsplash.com/premium_photo-1764519370560-3dd2ae9a5f5b?q=80&w=713&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
    </div>
  )
}

export default App