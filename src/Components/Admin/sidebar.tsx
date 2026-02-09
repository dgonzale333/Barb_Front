"use client"

import { motion } from "framer-motion"
import { Scissors, BarChart3, CalendarDays, Users, Settings, LogOut } from "lucide-react"
//import { slideInLeft } from "@/lib/barbershop/animations"
import type { AdminTab } from "../Lib/types"

interface SidebarProps {
  activeTab: AdminTab
  onTabChange: (tab: AdminTab) => void
}

const navItems = [
  { id: "overview" as AdminTab, icon: BarChart3, label: "Dashboard" },
  { id: "appointments" as AdminTab, icon: CalendarDays, label: "Citas" },
  { id: "barbers" as AdminTab, icon: Users, label: "Barberos" },
  { id: "settings" as AdminTab, icon: Settings, label: "Configuracion" },
]

export function AdminSidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <motion.aside 
      className="hidden lg:flex flex-col w-64 bg-card border-r border-border min-h-screen sticky top-0"
      //variants={slideInLeft}
      initial="initial"
      animate="animate"
    >
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <motion.div 
            className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center"
            whileHover={{ rotate: 10 }}
          >
            <Scissors className="w-5 h-5 text-primary" />
          </motion.div>
          <div>
            <h1 className="font-serif text-lg text-foreground">
              <span className="text-gold-gradient">Elite</span> Admin
            </h1>
            <p className="text-xs text-muted-foreground">Panel de Control</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item, idx) => (
            <motion.li 
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <motion.button
                onClick={() => onTabChange(item.id)}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  activeTab === item.id
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
                {activeTab === item.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
                  />
                )}
              </motion.button>
            </motion.li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <motion.button
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-red-500/10 hover:text-red-400 transition-all duration-300"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Cerrar Sesion</span>
        </motion.button>
      </div>
    </motion.aside>
  )
}
