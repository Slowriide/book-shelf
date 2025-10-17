import { BookOpenTextIcon, LucideBookmarkPlus, Settings } from "lucide-react";
import { Link, useLocation } from "react-router";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";

const items = [
  {
    title: "Home",
    url: "/",
    icon: BookOpenTextIcon,
  },
  {
    title: "Discover",
    url: "/discover",
    icon: LucideBookmarkPlus,
  },
  {
    title: "Settings",
    url: "/",
    icon: Settings,
  },
];

export const AppSidebar = () => {
  const location = useLocation();
  return (
    <Sidebar className="w-80">
      <SidebarContent>
        <SidebarGroup className="px-0">
          <SidebarGroupLabel className="text-lg border-b pb-2 my-2 rounded-none">
            <span className="px-2">BookShelf</span>
          </SidebarGroupLabel>

          <SidebarGroupContent className="px-4">
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    size={"lg"}
                    asChild
                    isActive={location.pathname === item.url}
                  >
                    <Link to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};
