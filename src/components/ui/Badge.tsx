import { cn } from "../utils"
import type { ReactNode } from "react"

export interface BadgeProps {
  variant?: "primary" | "secondary" | "info" | "success" | "warning" | "error"
  className?: string
  children: ReactNode
}

export function Badge({
  variant = "primary",
  className,
  children,
}: BadgeProps) {
  const baseClasses = "inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium"
  const variantClasses: Record<
    "primary" | "secondary" | "info" | "success" | "warning" | "error",
    string
  > = {
    primary: "text-brand-on-primary bg-brand-primary",
    secondary: "text-text-primary bg-surface-default",
    info: "text-brand-on-primary bg-state-info",
    success: "text-brand-on-primary bg-state-success",
    warning: "text-brand-on-primary bg-state-warning",
    error: "text-brand-on-primary bg-state-error",
  }

  const selectedVariantClasses = variantClasses[variant]
  const finalClasses = cn(baseClasses, selectedVariantClasses, className)

  return <span className={finalClasses}>{children}</span>
}