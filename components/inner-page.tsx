import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function InnerPage({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#F7F4ED] text-[#171A1D]">
      <SiteHeader />
      {children}
      <SiteFooter />
    </main>
  );
}
