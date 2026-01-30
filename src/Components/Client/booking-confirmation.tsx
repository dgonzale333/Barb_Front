"use client"

import { motion } from "framer-motion"
import { Check, Scissors, User, Calendar, Clock } from "lucide-react"
import type { Service, Barber } from "../Lib/types"

interface BookingConfirmationProps {
  service: Service | null
  barber: Barber | null
  date: string
  time: string
  onReset: () => void
}

export function BookingConfirmation({ 
  service, 
  barber, 
  date, 
  time, 
  onReset 
}: BookingConfirmationProps) {
  return (
    <motion.div 
      className="min-h-screen flex items-center justify-center px-4 py-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="max-w-md w-full text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="relative w-28 h-28 mx-auto mb-8"
        >
          <motion.div 
            className="absolute inset-0 bg-primary/20 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <div className="absolute inset-3 bg-card rounded-full flex items-center justify-center border-2 border-primary/30">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
            >
              <Check className="w-12 h-12 text-primary" />
            </motion.div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-4xl font-serif text-foreground mb-3">
            Reserva Confirmada
          </h2>
          <p className="text-muted-foreground mb-10 text-lg">
            Te esperamos en Elite Barbershop
          </p>
        </motion.div>

        <motion.div 
          className="bg-card border border-border rounded-2xl p-8 text-left mb-8 shadow-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
              <Scissors className="w-7 h-7 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Servicio reservado</p>
              <p className="text-xl font-semibold text-foreground">{service?.name}</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {[
              { icon: User, label: "Barbero", value: barber?.name },
              { icon: Calendar, label: "Fecha", value: date },
              { icon: Clock, label: "Hora", value: time },
            ].map((item, idx) => (
              <motion.div 
                key={item.label}
                className="flex items-center justify-between py-3 border-b border-border/50 last:border-0"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + idx * 0.1 }}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-primary/70" />
                  <span className="text-muted-foreground">{item.label}</span>
                </div>
                <span className="text-foreground font-medium">{item.value}</span>
              </motion.div>
            ))}
            <motion.div 
              className="flex items-center justify-between pt-4 mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <span className="text-foreground font-semibold text-lg">Total a pagar</span>
              <span className="text-4xl font-bold text-gold-gradient">${service?.price}</span>
            </motion.div>
          </div>
        </motion.div>

        <motion.button
          onClick={onReset}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
        >
          Hacer Nueva Reserva
        </motion.button>
      </div>
    </motion.div>
  )
}
