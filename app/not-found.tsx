import Button from "@/components/Button/Button";
import Container from "@/components/Container/Container";
import css from "./not-found.module.css";

export default function NotFound() {
  return (
    <Container>
      <section className={css.wrapper}>
        <h1 className={css.title}>404</h1>
        <p>Page not found</p>
        <Button href="/">Back to home</Button>
      </section>
    </Container>
  );
}
