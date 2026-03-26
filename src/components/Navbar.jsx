import React from 'react'
import Todolist from '../features/Todolist/Todolist';

function Navbar() {
  return (
    <div>
    <nav className="navbar navbar-dark bg-dark py-3 text-center">
        <h2 className="navbar-brand shadow-sm fw-bold ms-2">TODOLIST</h2>
    </nav>
    <Todolist></Todolist>
    </div>
  )
}

export default Navbar;