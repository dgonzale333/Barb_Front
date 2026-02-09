"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  User,
  Mail,
  Phone,
  Calendar,
  Wallet,
  Star,
  Heart,
  ChevronDown,
  MessageSquare,
  History,
  SortAsc,
  SortDesc,
} from "lucide-react"
import type { Client } from "../Lib/types"

/* ─────────────────────────────
   Button local (sin imports)
───────────────────────────── */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline"
  size?: "sm" | "md"
}

function Button({
  children,
  variant = "default",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50"

  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline:
      "border border-border bg-transparent text-foreground hover:bg-secondary/40",
  }

  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2 text-sm",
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

/* ───────────────────────────── */

interface ClientsManagerProps {
  clients: Client[]
}

type SortField = "name" | "totalVisits" | "lastVisit" | "totalSpent"
type SortDirection = "asc" | "desc"

export function ClientsManager({ clients: initialClients }: ClientsManagerProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortField, setSortField] = useState<SortField>("lastVisit")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")
  const [expandedClient, setExpandedClient] = useState<number | null>(null)

  const filteredClients = initialClients
    .filter(
      (client) =>
        client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.phone.includes(searchQuery)
    )
    .sort((a, b) => {
      const modifier = sortDirection === "asc" ? 1 : -1
      switch (sortField) {
        case "name":
          return a.name.localeCompare(b.name) * modifier
        case "totalVisits":
          return (a.totalVisits - b.totalVisits) * modifier
        case "lastVisit":
          return a.lastVisit.localeCompare(b.lastVisit) * modifier
        case "totalSpent":
          return (a.totalSpent - b.totalSpent) * modifier
        default:
          return 0
      }
    })

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"))
    } else {
      setSortField(field)
      setSortDirection("desc")
    }
  }

  const totalRevenue = initialClients.reduce(
    (sum, c) => sum + c.totalSpent,
    0
  )
  const avgVisits = Math.round(
    initialClients.reduce((sum, c) => sum + c.totalVisits, 0) /
      initialClients.length
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Mis Clientes</h2>
          <p className="text-muted-foreground mt-1">
            Base de datos de clientes y su historial
          </p>
        </div>

        <div className="relative max-w-sm w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar por nombre, email o teléfono..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-card border border-border rounded-xl"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={<User />} label="Total clientes" value={initialClients.length} />
        <Stat icon={<Wallet />} label="Ingresos" value={`$${totalRevenue}`} />
        <Stat icon={<History />} label="Visitas promedio" value={avgVisits} />
        <Stat
          icon={<Star />}
          label="Cliente top"
          value={initialClients.reduce((a, b) =>
            b.totalSpent > a.totalSpent ? b : a
          ).name}
        />
      </div>

      {/* Orden */}
      <div className="flex items-center gap-2 overflow-x-auto">
        {[
          { field: "lastVisit", label: "Última visita" },
          { field: "totalVisits", label: "Visitas" },
          { field: "totalSpent", label: "Gastado" },
          { field: "name", label: "Nombre" },
        ].map((o) => (
          <button
            key={o.field}
            onClick={() => toggleSort(o.field as SortField)}
            className={`px-3 py-2 rounded-lg text-sm flex items-center gap-2 ${
              sortField === o.field
                ? "bg-primary text-primary-foreground"
                : "border border-border"
            }`}
          >
            {o.label}
            {sortField === o.field &&
              (sortDirection === "asc" ? (
                <SortAsc size={14} />
              ) : (
                <SortDesc size={14} />
              ))}
          </button>
        ))}
      </div>

      {/* Lista */}
      <div className="space-y-3">
        <AnimatePresence>
          {filteredClients.map((client) => (
            <motion.div
              key={client.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-card border border-border rounded-xl"
            >
              <div
                className="p-4 cursor-pointer"
                onClick={() =>
                  setExpandedClient(
                    expandedClient === client.id ? null : client.id
                  )
                }
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{client.name}</p>
                  <ChevronDown
                    className={`transition-transform ${
                      expandedClient === client.id ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </div>

              {expandedClient === client.id && (
                <div className="p-4 border-t border-border space-y-4">
                  <p className="text-sm">{client.email}</p>
                  <div className="flex gap-2">
                    <Button size="sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      Agendar
                    </Button>
                    <Button size="sm" variant="outline">
                      <Phone className="w-4 h-4 mr-2" />
                      Llamar
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ──────────── */
function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: React.ReactNode
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center gap-3 mb-2">
        {icon}
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <p className="text-xl font-bold">{value}</p>
    </div>
  )
}
