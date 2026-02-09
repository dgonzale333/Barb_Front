import React from "react"
// Barbershop Types

export interface Service {
  id: number
  name: string
  duration: number
  price: number
  description: string
  icon: string
  popular?: boolean
  premium?: boolean
}

export interface Barber {
  id: number
  name: string
  specialty: string
  rating: number
  experience: string
  clients: number
  image?: string
  appointments?: number
  earnings?: number
}

export interface DateOption {
  value: string
  dayName: string
  dayNum: number
  month: string
  isToday: boolean
  isSunday: boolean
}

export interface ClientInfo {
  name: string
  phone: string
  email: string
}

export interface Appointment {
  id: number
  client: string
  service: string
  barber: string
  date: string
  time: string
  status: "confirmed" | "pending" | "completed" | "cancelled"
  price: number
}

export interface Stat {
  label: string
  value: string
  change: string
  trend: "up" | "down"
  icon: React.ComponentType<{ className?: string }>
  color: string
}

export interface WeeklyData {
  day: string
  appointments: number
  earnings: number
}

export type AdminTab = "overview" | "appointments" | "barbers" | "settings"

// Barber View Types
export type BarberTab = "schedule" | "appointments" | "clients" | "earnings"

export interface WorkSchedule {
  day: string
  dayIndex: number
  enabled: boolean
  startTime: string
  endTime: string
  breakStart?: string
  breakEnd?: string
}

export interface Client {
  id: number
  name: string
  email: string
  phone: string
  totalVisits: number
  lastVisit: string
  totalSpent: number
  favoriteService: string
  notes?: string
}

export interface BarberStats {
  todayAppointments: number
  weekAppointments: number
  monthEarnings: number
  completionRate: number
  avgRating: number
  totalClients: number
}
