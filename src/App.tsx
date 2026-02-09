"use client"

import React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { User, Shield, Scissors } from "lucide-react"
import ClientView from "./Components/client-view"
import AdminView from "./Components/admin-view"
import BarberView from "./Components/barber-view"

type ViewType = "client" | "barber" | "admin"

const viewOptions: { id: ViewType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "client", label: "Cliente", icon: User },
  { id: "barber", label: "Barbero", icon: Scissors },
  { id: "admin", label: "Admin", icon: Shield },
]

export default function BarbershopApp() {
  const [view, setView] = useState<ViewType>("client")

  return (
    <div className="min-h-screen bg-background">
      {/* View Toggle - Fixed Position */}
      <motion.div 
        className="fixed top-4 right-4 z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-1 bg-card/95 backdrop-blur-md border border-border rounded-xl p-1.5 shadow-lg shadow-black/10">
          {viewOptions.map((option) => (
            <motion.button
              key={option.id}
              onClick={() => setView(option.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative px-3 sm:px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 flex items-center gap-2 ${
                view === option.id
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {view === option.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary rounded-lg shadow-lg shadow-primary/25"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <option.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{option.label}</span>
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {view === "client" && <ClientView />}
          {view === "barber" && <BarberView />}
          {view === "admin" && <AdminView />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
