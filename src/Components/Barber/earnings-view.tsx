"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Wallet, 
  TrendingUp, 
  Calendar,
  Scissors,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  PieChart
} from "lucide-react"
import type { Appointment } from "../Lib/types"
//import { staggerContainer, fadeInUp } from "@/lib/barbershop/animations"

interface EarningsViewProps {
  appointments: Appointment[]
}

export function EarningsView({ appointments }: EarningsViewProps) {
  const [period, setPeriod] = useState<"week" | "month" | "year">("month")

  // Calculate earnings
  const completedAppointments = appointments.filter(a => a.status === "completed")
  const totalEarnings = completedAppointments.reduce((sum, a) => sum + a.price, 0)
  
  // Mock data for different periods
  const periodData = {
    week: { earnings: 865, appointments: 24, avgTicket: 36, growth: 12 },
    month: { earnings: 3450, appointments: 96, avgTicket: 36, growth: 8 },
    year: { earnings: 42500, appointments: 1180, avgTicket: 36, growth: 15 }
  }

  const currentPeriod = periodData[period]

  // Service breakdown
  const serviceBreakdown = [
    { name: "Corte + Barba", count: 45, revenue: 1800, percentage: 52 },
    { name: "Corte Clasico", count: 28, revenue: 700, percentage: 20 },
    { name: "Experiencia VIP", count: 8, revenue: 680, percentage: 20 },
    { name: "Afeitado Premium", count: 10, revenue: 300, percentage: 9 },
    { name: "Tratamiento Capilar", count: 5, revenue: 175, percentage: 5 },
  ]

  // Weekly breakdown for chart
  const weeklyBreakdown = [
    { day: "Lun", earnings: 380, appointments: 12 },
    { day: "Mar", earnings: 450, appointments: 15 },
    { day: "Mie", earnings: 320, appointments: 10 },
    { day: "Jue", earnings: 540, appointments: 18 },
    { day: "Vie", earnings: 680, appointments: 22 },
    { day: "Sab", earnings: 865, appointments: 25 },
    { day: "Dom", earnings: 0, appointments: 0 },
  ]

  const maxEarnings = Math.max(...weeklyBreakdown.map(d => d.earnings))

  return (
    <motion.div
      //variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div  className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Mis Ganancias</h2>
          <p className="text-muted-foreground mt-1">Resumen de ingresos y rendimiento</p>
        </div>

        {/* Period Selector */}
        <div className="flex items-center gap-1 bg-card border border-border rounded-xl p-1">
          {[
            { value: "week" as const, label: "Semana" },
            { value: "month" as const, label: "Mes" },
            { value: "year" as const, label: "Ano" },
          ].map((option) => (
            <motion.button
              key={option.value}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setPeriod(option.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                period === option.value
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {option.label}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Main Stats */}
      <motion.div  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-primary/30 rounded-xl p-6 shadow-lg shadow-primary/5">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
            <div className={`flex items-center gap-1 text-sm ${currentPeriod.growth > 0 ? "text-emerald-500" : "text-red-500"}`}>
              {currentPeriod.growth > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              {currentPeriod.growth}%
            </div>
          </div>
          <p className="text-4xl font-bold text-foreground">${currentPeriod.earnings}</p>
          <p className="text-sm text-muted-foreground mt-1">Ganancias totales</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-blue-500/10">
              <Calendar className="w-6 h-6 text-blue-500" />
            </div>
          </div>
          <p className="text-4xl font-bold text-foreground">{currentPeriod.appointments}</p>
          <p className="text-sm text-muted-foreground mt-1">Citas completadas</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-emerald-500/10">
              <DollarSign className="w-6 h-6 text-emerald-500" />
            </div>
          </div>
          <p className="text-4xl font-bold text-foreground">${currentPeriod.avgTicket}</p>
          <p className="text-sm text-muted-foreground mt-1">Ticket promedio</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-amber-500/10">
              <TrendingUp className="w-6 h-6 text-amber-500" />
            </div>
          </div>
          <p className="text-4xl font-bold text-foreground">96%</p>
          <p className="text-sm text-muted-foreground mt-1">Tasa de completado</p>
        </div>
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Earnings Chart */}
        <motion.div  className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Ganancias Semanales
          </h3>
          <div className="flex items-end justify-between gap-2 h-48">
            {weeklyBreakdown.map((day, index) => (
              <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                <motion.div 
                  className="w-full bg-primary/20 rounded-t-lg relative overflow-hidden"
                  style={{ height: `${(day.earnings / maxEarnings) * 100}%`, minHeight: day.earnings > 0 ? "8px" : "0" }}
                  initial={{ height: 0 }}
                  animate={{ height: `${(day.earnings / maxEarnings) * 100}%` }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <motion.div 
                    className="absolute inset-0 bg-primary"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  />
                </motion.div>
                <span className="text-xs text-muted-foreground">{day.day}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Mejor dia: Sabado</span>
            <span className="text-primary font-semibold">$865</span>
          </div>
        </motion.div>

        {/* Service Breakdown */}
        <motion.div  className="bg-card border border-border rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-primary" />
            Desglose por Servicio
          </h3>
          <div className="space-y-4">
            {serviceBreakdown.map((service, index) => (
              <motion.div 
                key={service.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-muted-foreground" />
                    <span className="text-foreground">{service.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-muted-foreground">{service.count} citas</span>
                    <span className="font-semibold text-primary">${service.revenue}</span>
                  </div>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-primary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${service.percentage}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <motion.div  className="bg-card border border-border rounded-xl p-6">
        <h3 className="font-semibold text-foreground mb-4">Transacciones Recientes</h3>
        <div className="space-y-3">
          {completedAppointments.slice(0, 5).map((apt, index) => (
            <motion.div 
              key={apt.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Scissors className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{apt.client}</p>
                  <p className="text-sm text-muted-foreground">{apt.service}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">+${apt.price}</p>
                <p className="text-xs text-muted-foreground">{apt.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
