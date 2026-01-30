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
