import SideNavigation from "@/app/_components/SideNavigation";

export default function Layout({ children }) {
  return (
    <div className="grid grid-cols-[16rem_1fr] flex-1 gap-12">
      <SideNavigation />
      <div className="py-1">{children}</div>
    </div>
  );
}
