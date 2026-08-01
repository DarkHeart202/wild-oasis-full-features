"use server";
import { auth, signIn, signOut } from "@/app/_lib/auth.js";
import { supabase } from "./supabase";
import { revalidatePath } from "next/cache";
import { getBooking, getBookings } from "./data-service";
import { redirect } from "next/navigation";
import { areIntervalsOverlapping } from "date-fns";

export async function signInAction(formData) {
  const provider = formData.get("provider");
  await signIn(provider, { redirectTo: "/account" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

export async function getGuestInfo(formData) {
  const session = await auth();

  if (!session) throw new Error("You Must be Logged in");

  const nationalID = formData.get("nationalID");
  const [nationality, countryFlag] = formData.get("nationality").split("%");
  if (!/^[a-zA-Z0-9]+$/.test(nationalID))
    throw new Error("Please Provide a valid national Id");

  const updateDate = { nationalID, nationality, countryFlag };

  const { error } = await supabase
    .from("guests")
    .update(updateDate)
    .eq("id", session.user.guestId);

  if (error) throw new Error("Guest could not be updated");
  revalidatePath("/account/profile");
}

export async function createReservation(bookingData, formData) {
  const session = await auth();
  if (!session) throw new Error("You Must be Logged in");
  const { startDate, endDate, cabinId } = bookingData;

  if (!startDate || !endDate) {
    throw new Error("Select Date Properly");
  }

  const { data: existingBookings, error: fetchError } = await supabase
    .from("bookings")
    .select("startDate, endDate")
    .eq("cabinId", cabinId);

  if (fetchError) throw new Error("No cabin found.");

  const isOverlapping = existingBookings.some((booking) => {
    return areIntervalsOverlapping(
      { start: new Date(startDate), end: new Date(endDate) },
      { start: new Date(booking.startDate), end: new Date(booking.endDate) },
      { inclusive: true },
    );
  });

  if (isOverlapping) {
    throw new Error("These days already reserved try another days");
  }

  const newBooking = {
    ...bookingData,
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations").slice(0, 1000),
    extraPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: false,
    hasBreakfast: false,
    status: "unconfirmed",
  };

  const { error } = await supabase.from("bookings").insert([newBooking]);

  if (error) throw new Error("Booking could not be created");

  revalidatePath(`/cabins/${bookingData.cabinId}`);
  redirect("/cabins/thankyou");
}

export async function deleteReservation(bookingId) {
  const session = await auth();
  if (!session) throw new Error("You Must be Logged in");

  const guestBooking = await getBookings(session.user.guestId);
  const guestBookingIds = guestBooking.map((booking) => booking.id);

  if (!guestBookingIds.includes(bookingId))
    throw new Error("You are not allowed to delete this cabin");

  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId);

  if (error) {
    console.error(error);
    throw new Error("Booking could not be deleted");
  }
  revalidatePath("/account/reservations");
}

export async function updateReservation(formData) {
  const session = await auth();
  if (!session) throw new Error("You Must be Logged in");

  const numGuests = Number(formData.get("numGuests"));
  const reservationId = Number(formData.get("id"));
  const observations = formData.get("observations").slice(0, 1000);

  const updatedFields = { numGuests, observations };

  const guestReservations = await getBookings(session.user.guestId);
  const guestReservationIds = guestReservations.map((res) => res.id);

  if (!guestReservationIds.includes(reservationId))
    throw new Error("You are not allowed to edit this reservation");

  const { error } = await supabase
    .from("bookings")
    .update(updatedFields)
    .eq("id", reservationId)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Guest could not be updated");
  }
  revalidatePath("/account/reservations");
  revalidatePath(`/account/reservations/edit/${reservationId}`);
}
