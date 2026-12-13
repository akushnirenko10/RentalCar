import BookingForm from "@/components/BookingForm/BookingForm";
import Container from "@/components/Container/Container";
import { getSingleCar } from "@/lib/api/clientsApi";
import { Metadata } from "next";
import Image from "next/image";
import { BsCalendar4Week, BsFuelPump } from "react-icons/bs";
import { FaCar } from "react-icons/fa";
import { FaRegCircleCheck } from "react-icons/fa6";
import { FiSettings } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import { PiRoadHorizon } from "react-icons/pi";
import css from "./CarDetails.module.css";
import NotFound from "@/app/not-found";

interface CarDetailsProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: CarDetailsProps): Promise<Metadata> {
  const { id } = await params;
  const car = await getSingleCar(id).catch(() => null);
  if (!car) return { title: "Page not found | RentalCar" };

  return {
    title: `${car.brand} ${car.model} | RentalCar`,
    description: car.description,
    openGraph: {
      title: `${car.brand} ${car.model} | RentalCar`,
      description: car.description,
      images: [car.img],
    },
    twitter: {
      card: "summary_large_image",
      title: `${car.brand} ${car.model} | RentalCar`,
      description: car.description,
      images: [car.img],
    },
  };
}

export default async function CarDetails({ params }: CarDetailsProps) {
  const { id } = await params;

  const car = await getSingleCar(id).catch(() => null);

  if (!car) return <NotFound />;
  const getArticle = (img: string): string => img.match(/\/(\d+)-/)?.[1] ?? "";

  return (
    <Container>
      <div className={css.wrapper}>
        <div className={css.detailsWrapper}>
          <h1 className={css.title}>
            {car.brand} {car.model}, {car.year}
            <span className={css.article}>Article: {getArticle(car.img)}</span>
          </h1>
          <p className={css.location}>
            <IoLocationOutline />
            {car.location.city}, {car.location.country}
          </p>
          <p className={css.price}>${car.rentalPrice}</p>
          <p className={css.description}>{car.description}</p>
          <h3 className={css.subtitle}>Rental items: </h3>
          <ul className={css.list}>
            {car.rentalConditions.map((condition) => (
              <li key={condition} className={css.item}>
                <FaRegCircleCheck /> {condition}
              </li>
            ))}
          </ul>

          <h3 className={css.subtitle}>Car items:</h3>
          <ul className={css.list}>
            <li className={css.item}>
              <BsCalendar4Week />
              Year: {car.year}
            </li>
            <li className={css.item}>
              <FaCar />
              Type: {car.type}
            </li>
            <li className={css.item}>
              <BsFuelPump />
              Fuel Consumption: {car.fuelConsumption}
            </li>
            <li className={css.item}>
              <FiSettings /> Engine: {car.engine}
            </li>
            <li className={css.item}>
              <PiRoadHorizon /> Mileage: {car.mileage} km
            </li>
          </ul>
          <h3 className={css.subtitle}>Features</h3>
          <ul className={css.list}>
            {car.features.map((feature) => (
              <li key={feature} className={css.item}>
                <FaRegCircleCheck />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className={css.inner}>
          <Image
            src={car.img}
            alt={`${car.brand} ${car.model}`}
            width={640}
            height={512}
            className={css.img}
          />
          <BookingForm carId={id} />
        </div>
      </div>
    </Container>
  );
}
