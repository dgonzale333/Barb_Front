"use client"

import { motion } from "framer-motion"
import { User, Star } from "lucide-react"
//import { fadeInUp } from "@/lib/barbershop/animations"
import type { Barber } from "../Lib/types"

interface BarberCardProps {
  barber: Barber
  isSelected: boolean
  onSelect: () => void
  index: number
}

export function BarberCard({ barber, isSelected, onSelect, index }: BarberCardProps) {
  return (
    <motion.button
     // variants={fadeInUp}
      custom={index}
      onClick={onSelect}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={`group p-6 rounded-2xl border text-center transition-all duration-300 ${
        isSelected
          ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
          : "border-border bg-card hover:border-primary/50 hover:shadow-lg hover:shadow-black/10"
      }`}
    >
      <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent mx-auto mb-5 flex items-center justify-center overflow-hidden">
        <User className="w-12 h-12 text-primary/60 group-hover:text-primary transition-colors" />
        <motion.div 
          className="absolute bottom-0 right-0 w-9 h-9 bg-primary rounded-xl flex items-center justify-center border-4 border-card"
          whileHover={{ scale: 1.1 }}
        >
          <Star className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
        </motion.div>
      </div>
      <h4 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
        {barber.name}
      </h4>
      <p className="text-sm text-primary/80 mb-4 font-medium">
        {barber.specialty}
      </p>
      <div className="flex items-center justify-center gap-1 mb-4">
        <span className="text-xl font-bold text-foreground">{barber.rating}</span>
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-4 h-4 ${i < Math.floor(barber.rating) ? "text-primary fill-primary" : "text-border"}`} 
            />
          ))}
        </div>
      </div>
      <div className="flex justify-center gap-2 text-xs">
        <span className="bg-secondary/70 px-3 py-1.5 rounded-full text-muted-foreground">{barber.experience}</span>
        <span className="bg-secondary/70 px-3 py-1.5 rounded-full text-muted-foreground">{barber.clients}+ clientes</span>
      </div>
    </motion.button>
  )
}
