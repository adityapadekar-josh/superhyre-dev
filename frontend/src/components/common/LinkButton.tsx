"use client";

import { Button } from "@/components/ui/button";
import { DEFAULT_REDIRECT } from "@/lib/routes";
import { cn } from "@/utils/tailwind.utils";
import Link from "next/link";

interface LinkButtonProps {
  children?: React.ReactNode;
  className?: string;
  href: string;
  label: string;
  type: "back" | "next" | "link";
}

export const LinkButton = ({
  children,
  className,
  href,
  label,
  type,
}: LinkButtonProps) => {
  return (
    <Button
      variant="link"
      className={cn("text-default p-0 flex gap-2 text-base", className)}
    >
      {type === "back" ? (
        <>
          {children}
          <Link href={href || DEFAULT_REDIRECT}>{label}</Link>
        </>
      ) : type === "next" ? (
        <>
          <Link href={href || DEFAULT_REDIRECT}>{label}</Link>
          {children}
        </>
      ) : (
        <Link href={href || DEFAULT_REDIRECT}>{label}</Link>
      )}
    </Button>
  );
};
