"use client";

import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { usePathname } from "next/navigation";

export const NavbarList = () => {
  const pathname = usePathname();
  const pathSlugsArray = pathname?.split("/").filter(Boolean);

  const isVisible = pathname?.startsWith("/simulation");

  const pathSlugs = pathSlugsArray.map((slug) =>
    slug
      .split("-")
      .map(
        (partialSlug) =>
          partialSlug.charAt(0).toUpperCase() + partialSlug.slice(1),
      )
      .join(" "),
  );

  return (
    <>
      {isVisible && (
        <div className="px-4 py-[7px] lg:px-6  border-b ">
          <Breadcrumb>
            <BreadcrumbList>
              {pathSlugs.map((slug, index) =>
                index === 0 ? (
                  <BreadcrumbItem key={index}>
                    <BreadcrumbLink
                      href=""
                      className="text-[#737A9F] font-medium !text-base"
                    >
                      {slug}
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                ) : (
                  <React.Fragment key={index}>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink
                        href="/simulation/role-based-interview"
                        className="text-[#0A0E24] font-semibold !text-base"
                      >
                        {slug}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                  </React.Fragment>
                ),
              )}
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      )}
    </>
  );
};
