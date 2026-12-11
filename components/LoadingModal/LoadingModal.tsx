import css from "./LoadingModal.module.css";

export default function LoadingModal() {
  return (
    <div className={css.backdrop}>
      <div className={css.modal}>
        <div className={css.loader}></div>
        <p className={css.title}>Loading cars...</p>
        <p className={css.subtitle}>
          Please wait while we fetch the best cars for you
        </p>
      </div>
    </div>
  );
}
