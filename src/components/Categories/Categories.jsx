import { useState } from 'react'
import './Categories.css'

const shoes = [
  { title: 'Lifestyle shoes', img: '/lifestyle.png', desc: 'Clean fits for everyday movement.' },
  { title: 'Basketball shoes', img: '/basket.png', desc: 'Fast cuts, secure support, bold energy.' },
  { title: 'Street sneakers', img: '/jordan.png', desc: 'The pair that keeps your outfit ahead.' },
  { title: 'Air Max essentials', img: '/shoe1.png', desc: 'Soft steps with premium comfort.' },
  { title: 'Running shoes', img: '/shoe2.png', desc: 'Lightweight feel for daily distance.' },
  { title: 'Sport classics', img: '/buts1.png', desc: 'Retro shape with modern comfort.' },
]

export default function Categories() {
  const [i, setI] = useState(0)
  const step = 2
  const next = () => setI((current) => (current + step < shoes.length ? current + step : current))
  const prev = () => setI((current) => (current > 0 ? current - step : 0))

  return (
    <section className="categories-section section-spacing" id="categories">
      <div className="categories-header">
        <div>
          <p className="categories-kicker">Built for every move</p>
          <h2>Categories</h2>
        </div>
        <div className="arr1">
          <button onClick={prev} className="arr1-btn gray" disabled={i === 0}>
            ‹
          </button>
          <button onClick={next} className="arr1-btn white" disabled={i + step >= shoes.length}>
            ›
          </button>
        </div>
      </div>

      <div className="categories-cards">
        {shoes.slice(i, i + step).map((s) => (
          <article key={s.title} className="category-card">
            <div className="category-image-wrap">
              <img src={s.img} alt={s.title} />
            </div>
            <div className="category-bottom">
              <div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
              <button className="open-btn" aria-label={`Open ${s.title}`}>
                ↗
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
