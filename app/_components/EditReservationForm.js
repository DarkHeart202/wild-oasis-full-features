"use client";
import { useTransition } from "react";
import { updateReservation } from "../_lib/actions";
import { SubmitButton } from "./SubmitButton";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

function EditReservationForm({
  numGuests,
  maxCapacity,
  observations,
  reservationId,
}) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  function handleSubmit(formData) {
    startTransition(async () => {
      try {
        await updateReservation(formData);
        toast.success("Reservation updated successfully!");
        router.push("/account/reservations");
        router.refresh();
      } catch (err) {
        toast.error(err.message || "Failed to update reservation");
      }
    });
  }
  return (
    <div>
      <form
        action={handleSubmit}
        className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col"
      >
        <input type="hidden" name="id" value={reservationId} />
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
            defaultValue={numGuests}
          >
            <option value="" key="">
              Select number of guests...
            </option>
            {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="observations">
            Anything we should know about your stay?
          </label>
          <textarea
            defaultValue={observations}
            name="observations"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
          />
        </div>

        <div className="flex justify-end items-center gap-6">
          <SubmitButton>Update Reservation</SubmitButton>
        </div>
      </form>
    </div>
  );
}

export default EditReservationForm;
