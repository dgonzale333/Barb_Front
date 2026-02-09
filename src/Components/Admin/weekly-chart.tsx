"use client"

import { motion } from "framer-motion"
//import { fadeInUp } from "@/lib/barbershop/animations"
import type { WeeklyData } from "../Lib/types"

interface WeeklyChartProps {
  data: WeeklyData[]
}

export function WeeklyChart({ data }: WeeklyChartProps) {
  const maxEarnings = Math.max(...data.map(d => d.earnings))
  
  return (
    <motion.div 
      className="lg:col-span-2 bg-card border border-border rounded-2xl p-6"
      //variants={fadeInUp}
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Rendimiento Semanal</h2>
          <p className="text-sm text-muted-foreground mt-1">Ingresos y citas por dia</p>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">Ingresos</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary/30" />
            <span className="text-muted-foreground">Citas</span>
          </span>
        </div>
      </div>
      <div className="flex items-end justify-between gap-4 h-52">
        {data.map((day, idx) => (
          <motion.div 
            key={day.day} 
            className="flex-1 flex flex-col items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
          >
            <div className="relative w-full flex justify-center group">
              <motion.div 
                className="w-full max-w-[48px] bg-secondary/50 rounded-xl overflow-hidden cursor-pointer"
                style={{ height: `${Math.max((day.earnings / maxEarnings) * 180, 8)}px` }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className="absolute bottom-0 w-full bg-gradient-to-t from-primary to-primary/70 rounded-xl"
                  initial={{ height: 0 }}
                  animate={{ height: `${day.earnings > 0 ? (day.earnings / maxEarnings) * 100 : 0}%` }}
                  transition={{ duration: 0.8, delay: idx * 0.1 + 0.2, ease: "easeOut" }}
                />
              </motion.div>
              {/* Tooltip */}
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-foreground text-background px-3 py-2 rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                <p className="font-semibold">${day.earnings}</p>
                <p className="text-background/70">{day.appointments} citas</p>
              </div>
            </div>
            <span className="text-xs text-muted-foreground font-medium">{day.day}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
