"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/tailwind.utils";
import { Circles } from "react-loader-spinner";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground ",
        destructive:
          "bg-error-foreground text-error-foreground hover:bg-error-foreground/90",
        outline:
          "border border-input bg-background border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground rounded-[10px]",
        outline2:
          "border border-input bg-background border-white rounded-[100px] !f-satoshi ",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "text-text ",
        link: "text-primary underline-offset-4 hover:underline",
        sh: "bg-sh text-[#111] hover:bg-sh/90 rounded-[10px] !f-satoshi text-button",
        white:
          "bg-[#fff] text-[#060B27] hover:bg-[#fff] rounded-[100px] !f-satoshi text-button",
        dark: "text-[20px] leading-[20px] bg-[#0A0E24] !text-[#fff] rounded-[10px] !font-sans font-[400] ",
        sh2: "text-[20px] leading-[20px] bg-gradient-to-l from-[#516DF7] to-[#641EFD] !text-[#fff]  rounded-[10px] !font-inter font-[400]",
        icon: "bg-[#F7F9FB] !text-[#545666] rounded-full border border-black/10",
      },
      size: {
        default: "text-[16px] px-[25px] py-[15px] ",
        mid: "text-[16px] px-[16px] py-[10px] ",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        xl: "h-14 rounded-md px-10",
        icon: "h-[36px] w-[36px]",
        iconSmall: "h-8 w-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      children,
      isLoading = false,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const disabled = isLoading || props.disabled;
    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, className }),
          "flex gap-2"
        )}
        ref={ref}
        disabled={disabled}
        {...props}
      >
        {isLoading && (
          <Circles
            height="20"
            width="20"
            color="#ffffff"
            ariaLabel="circles-loading"
            wrapperStyle={{}}
            wrapperClass=""
            visible={true}
          />
        )}
        {children}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
