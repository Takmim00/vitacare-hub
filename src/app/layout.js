import { TanstackProvider } from "@/components/providers/tanstack-provider";
import NextAuthProvider from "@/provider/NextAuthProvider";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans-main",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif-editorial",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "VitaCare Hub — Smart Healthcare & Doctor Appointment Platform",
  description:
    "Connect with verified specialists, book appointments effortlessly, access 24/7 ambulance dispatch, blood donors, and AI-guided care on VitaCare Hub.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakartaSans.variable} ${instrumentSerif.variable}`}>
      <body className="font-sans antialiased bg-white text-[#0D0D0D] selection:bg-[#C5DEE6] selection:text-[#243B42]">
        <NextAuthProvider>
          <TanstackProvider>
            {children}
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  borderRadius: "9999px",
                  background: "#243B42",
                  color: "#FFFFFF",
                  fontSize: "14px",
                  padding: "10px 18px",
                },
              }}
            />
            <ReactQueryDevtools initialIsOpen={false} />
          </TanstackProvider>
        </NextAuthProvider>
      </body>
    </html>
  );
}
