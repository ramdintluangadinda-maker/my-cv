import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight transition-colors focus:outline-none focus:ring-2 focus:ring-white/20 focus:ring-offset-2 focus:ring-offset-gray-950",
  {
    variants: {
      variant: {
        default:
          "border-white/10 bg-white/5 text-gray-200",
        secondary:
          "border-white/10 bg-gray-900 text-gray-300",
        destructive:
          "border-red-500/30 bg-red-500/10 text-red-300",
        outline:
          "border-white/10 text-gray-200",
        inDev:
          "border-white/10 bg-white/5 text-gray-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
