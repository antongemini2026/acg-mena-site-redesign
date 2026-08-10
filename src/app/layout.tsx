import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ACG MENA — We Manifest Culture",
  description:
    "A cultural experience agency — designing, building and delivering experiences, campaigns and brand moments that move people, shape behaviour, and leave an imprint that outlasts the moment.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <Preloader />
        <CustomCursor />
        <div className="grain" />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
