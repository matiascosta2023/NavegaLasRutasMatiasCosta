import React,{useEffect,useState} from 'react'
import { useParams } from 'react-router-dom'
import ItemDetail from '../ItemDetail/ItemDetail.jsx'
import { fetchProductById } from '../../services/productService.js'

export default function ItemDetailContainer(){
  const { id } = useParams()
  const [product,setProduct] = useState(null)
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState(null)

  useEffect(()=>{
    setLoading(true); setError(null)
    fetchProductById(id).then(p=>setProduct(p)).catch(e=>setError(e.message||'No encontrado')).finally(()=>setLoading(false))
  },[id])

  if(loading) return <p className="small">Cargando detalle...</p>
  if(error) return <p className="small">Error: {error}</p>
  if(!product) return <p className="small">Producto no encontrado</p>

  return <ItemDetail producto={product} />
}
