import EditReservationForm from "@/app/_components/EditReservationForm";
import { getBooking, getCabin } from "@/app/_lib/data-service";

export default async function Page({ params }) {
  const { numGuests, cabinId, observations } = await getBooking(
    params.reservationId,
  );
  console.log(params);
  const { reservationId } = params;
  console.log(reservationId);
  const { maxCapacity } = await getCabin(cabinId);

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Edit Reservation #{reservationId}
      </h2>

      <EditReservationForm
        numGuests={numGuests}
        maxCapacity={maxCapacity}
        observations={observations}
        reservationId={reservationId}
      />
    </div>
  );
}
