"use client"

import { motion } from "framer-motion"
import { Plus, Users, BarChart3, ChevronRight } from "lucide-react"
//import { fadeInUp } from "@/lib/barbershop/animations"
import type { AdminTab } from "../Lib/types"

interface QuickActionsProps {
  onTabChange: (tab: AdminTab) => void
}

const actions = [
  { icon: Plus, label: "Nueva Cita", sub: "Agendar manualmente", primary: true, tab: "appointments" as AdminTab },
  { icon: Users, label: "Ver Clientes", sub: "Base de datos", primary: false, tab: "barbers" as AdminTab },
  { icon: BarChart3, label: "Reportes", sub: "Estadisticas detalladas", primary: false, tab: "overview" as AdminTab },
]

export function QuickActions({ onTabChange }: QuickActionsProps) {
  return (
    <motion.div 
      className="bg-card border border-border rounded-2xl p-6"
      //variants={fadeInUp}
    >
      <h2 className="text-lg font-semibold text-foreground mb-4">Acciones Rapidas</h2>
      <div className="space-y-3">
        {actions.map((action, idx) => (
          <motion.button
            key={action.label}
            onClick={() => onTabChange(action.tab)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ x: 4 }}
            className={`w-full flex items-center gap-3 p-4 rounded-xl text-left transition-all duration-300 group ${
              action.primary 
                ? "bg-primary/5 border border-primary/20 hover:bg-primary/10" 
                : "bg-secondary/50 border border-border hover:bg-secondary"
            }`}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              action.primary ? "bg-primary/20" : "bg-secondary"
            }`}>
              <action.icon className={`w-5 h-5 ${action.primary ? "text-primary" : "text-muted-foreground"}`} />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">{action.label}</p>
              <p className="text-xs text-muted-foreground">{action.sub}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
