"use client";

import Select from "react-select";

export default function SelectCountryClient({
  countries,
  defaultCountry,
  name,
  id,
}) {
  const flag = countries.find((c) => c.name === defaultCountry)?.flag ?? "";

  const options = countries.map((c) => ({
    value: `${c.name}%${c.flag}`,
    label: c.name,
  }));

  const defaultValue = defaultCountry
    ? { value: `${defaultCountry}%${flag}`, label: defaultCountry }
    : null;

  return (
    <Select
      name={name}
      id={id}
      options={options}
      defaultValue={defaultValue}
      menuPlacement="bottom"
      maxMenuHeight={200}
      isSearchable={true}
      classNames={{
        control: (state) =>
          `!bg-primary-200 !rounded-sm !p-1 !text-primary-100 flex justify-between items-center cursor-pointer transition-all ${
            state.isFocused
              ? "!border-accent-500 !ring-1 !ring-accent-400 !outline-none" // 👈 البوردر والـ Ring للـ Focus
              : "!border-primary-700" // 👈 البوردر في الحالة العادية
          }`,
        singleValue: () => "!text-primary-800",
        input: () => "!text-primary-800",
        menu: () =>
          "!bg-primary-900 !border !border-primary-800 !rounded-sm !mt-1 !z-50 overflow-hidden",
        option: (state) =>
          `!px-3 !py-2 !cursor-pointer ${
            state.isFocused
              ? "!bg-primary-800 !text-primary-100"
              : "!bg-primary-900 !text-primary-200"
          }`,
      }}
    />
  );
}
