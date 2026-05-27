import React from "react";
import { Link } from 'react-router-dom';
import "./Navbar.css"
function Navbar()
{
    return(
        <div className="navbar">
            <h1>My Blog</h1>
        <form>
            <ul>
                <li>
                    <Link to='/'>Home</Link>
                </li>
                <li>
                    <Link to='/send'>Send</Link>
                </li>
                <li>
                    <Link to='/update'>Update</Link>
                </li>
                <li>
                    <Link to='/delete'>Delete</Link>
                </li>
            </ul>
            </form>
        
        </div>
    );
}
export default Navbar