"use client"

import { motion } from "framer-motion"
import { Clock, ChevronRight } from "lucide-react"
//import { fadeInUp } from "@/lib/barbershop/animations"
import { StatusBadge } from "../Shared/status-badge"
import type { Appointment } from "../Lib/types"

interface UpcomingAppointmentsProps {
  appointments: Appointment[]
  onViewAll: () => void
}

export function UpcomingAppointments({ appointments, onViewAll }: UpcomingAppointmentsProps) {
  const upcoming = appointments
    .filter(a => a.status !== 'cancelled' && a.status !== 'completed')
    .slice(0, 4)
  
  return (
    <motion.div 
      className="bg-card border border-border rounded-2xl p-6"
      //variants={fadeInUp}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Proximas Citas</h2>
          <p className="text-sm text-muted-foreground">
            Hoy, {new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
          </p>
        </div>
        <motion.button 
          onClick={onViewAll}
          whileHover={{ x: 4 }}
          className="text-sm text-primary hover:underline flex items-center gap-1"
        >
          Ver todas
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
      <div className="space-y-3">
        {upcoming.map((apt, idx) => (
          <motion.div
            key={apt.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            whileHover={{ scale: 1.01 }}
            className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl hover:bg-secondary/50 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <span className="text-sm font-bold text-primary">
                  {apt.client.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="font-medium text-foreground">{apt.client}</p>
                <p className="text-sm text-muted-foreground">{apt.service}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-foreground flex items-center gap-1.5 justify-end mb-1">
                <Clock className="w-3.5 h-3.5 text-primary" />
                {apt.time}
              </p>
              <StatusBadge status={apt.status} />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
