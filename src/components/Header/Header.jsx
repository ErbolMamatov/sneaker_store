import Logo from '../../assets/logo.png'
import { IoSearch } from 'react-icons/io5'
import { FaUser } from 'react-icons/fa6'
import { HiOutlineShoppingBag } from 'react-icons/hi2'
import './Header.css'

const menu = [
  { label: 'New Drops', href: '#new-drops' },
  { label: 'Categories', href: '#categories' },
  { label: 'Reviews', href: '#reviews' },
]

const Header = () => {
  return (
    <div className="app-shell pb-0">
      <header className="header app-container">
        <nav className="menu" aria-label="Main navigation">
          {menu.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#top" className="logo" aria-label="Do It Right home">
          <img src={Logo} alt="Do It Right logo" />
        </a>

        <div className="btns" aria-label="User actions">
          <button className="icon-btn" aria-label="Search products">
            <IoSearch />
          </button>
          <button className="icon-btn" aria-label="Open profile">
            <FaUser />
          </button>
          <button className="cart-btn" aria-label="Shopping cart">
            <HiOutlineShoppingBag />
            <span>2</span>
          </button>
        </div>
      </header>
    </div>
  )
}

export default Header
