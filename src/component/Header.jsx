import { NavLink } from "react-router"

  
import "../App.css";
 

const Header = () => {
  return (
    <div>
      <nav>
        <NavLink to='/'>Home</NavLink>
      <NavLink to='/login'>Login</NavLink>
      </nav>
    </div>
  )
}

export default Header;