
import './Navbar.css'

import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({cartCount, setCartCount, favCount, setFavCount}) => {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  async function logout() {
    localStorage.removeItem("role");
    navigate("/")
    
  }
     
  return (
    <div className="navbar">
      <img
        src="https://logospng.org/download/netflix/logo-netflix-4096.png"
        alt="Netflix"
        className="logo"
      />
      
      <ul className="nav-links">
        <Link to='/home'>
        <li>Home</li>
        </Link>
        
        <Link to='/Contact'>
        <li>Contact</li>
        </Link>


        <Link to='/About'>
        <li>About</li>
        </Link>

        {role && role==="admin"? <Link to= "/addmovie">
        <li>Add Movie</li>
        </Link>: null}

        <Link to='/Favourites'>
        <li>Favourites</li>
        </Link>
        <span className="Fav-count">{favCount}</span>
        
        <Link to='/Cart'>
        <li>Cart</li>
        </Link>
        <span className="Cart-count">{cartCount}</span>
        
        
        <li onClick={logout}>Logout</li>
        
      </ul>
    </div>
  )
}

export default Navbar
