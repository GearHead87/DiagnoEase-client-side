import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../index.css";
import "react-datepicker/dist/react-datepicker.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../components/Form/CheckoutForm.css";
import "../components/Home/Recommedation.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: {
    default: "DiagnoEase",
    template: "%s | DiagnoEase",
  },
  description:
    "Book diagnostic tests, manage appointments, and access test results with DiagnoEase.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
