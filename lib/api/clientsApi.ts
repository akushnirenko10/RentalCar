import { CarResponse } from "@/types/car";
import { CarFilters, Filters } from "@/types/filters";
import axios from "axios";
import { CARS_PER_PAGE } from "../constants";

const carsApi = axios.create({
  baseURL: "http://localhost:3000/api",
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
