import type { StylesConfig } from "react-select";

export interface Option {
  value: string;
  label: string;
}

export const selectStyles: StylesConfig<Option> = {
  control: (base) => ({
    ...base,
    width: 204,
    minHeight: 44,
    border: "none",
    borderRadius: 12,
    boxShadow: "none",
    cursor: "pointer",
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "12px 0 12px 16px",
  }),
  dropdownIndicator: (base, state) => ({
    ...base,
    padding: "12px 16px 12px 0",
    color: "var(--main)",
    svg: {
      transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : "none",
      transition: "transform 200ms",
    },
  }),
  placeholder: (base) => ({ ...base, color: "var(--main)" }),
  indicatorSeparator: () => ({ display: "none" }),
  menu: (base) => ({ ...base, borderRadius: 12, zIndex: 10 }),
  menuList: (base) => ({
    ...base,
    maxHeight: 272,

    "::-webkit-scrollbar": {
      width: 24,
    },
    "::-webkit-scrollbar-track": {
      background: "transparent",
      margin: "12px 0",
    },
    "::-webkit-scrollbar-thumb": {
      background: "var(--gray-light)",
      borderRadius: 10,
      border: "solid transparent",
      borderWidth: "0 8px",
      backgroundClip: "padding-box",
      minHeight: 128,
    },
  }),
  option: (base) => ({
    ...base,
    backgroundColor: "transparent",
    color: "var(--gray)",
    cursor: "pointer",
    ":hover": {
      color: "var(--main)",
    },
    ":active": {
      backgroundColor: "transparent",
    },
  }),
};
