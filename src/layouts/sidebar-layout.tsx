import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DbSidebar } from "@/components/db-sidebar";

function SidebarLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <DbSidebar />
      <main>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  );
}

export default SidebarLayout;
