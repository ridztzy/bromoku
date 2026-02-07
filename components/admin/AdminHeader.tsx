"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";

export function AdminHeader() {
  const pathname = usePathname();
  const paths = pathname.split("/").filter(Boolean);
  // Remove locale if present (e.g. 'en' or 'id')
  const cleanPaths = paths.filter(
    (p) => p !== "en" && p !== "id" && p !== "admin",
  );

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4 sticky top-0 z-10 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className="hidden md:block">
            <BreadcrumbLink href="/admin">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          {cleanPaths.length > 0 && (
            <BreadcrumbSeparator className="hidden md:block" />
          )}
          {cleanPaths.map((path, index) => {
            const isLast = index === cleanPaths.length - 1;
            return (
              <div key={path} className="flex items-center">
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage className="capitalize">
                      {path}
                    </BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink
                      href={`/admin/${path}`}
                      className="capitalize"
                    >
                      {path}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && (
                  <BreadcrumbSeparator className="hidden md:block ml-2" />
                )}
              </div>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </header>
  );
}
