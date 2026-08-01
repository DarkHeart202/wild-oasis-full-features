import { getCountries } from "@/app/_lib/data-service";
import SelectCountryClient from "./SelectCountryClient"; // استورد الكومبوننت الجديد

async function SelectCountry({ defaultCountry, name, id }) {
  // 👈 بنجيب الداتا هنا عادي جداً على السيرفر
  const countries = await getCountries();

  // 👈 وبنمرر الداتا للـ Client Component
  return (
    <SelectCountryClient
      countries={countries}
      defaultCountry={defaultCountry}
      name={name}
      id={id}
    />
  );
}

export default SelectCountry;
