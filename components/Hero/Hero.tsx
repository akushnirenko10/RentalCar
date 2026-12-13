import hero from "@/public/images/hero.jpg";
import Image from "next/image";
import Button from "../Button/Button";
import css from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={css.hero}>
      <div className={css.inner}>
        <Image
          src={hero}
          alt="hero"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1440px) 1440px, 100vw"
          className={css.img}
        />
        <div className={css.content}>
          <h1 className={css.title}>Find your perfect rental car</h1>
          <p className={css.subtitle}>
            Reliable and budget-friendly rentals for any journey
          </p>
          <Button href="/catalog">View Catalog</Button>
        </div>
      </div>
    </section>
  );
}
