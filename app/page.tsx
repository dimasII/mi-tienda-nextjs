import { createClient } from '@/utils/supabase/server'
import ProductCard from '@/componets/ProductCard'

export default async function Home() {
  const supabase = await createClient()

  const { data: products, error } = await supabase
    .from('products')
    .select(`
      *,
      product_variants (size, stock_quantity)
    `)

  // Control de errores en terminal
  if (error) {
    console.error("ERROR DE SUPABASE:", error)
  }
  
  console.log("DATOS RECIBIDOS:", products)

  return (
    <main className="min-h-screen bg-background">
      
      {/* Sección Hero (Cabecera Principal) */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        {/* Elemento decorativo de fondo */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-600/20 blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20 sm:py-32 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
            Lleva tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Rendimiento</span> al Máximo
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            Descubre nuestra colección premium de ropa y zapatillas deportivas. Diseñadas para acompañarte en cada paso, salto y meta alcanzada.
          </p>
        </div>
      </section>

      {/* Contenedor Principal de la Tienda */}
      <div className="max-w-7xl mx-auto px-6 py-16 sm:py-24 lg:px-8">
        <div className="flex items-center justify-between mb-10 border-b border-gray-200 dark:border-gray-800 pb-4">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Últimos Lanzamientos
          </h2>
        </div>

        {/* Lógica de Renderizado: Productos o Estado Vacío */}
        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        ) : (
          /* Diseño Mejorado para el "Estado Vacío" */
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-gray-50 dark:bg-[#0a0a0a] rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="w-20 h-20 mb-6 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-gray-500 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Inventario vacío
            </h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm">
              Aún no hay productos publicados en la tienda. Añade algunos artículos desde tu base de datos en Supabase para empezar a vender.
            </p>
          </div>
        )}
      </div>
      
    </main>
  )
}