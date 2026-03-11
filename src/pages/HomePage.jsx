import Hero from '../components/Hero/Hero'
import ProductList from '../components/ProductList/ProductList'
import Categories from '../components/Categories/Categories'
import Reviews from '../components/Reviews/Reviews'

const HomePage = () => {
  return (
    <main className="app-shell">
      <div className="app-container">
        <h1 className="home-title">
          Do it <span>right</span>
        </h1>
        <Hero />
        <ProductList />
        <Categories />
        <Reviews />
      </div>
    </main>
  )
}

export default HomePage
