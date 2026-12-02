"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/autoplay"
import LoadingSpinner from "@/components/ui/LoadingSpinner"
import ReviewCard from "./ReviewCard"

const ReviewAndRating = () => {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data } = await axios.get("/api/getAllReviews")
        const mapped = (Array.isArray(data) ? data : []).map((r) => ({
          id: r._id,
          name: r.displayName,
          role: "Verified Patient",
          review: r.description,
          rating: r.rating || 5,
        }))
        setReviews(mapped)
      } catch (err) {
        console.error("Failed to fetch reviews:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchReviews()
  }, [])

  if (loading) {
    return (
      <section className="bg-gradient-to-br from-sky-50 to-teal-50 py-16">
        <LoadingSpinner label="Loading patient reviews..." />
      </section>
    )
  }

  if (reviews.length === 0) return null

  return (
    <section className="bg-gradient-to-br from-sky-50 to-teal-50 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3">
            What Our Healthcare Community Says
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Verified reviews from patients and families using VitaCare Hub
          </p>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          loop={reviews.length > 3}
          breakpoints={{
            480: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
            1440: { slidesPerView: 4, spaceBetween: 24 },
          }}
          className="pb-8"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              <ReviewCard {...review} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default ReviewAndRating
