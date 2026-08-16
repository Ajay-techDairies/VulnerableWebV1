import { Link } from "react-router-dom";
import Home from "../pages/Home";
import "../style/nav.css"

function Nav(){
    return(
        <nav>
            <Link to="/">Home</Link>
            <Link to="/Login">Login</Link>
            <Link to="/Notes">Notes</Link>
            <Link to="/Register">Register</Link>
            <Link to="/Dashboard">Dashboard</Link>
            <Link to="/Upload">Upload</Link>
        </nav>
    

    )
  
}

export default Nav;