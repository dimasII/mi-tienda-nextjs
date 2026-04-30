'use client'
import { useState } from 'react'

// Definimos los tipos basados en tu base de datos
type Variant = { size: string; stock_quantity: number }
type Product = {
  id: string
  name: string
  description: string
  price: number
  image_url: string | null
  gender: string
  product_variants: Variant[]
}

export default function ProductCard({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string>('')

  return (
    <div className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white">
      {/* Imagen (placeholder por ahora) */}
      <div className="bg-gray-100 h-48 w-full rounded-md mb-4 flex items-center justify-center text-gray-400">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} className="h-full object-cover rounded-md" />
        ) : (
          <span>Sin imagen</span>
        )}
      </div>
      
      {/* Información del producto */}
      <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
      <p className="text-sm text-gray-500 mb-2 truncate">{product.description}</p>
      
      <div className="flex justify-between items-center mb-4">
        <span className="text-xl font-bold text-black">${product.price.toFixed(2)}</span>
        <span className="text-xs font-semibold px-2 py-1 bg-gray-200 rounded-full text-gray-700 capitalize">
          {product.gender === 'female' ? 'Mujer' : product.gender === 'male' ? 'Hombre' : 'Unisex'}
        </span>
      </div>

      {/* Selector de tallas (basado en la tabla product_variants) */}
      <select 
        className="w-full border border-gray-300 p-2 rounded-md mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
        value={selectedSize}
        onChange={(e) => setSelectedSize(e.target.value)}
      >
        <option value="" disabled>Selecciona tu talla</option>
        {product.product_variants && product.product_variants.map((variant) => (
          <option 
            key={variant.size} 
            value={variant.size}
            disabled={variant.stock_quantity === 0}
          >
            Talla {variant.size} {variant.stock_quantity === 0 ? '(Agotado)' : `- ${variant.stock_quantity} disp.`}
          </option>
        ))}
      </select>

      <button 
        className="w-full bg-black text-white font-semibold py-2 rounded-md hover:bg-gray-800 transition disabled:bg-gray-400"
        disabled={!selectedSize}
        onClick={() => alert(`Agregado: ${product.name} talla ${selectedSize}`)}
      >
        Agregar al carrito
      </button>
    </div>
  )
}