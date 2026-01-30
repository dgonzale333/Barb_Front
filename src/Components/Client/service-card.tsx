"use client"

import { motion } from "framer-motion"
import { ChevronRight, Sparkles, Timer } from "lucide-react"
//import { fadeInUp } from "@/lib/barbershop/animations"
import { ServiceIcon } from "../Shared/service-icon"
import type { Service } from "../Lib/types"

interface ServiceCardProps {
  service: Service
  isSelected: boolean
  onSelect: () => void
  index: number
}

export function ServiceCard({ service, isSelected, onSelect, index }: ServiceCardProps) {
  return (
    <motion.button
      //variants={fadeInUp}
      custom={index}
      onClick={onSelect}
      whileHover={{ scale: 1.01, y: -2 }}
      whileTap={{ scale: 0.99 }}
      className={`group relative p-6 rounded-2xl border text-left transition-all duration-300 ${
        isSelected
          ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
          : "border-border bg-card hover:border-primary/50 hover:shadow-lg hover:shadow-black/10"
      }`}
    >
      {service.popular && (
        <motion.span 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-3 left-6 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full shadow-lg"
        >
          Mas Popular
        </motion.span>
      )}
      {service.premium && (
        <motion.span 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-3 left-6 px-3 py-1 bg-gradient-to-r from-primary via-[oklch(0.70_0.14_75)] to-primary text-primary-foreground text-xs font-semibold rounded-full flex items-center gap-1 shadow-lg"
        >
          <Sparkles className="w-3 h-3" />
          Premium
        </motion.span>
      )}
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
              isSelected ? "bg-primary/20" : "bg-secondary group-hover:bg-primary/10"
            }`}>
              <ServiceIcon 
                type={service.icon} 
                className={`w-5 h-5 ${isSelected ? "text-primary" : "text-muted-foreground group-hover:text-primary"}`} 
              />
            </div>
            <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
              {service.name}
            </h4>
          </div>
          <p className="text-sm text-muted-foreground mb-4 pl-13">
            {service.description}
          </p>
          <div className="flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1.5 bg-secondary/70 px-3 py-1.5 rounded-full text-muted-foreground">
              <Timer className="w-4 h-4 text-primary/70" />
              {service.duration} min
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4 ml-6">
          <div className="text-right">
            <span className="text-3xl font-bold text-gold-gradient">
              ${service.price}
            </span>
          </div>
          <div className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
            isSelected 
              ? "bg-primary text-primary-foreground" 
              : "bg-secondary group-hover:bg-primary group-hover:text-primary-foreground"
          }`}>
            <ChevronRight className="w-5 h-5" />
          </div>
        </div>
      </div>
    </motion.button>
  )
}
