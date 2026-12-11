import Image from "next/image";
import css from "./CarsNotFound.module.css";
import Button from "../Button/Button";
import { useFiltersStore } from "@/lib/store/filtersStore";

export default function CarsNotFound() {
  const resetFilters = useFiltersStore((s) => s.resetFilters);

  return (
    <div className={css.wrapper}>
      <Image
        src="/images/not-found-cars.png"
        height={388}
        width={413}
        alt="asdas"
        className={css.image}
      />
      <p className={css.title}>No cars found</p>
      <p className={css.subtitle}>
        We couldn`t find any cars that match your current filters. Try changing
        your search criteria or reset the filters.
      </p>
      <Button className={css.resetBtn} onClick={resetFilters}>
        Reset filters
      </Button>
    </div>
  );
}
