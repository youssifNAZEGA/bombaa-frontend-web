import { cn } from "../utils"
import type { ReactNode } from "react"

export interface CardProps {
  className?: string
  children: ReactNode
}

export function Card({ className, children }: CardProps) {
  const classNames = cn(
    "bg-white rounded-lg border border-border-default p-4 shadow-sm",
    className
  )

  return <div className={classNames}>{children}</div>
}