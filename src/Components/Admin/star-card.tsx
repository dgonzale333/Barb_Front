"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"
//import { fadeInUp } from "@/lib/barbershop/animations"
import type { Stat } from "../Lib/types"

interface StatCardProps {
  stat: Stat
  index: number
}

const colorMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  emerald: "bg-emerald-500/10 text-emerald-400",
  blue: "bg-blue-500/10 text-blue-400",
  amber: "bg-amber-500/10 text-amber-400",
}

export function StatCard({ stat, index }: StatCardProps) {
  return (
    <motion.div
      //variants={fadeInUp}
      custom={index}
      whileHover={{ y: -4, scale: 1.01 }}
      className="bg-card border border-border rounded-2xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-black/10 hover:border-primary/30"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorMap[stat.color]}`}>
          <stat.icon className="w-6 h-6" />
        </div>
        <motion.span 
          className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${
            stat.trend === 'up' 
              ? 'bg-emerald-500/10 text-emerald-400' 
              : 'bg-red-500/10 text-red-400'
          }`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.1 + 0.3 }}
        >
          {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {stat.change}
        </motion.span>
      </div>
      <motion.p 
        className="text-3xl font-bold text-foreground mb-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.1 + 0.2 }}
      >
        {stat.value}
      </motion.p>
      <p className="text-sm text-muted-foreground">{stat.label}</p>
    </motion.div>
  )
}
