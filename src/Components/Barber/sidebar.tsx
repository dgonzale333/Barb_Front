"use client"

import React from "react"

import { motion } from "framer-motion"
import { 
  Calendar, 
  Clock, 
  Users, 
  Wallet,
  Scissors,
  Star
} from "lucide-react"
import type { BarberTab, BarberStats } from "../Lib/types"
//import { slideInLeft } from "@/lib/barbershop/animations"

interface BarberSidebarProps {
  activeTab: BarberTab
  onTabChange: (tab: BarberTab) => void
  stats: BarberStats
  barberName: string
}

const navItems: { id: BarberTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "schedule", label: "Mi Horario", icon: Clock },
  { id: "appointments", label: "Mis Citas", icon: Calendar },
  { id: "clients", label: "Mis Clientes", icon: Users },
  { id: "earnings", label: "Mis Ganancias", icon: Wallet },
]

export function BarberSidebar({ activeTab, onTabChange, stats, barberName }: BarberSidebarProps) {
  return (
    <motion.aside
      //variants={slideInLeft}
      initial="initial"
      animate="animate"
      className="hidden lg:flex flex-col w-72 bg-card border-r border-border min-h-screen"
    >
      {/* Profile Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary">
            <Scissors className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">{barberName}</h2>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Star className="w-3.5 h-3.5 text-primary fill-primary" />
              <span>{stats.avgRating} rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="p-4 border-b border-border">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-secondary/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-primary">{stats.todayAppointments}</p>
            <p className="text-xs text-muted-foreground">Citas hoy</p>
          </div>
          <div className="bg-secondary/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-foreground">{stats.weekAppointments}</p>
            <p className="text-xs text-muted-foreground">Esta semana</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <motion.button
                onClick={() => onTabChange(item.id)}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === item.id
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </motion.button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Monthly Earnings */}
      <div className="p-4 border-t border-border">
        <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
          <p className="text-sm text-muted-foreground mb-1">Ganancias del mes</p>
          <p className="text-3xl font-bold text-primary">${stats.monthEarnings}</p>
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${stats.completionRate}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
            <span className="text-xs text-muted-foreground">{stats.completionRate}%</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Tasa de completado</p>
        </div>
      </div>
    </motion.aside>
  )
}
