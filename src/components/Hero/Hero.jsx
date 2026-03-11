import HeroImg from '/hero.svg'
import Shoe1 from '/shoe1.png'
import Shoe2 from '/shoe2.png'
import Button from '../UI/Button'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero-card section-spacing" id="top">
      <div className="hero-copy">
        <span className="hero-chip">Nike product of the year</span>
        <h2>
          Comfort that moves with you, style that stays with you.
        </h2>
        <p>
          Discover the latest Air Max collection with lightweight cushioning,
          everyday support, and the bold look that makes every step stand out.
        </p>

        <div className="hero-actions">
          <Button>Shop now</Button>
          <Button variant="secondary">Explore collection</Button>
        </div>

        <div className="hero-stats">
          <div>
            <strong>24k+</strong>
            <span>happy customers</span>
          </div>
          <div>
            <strong>4.9</strong>
            <span>average rating</span>
          </div>
          <div>
            <strong>300+</strong>
            <span>fresh arrivals</span>
          </div>
        </div>
      </div>

      <div className="hero-visual" style={{ backgroundImage: `url(${HeroImg})` }}>
        <div className="hero-floating hero-floating-top">
          <img src={Shoe1} alt="Blue Nike Air Max" />
          <div>
            <strong>Air Max Blue</strong>
            <span>Soft daily cushioning</span>
          </div>
        </div>

        <div className="hero-floating hero-floating-bottom">
          <img src={Shoe2} alt="Orange Nike Air Max" />
          <div>
            <strong>Air Max Sunset</strong>
            <span>New drop this week</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
