import React from "react";
import { Link } from "react-router-dom";
import './Nav.css';

function Nav() {
    return (
        <>
            <nav>
                <Link to="/" className="sle" id="1">📈 Dashboard</Link>
                <Link to="/portfolio" className="sle" id="2"> 💼 View Portfolio</Link>
                <Link to="/orders" className="sle" id="3">📋 View Orders</Link>
                <Link to="/Profile" className="sle" id="4">💼 Profile </Link>
            </nav>
        </>
    )
}
export default Nav;