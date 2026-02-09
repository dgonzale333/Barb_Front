"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Phone,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react"
import type { Appointment } from "../Lib/types"

/* ─────────────────────────────
   Button local
───────────────────────────── */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "icon"
}

function Button({
  children,
  variant = "default",
  size = "sm",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40"

  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline:
      "border border-border bg-transparent text-foreground hover:bg-secondary/40",
    ghost: "bg-transparent hover:bg-secondary/40",
  }

  const sizes = {
    sm: "px-3 py-2 text-sm",
    icon: "w-9 h-9",
  }

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

/* ─────────────────────────────
   StatusBadge local
───────────────────────────── */
function StatusBadge({ status }: { status: Appointment["status"] }) {
  const styles = {
    confirmed: "bg-emerald-500/10 text-emerald-500",
    pending: "bg-amber-500/10 text-amber-500",
    completed: "bg-blue-500/10 text-blue-500",
    cancelled: "bg-red-500/10 text-red-500",
  }

  const labels = {
    confirmed: "Confirmada",
    pending: "Pendiente",
    completed: "Completada",
    cancelled: "Cancelada",
  }

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  )
}

/* ───────────────────────────── */

interface AppointmentsManagerProps {
  appointments: Appointment[]
  onStatusChange: (id: number, status: Appointment["status"]) => void
}

type FilterType =
  | "all"
  | "confirmed"
  | "pending"
  | "completed"
  | "cancelled"

export function AppointmentsManager({
  appointments,
  onStatusChange,
}: AppointmentsManagerProps) {
  const [filter, setFilter] = useState<FilterType>("all")
  const [selectedDate, setSelectedDate] = useState(new Date())

  const selectedISO = selectedDate.toISOString().split("T")[0]

  const filteredAppointments = appointments.filter((apt) => {
    if (filter !== "all" && apt.status !== filter) return false
    return true
  })

  const todayAppointments = filteredAppointments.filter(
    (apt) => apt.date === selectedISO
  )
  const upcomingAppointments = filteredAppointments.filter(
    (apt) => apt.date > selectedISO
  )
  const pastAppointments = filteredAppointments.filter(
    (apt) => apt.date < selectedISO
  )

  const filterOptions = [
    { value: "all", label: "Todas" },
    { value: "confirmed", label: "Confirmadas" },
    { value: "pending", label: "Pendientes" },
    { value: "completed", label: "Completadas" },
    { value: "cancelled", label: "Canceladas" },
  ] as const

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Mis Citas</h2>
          <p className="text-muted-foreground mt-1">
            Gestiona y actualiza el estado de tus citas
          </p>
        </div>

        {/* Date navigator */}
        <div className="flex items-center gap-2 bg-card border border-border rounded-xl p-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              setSelectedDate(
                (d) => new Date(d.setDate(d.getDate() - 1))
              )
            }
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <div className="px-4 text-center min-w-48">
            <p className="font-medium">
              {selectedDate.toLocaleDateString("es-ES", { weekday: "long" })}
            </p>
            <p className="text-sm text-muted-foreground">
              {selectedDate.toLocaleDateString("es-ES", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              setSelectedDate(
                (d) => new Date(d.setDate(d.getDate() + 1))
              )
            }
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto">
        <Filter className="w-4 h-4 text-muted-foreground mr-2" />
        {filterOptions.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filter === f.value
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Sections */}
      <AppointmentsSection
        title="Hoy"
        icon={<Calendar className="w-5 h-5 text-primary" />}
        appointments={todayAppointments}
        onStatusChange={onStatusChange}
        isToday
      />

      <AppointmentsSection
        title="Próximas"
        icon={<Clock className="w-5 h-5 text-muted-foreground" />}
        appointments={upcomingAppointments}
        onStatusChange={onStatusChange}
      />

      <AppointmentsSection
        title="Historial"
        appointments={pastAppointments}
        onStatusChange={onStatusChange}
        isPast
        muted
      />

      {filteredAppointments.length === 0 && (
        <div className="text-center py-12 bg-card border border-border rounded-xl">
          <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No hay citas con este filtro</p>
        </div>
      )}
    </div>
  )
}

/* ───────────────────────────── */

function AppointmentsSection({
  title,
  icon,
  appointments,
  onStatusChange,
  isToday,
  isPast,
  muted,
}: {
  title: string
  icon?: React.ReactNode
  appointments: Appointment[]
  onStatusChange: AppointmentsManagerProps["onStatusChange"]
  isToday?: boolean
  isPast?: boolean
  muted?: boolean
}) {
  if (appointments.length === 0) return null

  return (
    <div className={muted ? "opacity-75" : ""}>
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        {icon}
        {title}
      </h3>
      <div className="grid gap-3">
        <AnimatePresence>
          {appointments.map((apt) => (
            <AppointmentCard
              key={apt.id}
              appointment={apt}
              onStatusChange={onStatusChange}
              isToday={isToday}
              isPast={isPast}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ───────────────────────────── */

function AppointmentCard({
  appointment,
  onStatusChange,
  isToday,
  isPast,
}: {
  appointment: Appointment
  onStatusChange: AppointmentsManagerProps["onStatusChange"]
  isToday?: boolean
  isPast?: boolean
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className={`bg-card border rounded-xl overflow-hidden ${
        isToday ? "border-primary/40" : "border-border"
      }`}
    >
      <div
        className="p-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-4">
          <div className="text-center min-w-16">
            <p className="text-2xl font-bold">{appointment.time}</p>
            <p className="text-xs text-muted-foreground">
              {new Date(appointment.date).toLocaleDateString("es-ES", {
                day: "numeric",
                month: "short",
              })}
            </p>
          </div>

          <div className="flex-1">
            <p className="font-semibold truncate">{appointment.client}</p>
            <p className="text-sm text-muted-foreground">
              {appointment.service}
            </p>
          </div>

          <StatusBadge status={appointment.status} />
        </div>
      </div>

      <AnimatePresence>
        {expanded && !isPast && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-border p-4 flex flex-wrap gap-2"
          >
            <Button variant="outline">
              <Phone className="w-4 h-4 mr-2" />
              Llamar
            </Button>

            {appointment.status !== "completed" && (
              <Button
                variant="outline"
                onClick={() =>
                  onStatusChange(appointment.id, "completed")
                }
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Completar
              </Button>
            )}

            {appointment.status !== "cancelled" && (
              <Button
                variant="outline"
                onClick={() =>
                  onStatusChange(appointment.id, "cancelled")
                }
              >
                <XCircle className="w-4 h-4 mr-2" />
                Cancelar
              </Button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
