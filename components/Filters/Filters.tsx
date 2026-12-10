"use client";

import Select from "react-select";
import { getFilters } from "@/lib/api/clientsApi";
import { useFiltersStore } from "@/lib/store/filtersStore";
import getPrices from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import Container from "../Container/Container";
import css from "./Filters.module.css";
import { Option, selectStyles } from "./selectStyles";
import { useState } from "react";

export default function Filters() {
  const setFilters = useFiltersStore((s) => s.setFilters);
  const [brand, setBrand] = useState<Option | null>(null);
  const [price, setPrice] = useState<Option | null>(null);

  const handleClear = () => {
    setBrand(null);
    setPrice(null);
    setFilters({});
  };

  const { data } = useQuery({
    queryKey: ["filters"],
    queryFn: getFilters,
  });

  const prices = data ? getPrices(data.price.min, data.price.max) : [];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const brand = formData.get("brand") as string;
    const price = formData.get("price") as string;
    const minMileage = formData.get("minMileage") as string;
    const maxMileage = formData.get("maxMileage") as string;

    setFilters({
      brand: brand || undefined,
      price: price || undefined,
      minMileage: minMileage || undefined,
      maxMileage: maxMileage || undefined,
    });
    console.log({ brand, price, minMileage, maxMileage });
  };

  return (
    <Container>
      <form className={css.form} onSubmit={handleSubmit}>
        <div className={css.label}>
          Car brand
          <Select<Option, false>
            instanceId="brand"
            name="brand"
            placeholder="Choose a brand"
            options={data?.brands.map((brand) => ({
              value: brand,
              label: brand,
            }))}
            styles={selectStyles}
            isSearchable={false}
            className={css.select}
            onChange={setBrand}
            value={brand}
          />
        </div>

        <div className={css.label}>
          Price/ 1 hour
          <Select<Option, false>
            instanceId="price"
            name="price"
            placeholder="Choose a price"
            options={prices.map((price) => ({
              value: String(price),
              label: String(price),
            }))}
            styles={selectStyles}
            isSearchable={false}
            className={css.select}
            formatOptionLabel={(option, { context }) =>
              context === "value" ? `To $${option.label}` : option.label
            }
            onChange={setPrice}
            value={price}
          />
        </div>

        <fieldset className={css.mileage}>
          <legend className={css.legend}>Car mileage / km</legend>
          <div className={css.wrapper}>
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
          </div>
        </fieldset>

        <div className={css.actions}>
          <button type="submit" className={css.search}>
            Search
          </button>
          <button type="reset" className={css.clear} onClick={handleClear}>
            Clear filters
          </button>
        </div>
      </form>
    </Container>
  );
}
