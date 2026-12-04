
import React from 'react'

const Navbar = (props) => {
  function changeTheme() {
    props.setTheme(
      props.theme === 'light' ? 'dark' : 'light'
    )
  }

  return (
    <div className="mt-5">
      <button
        onClick={changeTheme}
        className="rounded bg-blue-500 px-4 py-2 text-white"
      >
        Change Theme
      </button>
    </div>
  )
}

export default Navbar
