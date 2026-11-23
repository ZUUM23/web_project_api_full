
import "../../../blocks/Nav.css"
import {Link} from "react-router-dom"
function Nav({login, email,onSignOut }) {
 
    return ( 
        <nav className="nav">
           
          {login?  <span className="nav__text">{email}</span>  :<Link  className="nav__text"  to="/signup">registrarse</Link>}
          {login? <span className="nav__text" onClick={onSignOut}>cerrar sesion </span>: <Link className="nav__text" to="/signin">Iniciar sesión</Link>} 
        
        </nav>
     );
}

export default Nav;