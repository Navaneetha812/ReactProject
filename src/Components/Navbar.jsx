
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import './Navbar.css';

function Navbar({cart}) {
    const navigate=useNavigate();
    function change(){
        let v=document.getElementById("productname").value;
        navigate(`/product?search=${v}`)
    }
    return (
        <nav className="navbar">

            <div className="logo">
                🍰 Sweet Cravings
            </div>

            <ul className="nav-links">
                <li><Link to="/home">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/product">Our Products</Link></li>
                <li><Link to="/contacts">Contact Us</Link></li>
                <li>
                    <Link to="/cart" className="cart-icon">
                        <FaShoppingCart />
                        <span>{cart.length}</span>
                    </Link>
                </li>

            </ul>

            <div className="nav-button">
                <input type="text" id="productname" placeholder="Search here..."/>
                <button onClick={change}>Search</button>
            </div>


        </nav>
        
    );
}

export default Navbar;


