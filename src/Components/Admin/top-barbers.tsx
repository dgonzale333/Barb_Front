"use client"

import { motion } from "framer-motion"
import { UserCircle, Star, ChevronRight } from "lucide-react"
//import { fadeInUp } from "@/lib/barbershop/animations"
import type { Barber } from "../Lib/types"

interface TopBarbersProps {
  barbers: Barber[]
  onViewAll: () => void
}

export function TopBarbers({ barbers, onViewAll }: TopBarbersProps) {
  return (
    <motion.div 
      className="bg-card border border-border rounded-2xl p-6"
      //variants={fadeInUp}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Top Barberos</h2>
          <p className="text-sm text-muted-foreground">Rendimiento de hoy</p>
        </div>
        <motion.button 
          onClick={onViewAll}
          whileHover={{ x: 4 }}
          className="text-sm text-primary hover:underline flex items-center gap-1"
        >
          Ver todos
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
      <div className="space-y-4">
        {barbers.map((barber, index) => (
          <motion.div
            key={barber.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.01 }}
            className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl hover:bg-secondary/50 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <UserCircle className="w-7 h-7 text-primary" />
                </div>
                <span className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                  index === 0 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground border border-border"
                }`}>
                  {index + 1}
                </span>
              </div>
              <div>
                <p className="font-medium text-foreground">{barber.name}</p>
                <p className="text-sm text-muted-foreground">{barber.appointments} citas hoy</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-gold-gradient">${barber.earnings}</p>
              <div className="flex items-center gap-1 justify-end">
                <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                <span className="text-sm text-muted-foreground">{barber.rating}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
