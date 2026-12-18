import { Link } from 'react-router-dom';
import React from 'react'
import './Products.css'
import { Outlet } from 'react-router-dom';

function Products() {
  return (
  <div className="category-menu">
    <ul>
        <li><Link to="cakes">Cakes</Link></li>
        <li><Link to="donuts">Donuts</Link></li>
        <li><Link to="pastries">Pastries</Link></li>
        <li><Link to="cookies">Cookies</Link></li>
    </ul>
    <Outlet/>
  </div>
  )
}

export default Products

