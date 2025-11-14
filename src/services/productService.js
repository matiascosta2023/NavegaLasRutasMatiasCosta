const products = [
  { id: '1', title: 'Campera Urban Fit', category: 'Ropa', price: 18500, stock: 8, description: 'Campera urbana liviana, ideal para media estación.' },
  { id: '2', title: 'Pantalón Cargo Arena', category: 'Ropa', price: 12000, stock: 12, description: 'Pantalón cargo moderno con múltiples bolsillos.' },
  { id: '3', title: 'Zapatillas Street Runner', category: 'Calzado', price: 28000, stock: 6, description: 'Zapatillas estilo urbano de alta comodidad.' },
  { id: '4', title: 'Sandalias Comfort Plus', category: 'Calzado', price: 9500, stock: 18, description: 'Sandalias anatómicas con suela antideslizante.' },
  { id: '5', title: 'Mochila Travel Pro', category: 'Accesorios', price: 21000, stock: 5, description: 'Mochila resistente ideal para viajes o uso diario.' },
  { id: '6', title: 'Gorra Vintage Logo', category: 'Accesorios', price: 7800, stock: 22, description: 'Gorra estilo vintage con diseño bordado.' },
  { id: '7', title: 'Buzo Oversize Classic', category: 'Ropa', price: 15000, stock: 15, description: 'Buzo oversize suave y abrigado.' },
  { id: '8', title: 'Botas Adventure Trek', category: 'Calzado', price: 35000, stock: 4, description: 'Botas trekking con suela de alta tracción.' },
  { id: '9', title: 'Riñonera Night Reflect', category: 'Accesorios', price: 6500, stock: 10, description: 'Riñonera con tiras reflectivas para uso nocturno.' }
]

export function getCategories(){ return Array.from(new Set(products.map(p=>p.category))) }
function delay(ms){ return new Promise(res=>setTimeout(res, ms)) }
export function fetchProducts(){ return delay(400).then(()=>Promise.resolve(products)) }
export function fetchProductsByCategory(category){ return delay(400).then(()=> { const decoded = decodeURIComponent(category); const filtered = products.filter(p => p.category.toLowerCase() === decoded.toLowerCase()); return Promise.resolve(filtered) }) }
export function fetchProductById(id){ return delay(300).then(()=> { const p = products.find(x => x.id === String(id)); if(!p) return Promise.reject(new Error('Producto no encontrado')); return Promise.resolve(p) }) }
