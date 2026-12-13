"use client";

import { getFilters } from "@/lib/api/clientsApi";
import { useFiltersStore } from "@/lib/store/filtersStore";
import getPrices from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import Select from "react-select";
import Container from "../Container/Container";
import css from "./Filters.module.css";
import { Option, selectStyles } from "./selectStyles";
import { useSyncExternalStore } from "react";

export default function Filters() {
  const { draft, setDraft, setFilters, resetFilters } = useFiltersStore();
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const { data } = useQuery({
    queryKey: ["filters"],
    queryFn: getFilters,
  });

  const prices = data ? getPrices(data.price.min, data.price.max) : [];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setFilters({
      brand: draft.brand?.value || undefined,
      price: draft.price?.value || undefined,
      minMileage: draft.minMileage || undefined,
      maxMileage: draft.maxMileage || undefined,
    });
  };

  return (
    <Container>
      <form className={css.form} onSubmit={handleSubmit}>
        <div className={css.label}>
          Car brand
          {isClient && (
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
              onChange={(option) => setDraft({ brand: option })}
              value={draft.brand}
            />
          )}
        </div>

        <div className={css.label}>
          Price/ 1 hour
          {isClient && (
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
              onChange={(option) => setDraft({ price: option })}
              value={draft.price}
            />
          )}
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
              value={draft.minMileage}
              onChange={(e) => setDraft({ minMileage: e.target.value })}
            />
            <input
              name="maxMileage"
              type="number"
              min="0"
              placeholder="To"
              className={css.field}
              value={draft.maxMileage}
              onChange={(e) => setDraft({ maxMileage: e.target.value })}
            />
          </div>
        </fieldset>

        <div className={css.actions}>
          <button type="submit" className={css.search}>
            Search
          </button>
          <button type="reset" className={css.clear} onClick={resetFilters}>
            Clear filters
          </button>
        </div>
      </form>
    </Container>
  );
}
