import { useState } from 'react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import { A11y, Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperInstance } from 'swiper'
import type { Review } from '../../types'
import { testimonials } from '../../data'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

type ReviewItem = Review

export function ReviewCarousel({ reviews = testimonials }: { reviews?: ReviewItem[] }) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null)
  if (!reviews.length) return null

  return <div className="review-carousel">
    <Swiper modules={[A11y, Autoplay, Pagination]} onSwiper={setSwiper} loop={reviews.length >= 3} autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }} pagination={{ clickable: true }} spaceBetween={18} slidesPerView={1} breakpoints={{ 768: { slidesPerView: 2 }, 1025: { slidesPerView: 3 } }}>
      {reviews.map((review, index) => <SwiperSlide key={`${review.name}-${index}`}><article className="review-card"><span className="stars" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: review.rating }, (_, i) => <Star key={i} size={14} fill="currentColor" />)}</span><blockquote>“{review.quote}”</blockquote><div className="review-person"><div><strong>{review.name}</strong><span>{review.date || review.role}</span></div></div></article></SwiperSlide>)}
    </Swiper>
    <div className="review-carousel-controls"><button type="button" aria-label="Previous review" onClick={() => swiper?.slidePrev()}><ArrowLeft size={17} /></button><button type="button" aria-label="Next review" onClick={() => swiper?.slideNext()}><ArrowRight size={17} /></button></div>
  </div>
}
