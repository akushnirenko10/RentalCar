import Hero from "@/components/Hero/Hero";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "RentalCar | Find your perfect rental car",
  description: "Reliable and budget-friendly car rentals for any journey.",
  openGraph: {
    title: "RentalCar | Find your perfect rental car",
    description: "Reliable and budget-friendly car rentals for any journey.",
    images: ["/images/hero.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RentalCar | Find your perfect rental car",
    description: "Reliable and budget-friendly car rentals for any journey.",
    images: ["/images/hero.jpg"],
  },
};

export default function Home() {
  return <Hero />;
}
