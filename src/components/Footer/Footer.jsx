import Button from '../UI/Button'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="app-shell pt-0">
      <div className="app-container footer-card">
        <div className="footer-top">
          <div>
            <p className="eyebrow">Stay in motion</p>
            <h2>Get updates on new drops and exclusive offers.</h2>
          </div>
          <form className="footer-form">
            <input type="email" placeholder="Your email address" />
            <Button>Join now</Button>
          </form>
        </div>

        <div className="footer-bottom">
          <div>
            <strong>DO IT RIGHT</strong>
            <p>Modern sneakers, premium comfort, and bold everyday style.</p>
          </div>

          <div className="footer-links">
            <a href="#new-drops">New drops</a>
            <a href="#categories">Categories</a>
            <a href="#reviews">Reviews</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
