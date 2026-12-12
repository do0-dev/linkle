import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 whitespace-nowrap rounded-sm font-semibold",
  {
    variants: {
      tone: {
        neutral: "bg-gray-100 text-gray-600",
        brand: "bg-brand-50 text-brand-700",
        navy: "bg-navy-900 text-white",
        success: "bg-success-50 text-success-600",
        warning: "bg-warning-50 text-warning-600",
        danger: "bg-danger-50 text-danger-600",
        outline: "border border-gray-200 text-gray-600",
      },
      size: {
        sm: "h-5 px-1.5 text-[11px] leading-none",
        md: "h-6 px-2 text-caption",
      },
    },
    defaultVariants: { tone: "neutral", size: "sm" },
  },
);

export function Badge({
  className,
  tone,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span className={cn(badgeVariants({ tone, size }), className)} {...props} />
  );
}
