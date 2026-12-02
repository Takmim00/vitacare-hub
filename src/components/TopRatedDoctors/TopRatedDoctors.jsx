"use client";

import axios from "axios";
import { ArrowLeft, ArrowRight, ArrowUpRight, Stethoscope } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import TopRatedDoctorsCard from "../TopRatedDoctorsCard/TopRatedDoctorsCard";

const TopRatedDoctors = () => {
  const [topDoctors, setTopDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const swiperRef = useRef(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await axios.get("/api/getAllDoctors");
        const mapped = (Array.isArray(data) ? data : []).slice(0, 8).map((doc) => ({
          id: doc._id,
          image: doc.imageLink,
          name: doc.name,
          designation: doc.degree,
          location: doc.location,
          hospital: doc.hospital,
          specialists: doc.category,
        }));
        setTopDoctors(mapped);
      } catch (err) {
        console.error("Failed to load top doctors:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-[#243B42] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column (4 cols): Title, Arrows, CTA */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-6">
            <div className="space-y-3">
              <span className="inline-block text-xs font-medium text-[#C5DEE6]">
                (Our Specialist)
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] text-white leading-[1.1]">
                Meet our
                <br />
                <span className="font-editorial text-[#C5DEE6] text-[1.14em]">
                  expert doctors
                </span>
              </h2>
              <p className="text-sm text-white/70 leading-relaxed max-w-xs">
                Highly experienced doctors and specialists committed to your
                unique health journey.
              </p>
            </div>

            <div className="space-y-5 pt-2">
              {topDoctors.length > 0 && (
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => swiperRef.current?.slidePrev()}
                    aria-label="Previous doctors"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#243B42] hover:bg-[#C5DEE6] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => swiperRef.current?.slideNext()}
                    aria-label="Next doctors"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3E859B] text-white hover:bg-[#4c98b0] transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div>
                <Link
                  href="/alldoctor"
                  className="group inline-flex items-center gap-2.5 pl-1.5 pr-5 py-1.5 rounded-full bg-white/12 hover:bg-white text-white hover:text-[#243B42] border border-white/20 text-sm font-medium transition-all"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#243B42] transition-transform duration-200 group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <span>See All Specialists</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column (8 cols): 3-Card Specialist Carousel */}
          <div className="lg:col-span-8 min-w-0">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[...Array(3)].map((_, idx) => (
                  <div
                    key={idx}
                    className="rounded-[24px] bg-white/10 border border-white/10 p-4 animate-pulse space-y-4"
                  >
                    <div className="aspect-[4/3.6] rounded-[18px] bg-white/15" />
                    <div className="h-4 w-3/4 rounded bg-white/15" />
                    <div className="h-3 w-1/2 rounded bg-white/10" />
                  </div>
                ))}
              </div>
            ) : error || topDoctors.length === 0 ? (
              <div className="rounded-[24px] border border-white/15 bg-white/5 p-10 text-center space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#C5DEE6]">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <p className="text-base font-medium text-white">
                  {error
                    ? "Unable to load specialists right now."
                    : "Our specialist directory is being updated."}
                </p>
              </div>
            ) : (
              <Swiper
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                spaceBetween={16}
                slidesPerView={1.15}
                breakpoints={{
                  640: { slidesPerView: 2, spaceBetween: 16 },
                  1024: { slidesPerView: 3, spaceBetween: 18 },
                }}
              >
                {topDoctors.map((doctor) => (
                  <SwiperSlide key={doctor.id} className="h-auto">
                    <TopRatedDoctorsCard doctor={doctor} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopRatedDoctors;
