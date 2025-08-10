import { SidebarInset, SidebarProvider } from "@/components/shadcn/ui/sidebar";
import { AppSidebar } from "@/components/Sidebar";
import { Outlet } from "react-router";

export const Layout = () => {
  return (
    <SidebarProvider>
      <AppSidebar collapsible="icon" />
      <SidebarInset>
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
};
