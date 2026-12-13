import Link from "next/link";
import css from "./Button.module.css";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: React.HTMLAttributeAnchorTarget;
}

export default function Button({
  children,
  href,
  target,
  onClick,
  className,
}: ButtonProps) {
  const classes = `${css.button} ${className}`;

  if (href) {
    return (
      <Link
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        href={href}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
