import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import { getCategories } from '../../services/productService.js'

export default function NavBar(){
  const cats = getCategories()
  return (
    <nav>
      <Link to="/" className="btn" style={{background:'rgba(255,255,255,0.08)'}}>Tienda</Link>
      <div style={{marginLeft:12,display:'flex',gap:8,alignItems:'center'}}>
        <NavLink to="/" end className={({isActive})=> isActive ? 'active' : ''}>Todos</NavLink>
        {cats.map(c=>(
          <NavLink key={c} to={`/category/${encodeURIComponent(c)}`} className={({isActive})=> isActive ? 'active' : ''}>
            {c}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
