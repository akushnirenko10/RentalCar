import hero from "@/public/images/hero.jpg";
import Image from "next/image";
import Link from "next/link";
import css from "./Hero.module.css";
import Button from "../Button/Button";

export default function Hero() {
  return (
    <section className={css.hero}>
      <Image
        src={hero}
        alt="hero"
        fill
        preload
        sizes="100vw"
        className={css.img}
      />
      <div className={css.content}>
        <h1 className={css.title}>Find your perfect rental car</h1>
        <p className={css.subtitle}>
          Reliable and budget-friendly rentals for any journey
        </p>
        <Button href="/catalog">View Catalog</Button>
      </div>
    </section>
  );
}
