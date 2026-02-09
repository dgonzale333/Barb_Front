"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { BarChart3, CalendarDays, Users, Settings, Star, UserCircle, Bell, Activity } from "lucide-react"
//import { staggerContainer, fadeInUp } from "@/lib/barbershop/animations"
import { stats, weeklyData, appointments, adminBarbers } from "./Lib/data"
import type { AdminTab } from "./Lib/types"

// Components
import { AdminSidebar } from "./Admin/sidebar"
import { AdminHeader } from "./Admin/header"
import { StatCard } from "./Admin/star-card"
import { WeeklyChart } from "./Admin/weekly-chart"
import { QuickActions } from "./Admin/quick-actions"
import { UpcomingAppointments } from "./Admin/upcoming-appointments"
import { TopBarbers } from "./Admin/top-barbers"
import { AppointmentsTable } from "./Admin/appointments-table"

// Mobile Navigation
function MobileNav({ activeTab, onTabChange }: { activeTab: AdminTab; onTabChange: (tab: AdminTab) => void }) {
  const tabs = [
    { id: "overview" as AdminTab, icon: BarChart3, label: "Dashboard" },
    { id: "appointments" as AdminTab, icon: CalendarDays, label: "Citas" },
    { id: "barbers" as AdminTab, icon: Users, label: "Barberos" },
    { id: "settings" as AdminTab, icon: Settings, label: "Config" },
  ]

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border z-50">
      <div className="flex justify-around py-2">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            whileTap={{ scale: 0.95 }}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
              activeTab === tab.id ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-xs font-medium">{tab.label}</span>
          </motion.button>
        ))}
      </div>
    </nav>
  )
}

// Barbers Section
function BarbersSection() {
  return (
    <motion.div
      //variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      <motion.div  className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif text-foreground">Equipo de Barberos</h2>
          <p className="text-muted-foreground mt-1">Gestion del personal</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-5 py-3 bg-primary text-primary-foreground rounded-xl font-medium shadow-lg shadow-primary/25"
        >
          Agregar Barbero
        </motion.button>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {adminBarbers.map((barber, idx) => (
          <motion.div
            key={barber.id}
           // variants={fadeInUp}
            custom={idx}
            whileHover={{ y: -4 }}
            className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:shadow-black/10 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                <UserCircle className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">{barber.name}</h3>
                <p className="text-sm text-primary/80">{barber.specialty}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="text-center p-3 bg-secondary/50 rounded-xl">
                <p className="text-xl font-bold text-foreground">{barber.appointments}</p>
                <p className="text-xs text-muted-foreground">Citas</p>
              </div>
              <div className="text-center p-3 bg-secondary/50 rounded-xl">
                <p className="text-xl font-bold text-gold-gradient">${barber.earnings}</p>
                <p className="text-xs text-muted-foreground">Ingresos</p>
              </div>
              <div className="text-center p-3 bg-secondary/50 rounded-xl">
                <p className="text-xl font-bold text-foreground flex items-center justify-center gap-1">
                  {barber.rating}
                  <Star className="w-4 h-4 text-primary fill-primary" />
                </p>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 py-2 bg-secondary/50 text-muted-foreground rounded-lg hover:bg-secondary transition-colors text-sm font-medium">
                Ver Perfil
              </button>
              <button className="flex-1 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors text-sm font-medium">
                Editar
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// Settings Section
function SettingsSection() {
  const [notifications, setNotifications] = useState(true)
  const [autoConfirm, setAutoConfirm] = useState(false)

  return (
    <motion.div
     // variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      <motion.div >
        <h2 className="text-2xl font-serif text-foreground">Configuracion</h2>
        <p className="text-muted-foreground mt-1">Ajustes del sistema</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div  className="bg-card border border-border rounded-2xl p-6">
          <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            Notificaciones
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Notificaciones Push</p>
                <p className="text-sm text-muted-foreground">Recibir alertas de nuevas citas</p>
              </div>
              <motion.button
                onClick={() => setNotifications(!notifications)}
                whileTap={{ scale: 0.95 }}
                className={`relative w-14 h-8 rounded-full transition-colors ${
                  notifications ? "bg-primary" : "bg-secondary"
                }`}
              >
                <motion.div
                  className="absolute top-1 w-6 h-6 bg-card rounded-full shadow-lg"
                  animate={{ left: notifications ? "calc(100% - 28px)" : "4px" }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </motion.button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Confirmacion Automatica</p>
                <p className="text-sm text-muted-foreground">Confirmar citas automaticamente</p>
              </div>
              <motion.button
                onClick={() => setAutoConfirm(!autoConfirm)}
                whileTap={{ scale: 0.95 }}
                className={`relative w-14 h-8 rounded-full transition-colors ${
                  autoConfirm ? "bg-primary" : "bg-secondary"
                }`}
              >
                <motion.div
                  className="absolute top-1 w-6 h-6 bg-card rounded-full shadow-lg"
                  animate={{ left: autoConfirm ? "calc(100% - 28px)" : "4px" }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </motion.button>
            </div>
          </div>
        </motion.div>

        <motion.div  className="bg-card border border-border rounded-2xl p-6">
          <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Horario de Atencion
          </h3>
          <div className="space-y-4">
            {[
              { day: "Lunes - Viernes", hours: "9:00 - 19:00" },
              { day: "Sabado", hours: "9:00 - 17:00" },
              { day: "Domingo", hours: "Cerrado" },
            ].map((schedule) => (
              <div key={schedule.day} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <span className="text-muted-foreground">{schedule.day}</span>
                <span className="font-medium text-foreground">{schedule.hours}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function AdminView() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="flex-1 flex flex-col pb-20 lg:pb-0">
        <AdminHeader />
        
        <main className="flex-1 p-6">
          <AnimatePresence mode="wait">
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
                 // variants={staggerContainer}
                  initial="initial"
                  animate="animate"
                >
                  {stats.map((stat, index) => (
                    <StatCard key={stat.label} stat={stat} index={index} />
                  ))}
                </motion.div>

                <motion.div 
                  className="grid lg:grid-cols-3 gap-6 mb-8"
                  //variants={staggerContainer}
                  initial="initial"
                  animate="animate"
                >
                  <WeeklyChart data={weeklyData} />
                  <QuickActions onTabChange={setActiveTab} />
                </motion.div>

                <motion.div 
                  className="grid lg:grid-cols-2 gap-6"
                 // variants={staggerContainer}
                  initial="initial"
                  animate="animate"
                >
                  <UpcomingAppointments 
                    appointments={appointments} 
                    onViewAll={() => setActiveTab("appointments")} 
                  />
                  <TopBarbers 
                    barbers={adminBarbers} 
                    onViewAll={() => setActiveTab("barbers")} 
                  />
                </motion.div>
              </motion.div>
            )}

            {activeTab === "appointments" && (
              <motion.div
                key="appointments"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-6">
                  <h2 className="text-2xl font-serif text-foreground">Gestion de Citas</h2>
                  <p className="text-muted-foreground mt-1">Administra todas las reservas</p>
                </div>
                <AppointmentsTable
                  appointments={appointments}
                  searchTerm={searchTerm}
                  filterStatus={filterStatus}
                  onSearchChange={setSearchTerm}
                  onFilterChange={setFilterStatus}
                />
              </motion.div>
            )}

            {activeTab === "barbers" && (
              <motion.div
                key="barbers"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <BarbersSection />
              </motion.div>
            )}

            {activeTab === "settings" && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <SettingsSection />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <MobileNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
