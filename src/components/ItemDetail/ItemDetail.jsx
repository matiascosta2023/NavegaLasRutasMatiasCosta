import React from 'react'
import ItemCount from '../ItemCount/ItemCount.jsx'
export default function ItemDetail({producto}){
  return (
    <div className="detail">
      <h2>{producto.title}</h2>
      <p className="small">Categoría: {producto.category}</p>
      <p className="small">Precio: ${producto.price}</p>
      <p style={{marginTop:10}}>{producto.description}</p>
      <div style={{marginTop:12}}>
        <ItemCount stock={producto.stock} />
      </div>
    </div>
  )
}
