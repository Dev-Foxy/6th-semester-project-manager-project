"use client";

import {
  LayoutDashboard,
  ListTodo,
  Folder,
  Users,
  Archive,
  FolderOpenDot,
  ChevronRight,
  Settings,
  User,
  PlusCircle,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import Link from "next/link";

// --- General Pages ---
const GeneralItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Tasks",
    url: "/tasks",
    icon: ListTodo,
  },
  {
    title: "Profile",
    url: "/profile",
    icon: User,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

// --- Projects (Dynamic Example List) ---
const ProjectItems = [
  {
    title: "Library Management",
    url: "/projects/1",
    icon: FolderOpenDot,
  },
  {
    title: "E-Commerce Platform",
    url: "/projects/2",
    icon: FolderOpenDot,
  },
  {
    title: "Hospital Management",
    url: "/projects/3",
    icon: FolderOpenDot,
  },
];

// --- Team & Archive ---
const StudioItems = [
  {
    title: "Teams",
    url: "/teams",
    icon: Users,
  },
  {
    title: "Archives",
    url: "/archives",
    icon: Archive,
  },
];

const SideBar = () => {
  return (
    <Sidebar>
      <SidebarContent>
        {/* Header */}
        <SidebarHeader className="text-lg font-bold tracking-tight">
          Project Manager
        </SidebarHeader>

        {/* General Section */}
        <SidebarGroup>
          <SidebarGroupLabel>General</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {GeneralItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url} className="flex items-center">
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Project Section */}
        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {/* Collapsible Projects */}
              <Collapsible>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton className="group">
                      <Folder className="mr-2 h-4 w-4" />
                      <span>My Projects</span>
                      <ChevronRight className="ml-auto h-4 w-4 transition-transform group-data-[state=open]:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                </SidebarMenuItem>

                <CollapsibleContent className="ml-4">
                  <SidebarMenu>
                    {ProjectItems.map((project) => (
                      <SidebarMenuItem key={project.title}>
                        <SidebarMenuButton asChild>
                          <a href={project.url} className="flex items-center">
                            <project.icon className="mr-2 h-4 w-4 text-primary" />
                            <span>{project.title}</span>
                          </a>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}

                    {/* Add new project link */}
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <Link href="/projects/new" className="flex items-center text-sm text-muted-foreground hover:text-primary">
                          <PlusCircle className="mr-2 h-4 w-4" />
                          <span>New Project</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </CollapsibleContent>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Teams & Archives */}
        <SidebarGroup>
          <SidebarGroupLabel>Organization</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {StudioItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url} className="flex items-center">
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Footer */}
        <SidebarFooter className="text-xs text-center text-muted-foreground py-4 border-t">
          © {new Date().getFullYear()} Faisal Mahmud  
          <br />
          University Lab Project
        </SidebarFooter>
      </SidebarContent>
    </Sidebar>
  );
};

export default SideBar;
