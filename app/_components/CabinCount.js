import { unstable_cache } from "next/cache";
import { getCabins } from "../_lib/data-service";
const getCachedCabins = unstable_cache(
  async () => await getCabins(),
  ["cabins"],
  { revalidate: 86400 },
);
async function CabinCount() {
  const cabinCount = await getCachedCabins();

  return (
    <p>
      Our {cabinCount.length} luxury cabins provide a cozy base, but the real
      freedom and peace you&apos;ll find in the surrounding mountains. Wander
      through lush forests, breathe in the fresh air, and watch the stars
      twinkle above from the warmth of a campfire or your hot tub.
    </p>
  );
}

export default CabinCount;
