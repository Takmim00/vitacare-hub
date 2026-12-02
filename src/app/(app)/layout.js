import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";

export const metadata = {
  title: "VitaCare Hub — Smart Healthcare & Doctor Appointment Platform",
  description:
    "Your health deserves the right specialist. Book verified doctors, 24/7 ambulance service, blood donations, and AI health assistance.",
};

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0D0D0D] overflow-x-clip">
      <Navbar />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}
