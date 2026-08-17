import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="SmartLogix home">
        <span className="brand-mark">S</span>
        <span>SmartLogix<span className="brand-dot">.</span></span>
      </Link>
      <nav className="nav-links" aria-label="Primary navigation">
        <NavLink to="/">HOME</NavLink>
        <NavLink to="/events">EVENTS</NavLink>
      </nav>
    </header>
  )
}

export default Navbar