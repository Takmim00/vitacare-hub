import Banner from "@/components/Banner/Banner";
import FaqSection from "@/components/FaqSection/FaqSection";
import OurService from "@/components/OurServices/OurService";
import ReviewAndRating from "@/components/ReviewAndRating/ReviewAndRating";
import Stat from "@/components/Statsection/Stat";
import TopRatedDoctors from "@/components/TopRatedDoctors/TopRatedDoctors";
import WhyChooseUs from "@/components/WhyChooseUs/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Banner />
      <Stat />
      <OurService />
      <WhyChooseUs />
      <TopRatedDoctors />
      <FaqSection />
      <ReviewAndRating />
    </>
  );
}
