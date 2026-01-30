"use client"

import { Scissors, Crown, Award } from "lucide-react"

interface ServiceIconProps {
  type: string
  className?: string
}

export function ServiceIcon({ type, className }: ServiceIconProps) {
  switch (type) {
    case "vip":
      return <Crown className={className} />
    case "combo":
      return <Award className={className} />
    default:
      return <Scissors className={className} />
  }
}
