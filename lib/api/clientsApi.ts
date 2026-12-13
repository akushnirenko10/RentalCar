import { Car, CarResponse } from "@/types/car";
import { CarFilters, Filters } from "@/types/filters";
import axios from "axios";
import { CARS_PER_PAGE } from "../constants";
import { BookCarBody } from "@/types/booking";

const carsApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SITE_URL
    ? `${process.env.NEXT_PUBLIC_SITE_URL}/api`
    : "http://localhost:3000/api",
});

interface GetCarsParams {
  perPage?: number;
  page?: number;
}

interface GetCarsParams extends CarFilters {
  perPage?: number;
  page?: number;
}

export async function getCars({
  page = 1,
  perPage = CARS_PER_PAGE,
  ...filters
}: GetCarsParams = {}) {
  const { data } = await carsApi.get<CarResponse>("/cars", {
    params: { page, perPage, ...filters },
  });
  return data;
}

export async function getFilters() {
  const { data } = await carsApi.get<Filters>("/cars/filters");
  return data;
}

export async function getSingleCar(id: string) {
  const { data } = await carsApi.get<Car>(`/cars/${id}`);
  return data;
}

interface BookCarResponse {
  message: string;
}

export async function bookCar(carId: string, body: BookCarBody) {
  const { data } = await carsApi.post<BookCarResponse>(
    `/cars/${carId}/booking-requests`,
    body,
  );
  return data;
}
