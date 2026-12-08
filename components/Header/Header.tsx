"use client";

import logo from "@/public/images/logo.png";
import Image from "next/image";
import Link from "next/link";
import Container from "../Container/Container";
import css from "./Header.module.css";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={css.header}>
      <Container>
        <nav className={css.nav}>
          <Link href="/">
            <Image src={logo} alt="Logo" className={css.logo} />
          </Link>
          <ul className={css.list}>
            <li>
              <Link
                href="/"
                className={`${css.link} ${pathname === "/" ? css.active : ""}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/catalog"
                className={`${css.link} ${pathname === "/catalog" ? css.active : ""}`}
              >
                Catalog
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}
