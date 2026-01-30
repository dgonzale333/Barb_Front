"use client"

import { CheckCircle, Clock3, XCircle } from "lucide-react"
import type { Appointment } from "../Lib/types"

interface StatusBadgeProps {
  status: Appointment["status"]
}

const statusConfig = {
  confirmed: { 
    bg: "bg-emerald-500/10", 
    text: "text-emerald-400", 
    border: "border-emerald-500/20", 
    dot: "bg-emerald-400", 
    label: "Confirmada", 
    icon: CheckCircle 
  },
  pending: { 
    bg: "bg-amber-500/10", 
    text: "text-amber-400", 
    border: "border-amber-500/20", 
    dot: "bg-amber-400", 
    label: "Pendiente", 
    icon: Clock3 
  },
  completed: { 
    bg: "bg-primary/10", 
    text: "text-primary", 
    border: "border-primary/20", 
    dot: "bg-primary", 
    label: "Completada", 
    icon: CheckCircle 
  },
  cancelled: { 
    bg: "bg-red-500/10", 
    text: "text-red-400", 
    border: "border-red-500/20", 
    dot: "bg-red-400", 
    label: "Cancelada", 
    icon: XCircle 
  },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border ${config.bg} ${config.text} ${config.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  )
}
