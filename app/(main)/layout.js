import Header from "@/app/_components/Header";
import { ReservationProvider } from "@/app/_components/ReservationContext";

export default function MainLayout({ children }) {
  return (
    <>
      <Header />
      <div className="flex-1 px-8 py-6 flex flex-col">
        <main className="max-w-7xl mx-auto w-full flex-1 flex flex-col">
          <ReservationProvider>{children}</ReservationProvider>
        </main>
      </div>
    </>
  );
}
