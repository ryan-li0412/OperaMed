import { Sidebar } from "@/components/layout/sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-om-cream">
      <Sidebar />
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
