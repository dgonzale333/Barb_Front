"use client"

import React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Clock, Calendar, Users, Wallet } from "lucide-react"
import type { BarberTab, WorkSchedule, Appointment } from "./Lib/types"
import { defaultWorkSchedule, barberClients, barberStats, barberAppointments } from "./Lib/data"
//import { fadeIn } from "@/lib/barbershop/animations"
import { BarberSidebar } from "./Barber/sidebar"
import { ScheduleEditor } from "./Barber/schedule-editor"
import { AppointmentsManager } from "./Barber/appointments-manager"
import { ClientsManager } from "./Barber/clients-manager"
import { EarningsView } from "./Barber/earnings-view"

export default function BarberView() {
  const [activeTab, setActiveTab] = useState<BarberTab>("schedule")
  const [schedule, setSchedule] = useState<WorkSchedule[]>(defaultWorkSchedule)
  const [appointments, setAppointments] = useState<Appointment[]>(barberAppointments)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleStatusChange = (id: number, status: Appointment["status"]) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === id ? { ...apt, status } : apt
    ))
  }

  const navItems: { id: BarberTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "schedule", label: "Horario", icon: Clock },
    { id: "appointments", label: "Citas", icon: Calendar },
    { id: "clients", label: "Clientes", icon: Users },
    { id: "earnings", label: "Ganancias", icon: Wallet },
  ]

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <BarberSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        stats={barberStats}
        barberName="Carlos Martinez"
      />

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary">
              <span className="text-sm font-bold text-primary">CM</span>
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">Carlos Martinez</p>
              <p className="text-xs text-muted-foreground">Barbero</p>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-secondary/50 text-foreground"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-border overflow-hidden"
            >
              <div className="p-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id)
                      setMobileMenuOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeTab === item.id
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-md border-t border-border">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                activeTab === item.id
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
              {activeTab === item.id && (
                <motion.div 
                  layoutId="mobileActiveTab"
                  className="absolute bottom-1 w-12 h-1 bg-primary rounded-full"
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 lg:p-8 p-4 pt-24 pb-24 lg:pt-8 lg:pb-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              //variants={fadeIn}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.2 }}
            >
              {activeTab === "schedule" && (
                <ScheduleEditor 
                  schedule={schedule} 
                  onSave={setSchedule} 
                />
              )}
              {activeTab === "appointments" && (
                <AppointmentsManager 
                  appointments={appointments} 
                  onStatusChange={handleStatusChange}
                />
              )}
              {activeTab === "clients" && (
                <ClientsManager clients={barberClients} />
              )}
              {activeTab === "earnings" && (
                <EarningsView appointments={appointments} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
