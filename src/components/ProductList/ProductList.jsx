import { useEffect, useMemo, useState } from 'react'
import { getProducts } from '../../api/productsApi'
import Button from '../UI/Button'
import './ProductList.css'

const fallbackProducts = [
  {
    id: 1,
    name: 'Air Max Pulse',
    price: 149,
    images: ['/shoe1.png'],
    is_new: true,
    category: 'Lifestyle',
  },
  {
    id: 2,
    name: 'Jordan Street Edge',
    price: 179,
    images: ['/jordan.png'],
    is_new: true,
    category: 'Basketball',
  },
  {
    id: 3,
    name: 'Nike Glide Runner',
    price: 129,
    images: ['/shoe2.png'],
    is_new: false,
    category: 'Running',
  },
  {
    id: 4,
    name: 'Daily Motion Low',
    price: 119,
    images: ['/buts1.png'],
    is_new: false,
    category: 'Daily wear',
  },
]

const normalizeProducts = (items) => {
  if (!Array.isArray(items) || items.length === 0) return fallbackProducts

  return items.map((item, index) => ({
    id: item.id ?? index,
    name: item.name ?? 'New sneakers',
    price: item.price ?? 0,
    images: Array.isArray(item.images) && item.images.length ? item.images : ['/shoe1.png'],
    is_new: Boolean(item.is_new),
    category: item.category ?? 'Premium drop',
  }))
}

const ProductList = () => {
  const [products, setProducts] = useState(fallbackProducts)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts()
        setProducts(normalizeProducts(data))
      } catch (error) {
        console.error('Failed to load products:', error)
        setProducts(fallbackProducts)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const featuredProducts = useMemo(() => products.slice(0, 4), [products])

  return (
    <section className="products section-spacing" id="new-drops">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Fresh release</p>
          <h2>Don’t miss out on new drops</h2>
        </div>
        <Button variant="dark">Shop new drops</Button>
      </div>

      {loading ? <p className="section-note">Loading products...</p> : null}

      <div className="product-grid">
        {featuredProducts.map((item) => (
          <article className="product-card" key={item.id}>
            <div className="product-image-wrap">
              {item.is_new ? <span className="badge">New</span> : null}
              <img src={item.images[0]} alt={item.name} />
            </div>
            <div className="product-body">
              <div>
                <p className="product-category">{item.category}</p>
                <h3>{item.name}</h3>
              </div>
              <div className="product-meta">
                <span>${item.price}</span>
                <button>View product</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProductList
