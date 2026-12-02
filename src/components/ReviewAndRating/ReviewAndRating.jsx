"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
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
import { MessageSquarePlus, ShieldCheck, Star } from "lucide-react";
import ReviewCard from "./ReviewCard";

const ReviewAndRating = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ displayName: "", description: "", rating: 5 });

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
    } catch (err) {
      toast.error("Failed to submit review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section className="bg-slate-50 py-16 border-t border-slate-200/70">
        <LoadingSpinner label="Loading patient reviews..." />
      </section>
    );
  }

  if (reviews.length === 0) return null;

  const avgRating = (
    reviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) / reviews.length
  ).toFixed(1);

  return (
    <section className="bg-slate-50 py-16 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
            Patient Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            What Our Healthcare Community Says
          </h2>
          <p className="text-base text-slate-600">
            Real feedback from patients and families who trust VitaCare Hub for everyday and emergency care.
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
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
          className="pb-4"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id} className="h-auto">
              <ReviewCard {...review} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Bottom Trust Summary & Write Review Bar */}
        <div className="mt-10 bg-white border border-slate-200 rounded-xl p-5 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="h-11 w-11 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="text-lg font-bold text-slate-900">{avgRating} / 5.0</span>
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-500">
                Based on {reviews.length} verified patient reviews on VitaCare Hub
              </p>
            </div>
          </div>

          <Button
            onClick={() => setOpen(true)}
            className="bg-teal-700 hover:bg-teal-800 text-white rounded-lg px-5 h-10 font-medium cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4 mr-2" />
            Write a Review
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md rounded-xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-900">
              Share Your Experience
            </DialogTitle>
            <DialogDescription className="text-slate-600">
              Your feedback helps other patients find trusted care on VitaCare Hub.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitReview} className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label htmlFor="reviewName">Your Name *</Label>
              <Input
                id="reviewName"
                placeholder="Enter your name"
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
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
                    className="p-1 cursor-pointer"
                    aria-label={`Rate ${star} stars`}
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= form.rating
                          ? "fill-amber-400 text-amber-400"
                          : "fill-slate-200 text-slate-300"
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
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={4}
                required
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="bg-teal-700 hover:bg-teal-800 text-white"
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
