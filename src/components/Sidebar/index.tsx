import * as React from "react";
import {
  AudioWaveform,
  Command,
  GalleryVerticalEnd,
  SquareTerminal,
} from "lucide-react";

import { NavSection } from "@/components/Sidebar/NavSection";
import { User } from "@/components/Sidebar/User";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/shadcn/ui/sidebar";
import { ServiceSwitcher } from "./ServiceSwitcher";

// This is sample data.
const data = {
  user: {
    name: "Core Admin",
    email: "m@example.com",
  },
  services: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Entities",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Replace Me",
          url: "#",
        },
        {
          title: "Replace Me also",
          url: "#",
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <ServiceSwitcher services={data.services} />
      </SidebarHeader>
      <SidebarContent>
        <NavSection items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <User user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
