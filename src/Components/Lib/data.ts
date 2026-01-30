import { Calendar, Wallet, Users, Target } from "lucide-react"
import type { Service, Barber, Appointment, Stat, WeeklyData } from "./types"

// Client Services
export const services: Service[] = [
  { 
    id: 1, 
    name: "Corte Clasico", 
    duration: 30, 
    price: 25, 
    description: "Corte tradicional de precision con tijera y maquina profesional", 
    icon: "scissors" 
  },
  { 
    id: 2, 
    name: "Corte + Barba", 
    duration: 45, 
    price: 40, 
    description: "Combo completo: corte de cabello y perfilado de barba", 
    icon: "combo", 
    popular: true 
  },
  { 
    id: 3, 
    name: "Afeitado Premium", 
    duration: 30, 
    price: 30, 
    description: "Afeitado tradicional con navaja, toallas calientes y aceites", 
    icon: "razor" 
  },
  { 
    id: 4, 
    name: "Tratamiento Capilar", 
    duration: 45, 
    price: 35, 
    description: "Hidratacion profunda, masaje capilar y revitalizacion", 
    icon: "treatment" 
  },
  { 
    id: 5, 
    name: "Experiencia VIP", 
    duration: 90, 
    price: 85, 
    description: "La experiencia completa: corte, barba, tratamiento, bebida premium y mas", 
    icon: "vip", 
    premium: true 
  },
]

// Barbers for client booking
export const clientBarbers: Barber[] = [
  { 
    id: 1, 
    name: "Carlos Martinez", 
    specialty: "Master en Cortes Clasicos", 
    rating: 4.9, 
    experience: "8 anos", 
    clients: 1200 
  },
  { 
    id: 2, 
    name: "Miguel Rodriguez", 
    specialty: "Especialista en Barbas", 
    rating: 4.8, 
    experience: "6 anos", 
    clients: 950 
  },
  { 
    id: 3, 
    name: "Andres Lopez", 
    specialty: "Estilos Modernos & Fades", 
    rating: 4.7, 
    experience: "5 anos", 
    clients: 780 
  },
]

// Admin barbers with additional data
export const adminBarbers: Barber[] = [
  { 
    id: 1, 
    name: "Carlos Martinez", 
    specialty: "Cortes Clasicos",
    rating: 4.9, 
    experience: "8 anos",
    clients: 156,
    appointments: 8, 
    earnings: 385
  },
  { 
    id: 2, 
    name: "Miguel Rodriguez", 
    specialty: "Barbas y Afeitados",
    rating: 4.8, 
    experience: "6 anos",
    clients: 134,
    appointments: 6, 
    earnings: 270
  },
  { 
    id: 3, 
    name: "Andres Lopez", 
    specialty: "Estilos Modernos",
    rating: 4.7, 
    experience: "5 anos",
    clients: 98,
    appointments: 5, 
    earnings: 210
  },
]

// Time slots
export const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30", "18:00", "18:30"
]

export const unavailableSlots = ["10:30", "14:00", "16:30", "17:30"]

// Appointments
export const appointments: Appointment[] = [
  { id: 1, client: "Juan Garcia", service: "Corte + Barba", barber: "Carlos Martinez", date: "2026-01-28", time: "09:00", status: "confirmed", price: 40 },
  { id: 2, client: "Pedro Sanchez", service: "Corte Clasico", barber: "Miguel Rodriguez", date: "2026-01-28", time: "09:30", status: "pending", price: 25 },
  { id: 3, client: "Luis Fernandez", service: "Afeitado Premium", barber: "Andres Lopez", date: "2026-01-28", time: "10:00", status: "confirmed", price: 30 },
  { id: 4, client: "Diego Torres", service: "Experiencia VIP", barber: "Carlos Martinez", date: "2026-01-28", time: "11:00", status: "completed", price: 85 },
  { id: 5, client: "Roberto Diaz", service: "Tratamiento Capilar", barber: "Miguel Rodriguez", date: "2026-01-28", time: "14:00", status: "cancelled", price: 35 },
  { id: 6, client: "Alejandro Ruiz", service: "Corte Clasico", barber: "Andres Lopez", date: "2026-01-28", time: "15:00", status: "confirmed", price: 25 },
  { id: 7, client: "Fernando Moreno", service: "Corte + Barba", barber: "Carlos Martinez", date: "2026-01-28", time: "16:00", status: "pending", price: 40 },
  { id: 8, client: "Pablo Jimenez", service: "Corte Clasico", barber: "Miguel Rodriguez", date: "2026-01-29", time: "09:00", status: "confirmed", price: 25 },
]

// Stats
export const stats: Stat[] = [
  { label: "Citas Hoy", value: "12", change: "+3", trend: "up", icon: Calendar, color: "primary" },
  { label: "Ingresos Hoy", value: "$865", change: "+18%", trend: "up", icon: Wallet, color: "emerald" },
  { label: "Clientes Nuevos", value: "8", change: "+2", trend: "up", icon: Users, color: "blue" },
  { label: "Tasa Completado", value: "94%", change: "+2%", trend: "up", icon: Target, color: "amber" },
]

// Weekly data
export const weeklyData: WeeklyData[] = [
  { day: "Lun", appointments: 12, earnings: 380 },
  { day: "Mar", appointments: 15, earnings: 450 },
  { day: "Mie", appointments: 10, earnings: 320 },
  { day: "Jue", appointments: 18, earnings: 540 },
  { day: "Vie", appointments: 22, earnings: 680 },
  { day: "Sab", appointments: 25, earnings: 865 },
  { day: "Dom", appointments: 0, earnings: 0 },
]
