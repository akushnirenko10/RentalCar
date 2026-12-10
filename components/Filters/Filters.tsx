"use client";

import { getFilters } from "@/lib/api/clientsApi";
import { useFiltersStore } from "@/lib/store/filtersStore";
import getPrices from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import Button from "../Button/Button";
import Container from "../Container/Container";
import css from "./Filters.module.css";

export default function Filters() {
  const setFilters = useFiltersStore((s) => s.setFilters);

  const { data } = useQuery({
    queryKey: ["filters"],
    queryFn: getFilters,
  });
  console.log(data);

  const prices = data ? getPrices(data.price.min, data.price.max) : [];

  return (
    <Container>
      <form>
        <label>
          Car brand
          <select name="brand">
            <option value="">Choose a brand</option>
            {data?.brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </label>
        <label>
          Price/ 1 hour
          <select name="price">
            <option value="">Choose a price</option>
            {prices.map((price) => (
              <option key={price} value={price}>
                {price}
              </option>
            ))}
          </select>
        </label>

        <fieldset className={css.mileage}>
          <legend className={css.legend}>Car mileage / km</legend>
          <input
            name="minMileage"
            type="number"
            min="0"
            placeholder="From"
            className={css.field}
          />
          <input
            name="maxMileage"
            type="number"
            min="0"
            placeholder="To"
            className={css.field}
          />
        </fieldset>

        <div className={css.actions}>
          <Button className={css.search}>Search</Button>
          <button type="reset" className={css.clear}>
            Clear filters
          </button>
        </div>
      </form>
    </Container>
  );
}
