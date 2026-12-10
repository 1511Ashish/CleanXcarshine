import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReviewSlide } from '../../types'

export function ReviewCarousel({ reviews }: { reviews: ReviewSlide[] }) {
  const [index, setIndex] = useState(0)
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next')
  const [animationKey, setAnimationKey] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const pointerStartX = useRef<number | null>(null)
  if (reviews.length === 0) return null

  const visibleReviews = Array.from({ length: Math.min(3, reviews.length) }, (_, offset) => reviews[(index + offset) % reviews.length])
  const goTo = (nextIndex: number, direction: number) => {
    setSlideDirection(direction > 0 ? 'next' : 'prev')
    setAnimationKey(value => value + 1)
    setIndex((nextIndex + reviews.length) % reviews.length)
  }
  const shift = (direction: number) => goTo(index + direction, direction)

  return <div className="review-carousel" role="region" aria-label="Customer review carousel" aria-roledescription="carousel"
    onTouchStart={event => {
      touchStartX.current = event.changedTouches[0]?.clientX ?? null
    }}
    onTouchEnd={event => {
      if (touchStartX.current === null) return
      const endX = event.changedTouches[0]?.clientX
      const distance = endX === undefined ? 0 : endX - touchStartX.current
      if (Math.abs(distance) > 45) shift(distance < 0 ? 1 : -1)
      touchStartX.current = null
    }}
    onTouchCancel={() => { touchStartX.current = null }}>
    {/* {reviews.some(review => review.sample) && <p className="review-sample-note">Illustrative sample reviews — these are not verified customer testimonials.</p>} */}
    <div className="review-carousel-controls">
      <span>{index + 1} / {reviews.length}</span>
      <button aria-label="Previous reviews" onClick={() => shift(-1)}><ArrowLeft size={17}/></button>
      <button aria-label="Next reviews" onClick={() => shift(1)}><ArrowRight size={17}/></button>
    </div>
    <div key={animationKey} className={`review-cards slide-${slideDirection}`} aria-live="polite"
      onPointerDown={event => {
        if (event.pointerType === 'mouse' && event.button === 0) pointerStartX.current = event.clientX
      }}
      onPointerUp={event => {
        if (pointerStartX.current === null) return
        const distance = event.clientX - pointerStartX.current
        if (Math.abs(distance) > 55) shift(distance < 0 ? 1 : -1)
        pointerStartX.current = null
      }}
      onPointerCancel={() => { pointerStartX.current = null }}
      onDragStart={event => event.preventDefault()}>
      {visibleReviews.map((review, position) => <article className="review-card" key={`${index}-${position}-${review.name}`}>
        <div className="review-quote-mark" aria-hidden="true">“</div>
        <blockquote>{review.content}</blockquote>
        <div className="review-attribution"><strong>{review.name}</strong><span>{review.service}</span></div>
        {review.sample && <small className="review-card-sample">Illustrative sample</small>}
      </article>)}
    </div>
    <div className="review-dots">{reviews.map((review, i) => <button key={`${review.name}-${i}`} aria-label={`Show review set ${i + 1}`} aria-current={index === i} onClick={() => goTo(i, i >= index ? 1 : -1)}/>)}</div>
  </div>
}
