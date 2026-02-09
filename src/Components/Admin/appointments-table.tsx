"use client"

import { motion } from "framer-motion"
import { Search, Filter, Plus, MoreVertical, Clock } from "lucide-react"
//import { fadeInUp } from "@/lib/barbershop/animations"
import { StatusBadge } from "../Shared/status-badge"
import type { Appointment } from "../Lib/types"

interface AppointmentsTableProps {
  appointments: Appointment[]
  searchTerm: string
  filterStatus: string
  onSearchChange: (value: string) => void
  onFilterChange: (value: string) => void
}

export function AppointmentsTable({ 
  appointments, 
  searchTerm, 
  filterStatus, 
  onSearchChange, 
  onFilterChange 
}: AppointmentsTableProps) {
  const filtered = appointments.filter(apt => {
    const matchesSearch = apt.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         apt.service.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === "all" || apt.status === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <motion.div 
      className="bg-card border border-border rounded-2xl overflow-hidden"
      //variants={fadeInUp}
    >
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar cliente o servicio..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-secondary/50 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <select
                value={filterStatus}
                onChange={(e) => onFilterChange(e.target.value)}
                className="pl-10 pr-8 py-3 bg-secondary/50 border border-border rounded-xl text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="all">Todos</option>
                <option value="confirmed">Confirmadas</option>
                <option value="pending">Pendientes</option>
                <option value="completed">Completadas</option>
                <option value="cancelled">Canceladas</option>
              </select>
            </div>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-5 py-3 bg-primary text-primary-foreground rounded-xl font-medium flex items-center gap-2 shadow-lg shadow-primary/25"
            >
              <Plus className="w-4 h-4" />
              Nueva Cita
            </motion.button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Cliente</th>
              <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Servicio</th>
              <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Barbero</th>
              <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Hora</th>
              <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Estado</th>
              <th className="text-right p-4 text-sm font-semibold text-muted-foreground">Precio</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((apt, idx) => (
              <motion.tr
                key={apt.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">
                        {apt.client.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <span className="font-medium text-foreground">{apt.client}</span>
                  </div>
                </td>
                <td className="p-4 text-muted-foreground">{apt.service}</td>
                <td className="p-4 text-muted-foreground">{apt.barber}</td>
                <td className="p-4">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary/70" />
                    {apt.time}
                  </span>
                </td>
                <td className="p-4">
                  <StatusBadge status={apt.status} />
                </td>
                <td className="p-4 text-right">
                  <span className="font-semibold text-foreground">${apt.price}</span>
                </td>
                <td className="p-4">
                  <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4 text-muted-foreground" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-border flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Mostrando {filtered.length} de {appointments.length} citas
        </p>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            Anterior
          </button>
          <button className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg">
            1
          </button>
          <button className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            2
          </button>
          <button className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            Siguiente
          </button>
        </div>
      </div>
    </motion.div>
  )
}
