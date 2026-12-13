import CarList from "@/components/CarList/CarList";
import Filters from "@/components/Filters/Filters";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catalog | RentalCar",
  description: "Browse available rental cars.",
  openGraph: {
    title: "Catalog | RentalCar",
    description: "Browse available rental cars.",
    images: ["/images/hero.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Catalog | RentalCar",
    description: "Browse available rental cars.",
    images: ["/images/hero.jpg"],
  },
};

export default function CatalogPage() {
  return (
    <>
      <Filters />
      <CarList />
    </>
  );
}
