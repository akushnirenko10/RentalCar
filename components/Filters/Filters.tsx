import Button from "../Button/Button";
import Container from "../Container/Container";
import css from "./Filters.module.css";

export default function Filters() {
  return (
    <Container>
      <form>
        <label>
          Car brand
          <select name="brand">
            <option value="">Choose a brand</option>
          </select>
        </label>
        <label>
          Price/ 1 hour
          <select name="price">
            <option value="">Choose a price</option>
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
