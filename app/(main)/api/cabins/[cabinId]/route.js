import { getBookedDatesByCabinId, getCabin } from "@/app/_lib/data-service";

export async function GET(_, { params }) {
  const { cabinId } = await params;
  try {
    const [cabin, bookedDate] = await Promise.all([
      getCabin(cabinId),
      getBookedDatesByCabinId(cabinId),
    ]);
    return Response.json({ cabin, bookedDate });
  } catch {
    return Response.json({ message: "Cabin not found" }, { status: 404 });
  }
}
