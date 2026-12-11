"use client";

import { getCars } from "@/lib/api/clientsApi";
import { useFiltersStore } from "@/lib/store/filtersStore";
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import Image from "next/image";
import Button from "../Button/Button";
import CarsNotFound from "../CarsNotFound/CarsNotFound";
import Container from "../Container/Container";
import LoadingModal from "../LoadingModal/LoadingModal";
import css from "./CarList.module.css";

export default function CarList() {
  const filters = useFiltersStore((s) => s.filters);

  const { data, isFetching, fetchNextPage, hasNextPage } = useInfiniteQuery({
    queryKey: ["cars", filters],
    queryFn: ({ pageParam }) => getCars({ ...filters, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      allPages.length < lastPage.totalPages ? allPages.length + 1 : undefined,
    placeholderData: keepPreviousData,
  });

  const cars = data?.pages.flatMap((page) => page.cars) ?? [];

  return (
    <Container>
      {cars.length > 0 ? (
        <>
          <div className={css.wrapper}>
            {isFetching && <LoadingModal />}
            {cars.length > 0 && (
              <ul className={css.list}>
                {cars.map((car) => (
                  <li key={car.id} className={css.item}>
                    <Image
                      src={car.img}
                      alt={`${car.brand} ${car.model}`}
                      width={244}
                      height={268}
                      className={css.image}
                    />
                    <div className={css.header}>
                      <p>
                        {car.brand}{" "}
                        <span className={css.modelAccent}>{car.model}</span>,{" "}
                        {car.year}
                      </p>
                      <p>${car.rentalPrice}</p>
                    </div>
                    <ul className={css.details}>
                      <li className={css.detailsItem}>{car.location.city}</li>
                      <li className={css.detailsItem}>
                        {car.location.country}
                      </li>
                      <li className={css.detailsItem}>{car.rentalCompany}</li>
                      <li className={css.detailsItem}>{car.type}</li>
                      <li className={css.detailsItem}>{car.mileage} km</li>
                    </ul>
                    <Button href={`/catalog/${car.id}`} className={css.button}>
                      Read more
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {hasNextPage && (
            <Button onClick={() => fetchNextPage()} className={css.loadMore}>
              Load more
            </Button>
          )}
        </>
      ) : (
        <CarsNotFound />
      )}
    </Container>
  );
}
