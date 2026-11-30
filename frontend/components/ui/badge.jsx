import * as React from "react"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 backdrop-blur-md hover:shadow-lg hover:shadow-green-500/20 hover:translate-y-[-2px]",
  {
    variants: {
      variant: {
        default:
          "border-green-400/40 bg-green-500/20 text-primary-foreground shadow hover:bg-green-500/40 hover:border-green-400/60",
        secondary:
          "border-green-400/30 bg-green-500/15 text-secondary-foreground hover:bg-green-500/30 hover:border-green-400/50",
        destructive:
          "border-red-400/40 bg-red-500/20 text-destructive-foreground shadow hover:bg-red-500/40 hover:border-red-400/60",
        outline: "text-foreground border-green-400/30 hover:bg-green-500/10 hover:border-green-400/60",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  ...props
}) {
  return (<div className={cn(badgeVariants({ variant }), className)} {...props} />);
}

export { Badge, badgeVariants }
