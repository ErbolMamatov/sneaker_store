import { useEffect, useState } from 'react'
import { getReviews } from '../../api/reviewsApi'
import Button from '../UI/Button'
import { StarIcon as StarSolid } from '@heroicons/react/24/solid'
import { StarIcon as StarOutline } from '@heroicons/react/24/outline'
import './Reviews.css'

const fallbackReviews = [
  {
    id: 1,
    name: 'Alex Morgan',
    comment: 'Very soft inside, looks premium outside, and fits perfectly with daily outfits.',
    rating: 5,
    avatar_url: '/adidas.png',
    image: '/shoe1.png',
  },
  {
    id: 2,
    name: 'Chris Taylor',
    comment: 'I wanted one pair for city walks and casual outfits. This ended up being exactly that.',
    rating: 4,
    avatar_url: '/jordan.png',
    image: '/shoe2.png',
  },
  {
    id: 3,
    name: 'Sam Lewis',
    comment: 'The delivery was quick, the quality feels great, and the comfort is noticeable from day one.',
    rating: 5,
    avatar_url: '/basket.png',
    image: '/buts1.png',
  },
]

const normalizeReviews = (items) => {
  if (!Array.isArray(items) || items.length === 0) return fallbackReviews

  return items.map((item, index) => ({
    id: item.id ?? index,
    name: item.name ?? 'Customer',
    comment: item.comment ?? 'Great pair of sneakers.',
    rating: Number(item.rating ?? 5),
    avatar_url: item.avatar_url || '/shoe1.png',
    image: item.image || item.avatar_url || '/shoe2.png',
  }))
}

const Reviews = () => {
  const [reviews, setReviews] = useState(fallbackReviews)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const data = await getReviews()
        setReviews(normalizeReviews(data))
      } catch (error) {
        console.error('Failed to load reviews:', error)
        setReviews(fallbackReviews)
      } finally {
        setLoading(false)
      }
    }

    fetchReviews()
  }, [])

  return (
    <section className="reviews section-spacing" id="reviews">
      <div className="r-header">
        <div>
          <p className="eyebrow">Trusted by customers</p>
          <h2>Reviews</h2>
        </div>
        <Button variant="dark">See all</Button>
      </div>

      {loading ? <p className="section-note">Loading reviews...</p> : null}

      <div className="r-cards">
        {reviews.slice(0, 3).map((item) => (
          <article className="r-card" key={item.id}>
            <div className="r-card-top">
              <div className="r-user-row">
                <img className="r-avatar" src={item.avatar_url} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <div className="r-stars">
                    {Array.from({ length: 5 }).map((_, i) =>
                      i < item.rating ? (
                        <StarSolid key={`solid-${item.id}-${i}`} className="star filled" />
                      ) : (
                        <StarOutline key={`outline-${item.id}-${i}`} className="star" />
                      ),
                    )}
                    <span>{item.rating.toFixed(1)}</span>
                  </div>
                </div>
              </div>

              <p>{item.comment}</p>
            </div>

            <div className="r-card-bottom">
              <img src={item.image} alt={`Review by ${item.name}`} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Reviews
