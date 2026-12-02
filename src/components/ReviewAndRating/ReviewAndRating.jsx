"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import axios from "axios";
import {
  ArrowLeft,
  ArrowRight,
  MessageSquarePlus,
  Star,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ReviewCard from "./ReviewCard";

const ReviewAndRating = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    displayName: "",
    description: "",
    rating: 5,
  });
  const swiperRef = useRef(null);

  const fetchReviews = async () => {
    try {
      const { data } = await axios.get("/api/getAllReviews");
      const mapped = (Array.isArray(data) ? data : []).map((r) => ({
        id: r._id,
        name: r.displayName,
        role: "Verified Patient",
        review: r.description,
        rating: r.rating || 5,
      }));
      setReviews(mapped);
    } catch (err) {
      console.error("Failed to fetch reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!form.displayName.trim() || !form.description.trim()) {
      toast.error("Please enter your name and review.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post("/api/addReview", {
        displayName: form.displayName.trim(),
        description: form.description.trim(),
        rating: Number(form.rating),
      });
      toast.success("Thank you for sharing your review!");
      setForm({ displayName: "", description: "", rating: 5 });
      setOpen(false);
      fetchReviews();
    } catch {
      toast.error("Failed to submit review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const avgNumeric =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) /
        reviews.length
      : 5.0;
  const avgRating = avgNumeric.toFixed(1);

  return (
    <section
      className="py-14 lg:py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #F2F8FA 46%, #C5DEE6 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered MedSphere Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <span className="inline-block text-xs font-medium text-[#5C6B70]">
            (Testimonials)
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-[-0.03em] text-[#0D0D0D] leading-[1.1]">
            Why 30,000+ Patients
            <br />
            <span className="font-editorial text-[#0D0D0D] text-[1.12em]">
              choose us every year
            </span>
          </h2>
          {reviews.length > 0 && (
            <p className="text-xs font-medium text-[#354B52] pt-1">
              Rated {avgRating} / 5.0 across {reviews.length} verified patient
              reviews
            </p>
          )}
        </div>

        {/* Reviews Carousel */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[...Array(3)].map((_, idx) => (
              <div
                key={idx}
                className="rounded-[24px] bg-white p-6 animate-pulse space-y-4"
              >
                <div className="h-4 w-24 rounded bg-[#EAF3F6]" />
                <div className="h-16 w-full rounded bg-[#FAFAFA]" />
                <div className="h-10 w-40 rounded-full bg-[#FAFAFA]" />
              </div>
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{
              delay: 4200,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={reviews.length > 3}
            breakpoints={{
              640: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 22 },
            }}
            className="pb-2"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id} className="h-auto">
                <ReviewCard {...review} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="rounded-[24px] bg-white/90 border border-white p-10 text-center">
            <p className="text-base font-medium text-[#0D0D0D]">
              Be the first to share your VitaCare Hub experience.
            </p>
          </div>
        )}

        {/* Centered Navigation Arrows + Write Review Pill */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          {reviews.length > 1 && (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#243B42] shadow-sm hover:bg-[#FAFAFA] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3E859B] text-white shadow-sm hover:bg-[#243B42] transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white text-xs sm:text-sm font-medium shadow-sm transition-colors"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Write a Review</span>
          </button>
        </div>
      </div>

      {/* Review Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-[#0D0D0D]">
              Share Your Experience
            </DialogTitle>
            <DialogDescription className="text-[#5C6B70]">
              Your feedback helps other patients find trusted care on VitaCare
              Hub.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitReview} className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label htmlFor="reviewName">Your Name *</Label>
              <Input
                id="reviewName"
                placeholder="Enter your name"
                value={form.displayName}
                onChange={(e) =>
                  setForm({ ...form, displayName: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label>Rating</Label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setForm({ ...form, rating: star })}
                    className="p-1"
                    aria-label={`Rate ${star} stars`}
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= form.rating
                          ? "fill-[#243B42] text-[#243B42]"
                          : "fill-[#E6ECEE] text-[#E6ECEE]"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reviewText">Your Review *</Label>
              <Textarea
                id="reviewText"
                placeholder="Tell us about your consultation, ambulance, or blood request experience..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                rows={4}
                required
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="rounded-full"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-[#243B42] hover:bg-[#1B2D33] text-white"
              >
                {submitting ? "Submitting..." : "Submit Review"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ReviewAndRating;
