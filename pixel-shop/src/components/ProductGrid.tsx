import { useProducts } from '../hooks/useProducts'
import ProductCard from './ProductCard'
import ProductCardSkeleton from './ProductCardSkeleton'
import ErrorMessage from './ErrorMessage'
import type { ProductParams } from '../api/products'
import type { Product } from '../schemas/product'

const gridClass = 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'

type ProductGridProps = {
  params?: ProductParams
  select?: (products: Product[]) => Product[]
  skeletonCount?: number
}

function ProductGrid({ params = {}, select, skeletonCount = 8 }: ProductGridProps) {
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useProducts(params, select)

  if (isPending) {
    return (
      <div className={gridClass}>
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    )
  }

  if (isError) {
    return <ErrorMessage message={error.message} onRetry={refetch} />
  }

  if (data.length === 0) {
    return <p className="py-16 text-center text-muted">محصولی پیدا نشد</p>
  }

  return (
    <div className={`${gridClass} transition-opacity ${isPlaceholderData ? 'opacity-50' : ''}`}>
      {data.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductGrid