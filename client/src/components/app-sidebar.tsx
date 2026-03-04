import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  Home,
  BookOpen,
  Cpu,
  Webhook,
  Code2,
  Github,
  Package,
  Map,
  Users,
} from "lucide-react";
import logoPath from "@assets/IMG_0673_1772581369830.png";

const navItems = [
  { title: "Overview", url: "/", icon: Home },
  { title: "Documentation", url: "/docs", icon: BookOpen },
  { title: "Providers", url: "/providers", icon: Cpu },
  { title: "Webhooks", url: "/webhooks", icon: Webhook },
  { title: "Examples", url: "/examples", icon: Code2 },
  { title: "Roadmap", url: "/roadmap", icon: Map },
  { title: "Contributing", url: "/contributing", icon: Users },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <img src={logoPath} alt="AfriLink OSS" className="h-10 w-auto" />
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          <span className="text-xs px-2 py-0.5 rounded-full bg-sidebar-accent text-sidebar-accent-foreground font-mono">
            v0.1.0
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-sidebar-accent text-sidebar-accent-foreground">
            MIT
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50 uppercase tracking-widest text-[10px]">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = item.url === "/"
                  ? location === "/"
                  : location.startsWith(item.url);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      data-testid={`nav-${item.title.toLowerCase()}`}
                      className={isActive ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" : ""}
                    >
                      <Link href={item.url}>
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50 uppercase tracking-widest text-[10px]">
            Resources
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild data-testid="nav-npm">
                  <a href="https://www.npmjs.com/package/afrilink-oss" target="_blank" rel="noreferrer">
                    <Package className="w-4 h-4" />
                    <span>npm package</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild data-testid="nav-github">
                  <a href="https://github.com/SyncSphere7/Afrilink-oss" target="_blank" rel="noreferrer">
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/40 leading-relaxed">
          Built with love for Africa's developer community.
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
