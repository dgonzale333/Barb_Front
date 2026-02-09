"use client"

import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Clock, Mail, Phone, User } from "lucide-react"
//import { fadeInUp, staggerContainer } from "@/lib/barbershop/animations"
import { ServiceCard } from "./service-card"
import { BarberCard } from "./barber-card"
import type { Service, Barber, DateOption, ClientInfo } from "../Lib/types"

interface BookingStepsProps {
  step: number
  services: Service[]
  barbers: Barber[]
  dates: DateOption[]
  timeSlots: string[]
  unavailableSlots: string[]
  selectedService: Service | null
  selectedBarber: Barber | null
  selectedDate: string
  selectedTime: string
  clientInfo: ClientInfo
  onSelectService: (service: Service) => void
  onSelectBarber: (barber: Barber) => void
  onSelectDate: (date: string) => void
  onSelectTime: (time: string) => void
  onClientInfoChange: (info: ClientInfo) => void
  onNextStep: () => void
  onPrevStep: () => void
  onSubmit: () => void
}

export function BookingSteps({
  step,
  services,
  barbers,
  dates,
  timeSlots,
  unavailableSlots,
  selectedService,
  selectedBarber,
  selectedDate,
  selectedTime,
  clientInfo,
  onSelectService,
  onSelectBarber,
  onSelectDate,
  onSelectTime,
  onClientInfoChange,
  onNextStep,
  onPrevStep,
  onSubmit,
}: BookingStepsProps) {
  const canProceed = () => {
    switch (step) {
      case 1: return !!selectedService
      case 2: return !!selectedBarber
      case 3: return !!selectedDate && !!selectedTime
      case 4: return clientInfo.name && clientInfo.phone && clientInfo.email
      default: return false
    }
  }

  return (
    <AnimatePresence mode="wait">
      {step === 1 && (
        <motion.div
          key="step1"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-3">
              Selecciona tu Servicio
            </h2>
            <p className="text-muted-foreground">Elige entre nuestros servicios premium</p>
          </div>
          <motion.div 
            className="space-y-4 max-w-2xl mx-auto"
            //variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                isSelected={selectedService?.id === service.id}
                onSelect={() => onSelectService(service)}
                index={index}
              />
            ))}
          </motion.div>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div
          key="step2"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-3">
              Elige tu Barbero
            </h2>
            <p className="text-muted-foreground">Profesionales con anos de experiencia</p>
          </div>
          <motion.div 
            className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
            //variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {barbers.map((barber, index) => (
              <BarberCard
                key={barber.id}
                barber={barber}
                isSelected={selectedBarber?.id === barber.id}
                onSelect={() => onSelectBarber(barber)}
                index={index}
              />
            ))}
          </motion.div>
        </motion.div>
      )}

      {step === 3 && (
        <motion.div
          key="step3"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-3">
              Fecha y Hora
            </h2>
            <p className="text-muted-foreground">Selecciona el mejor momento para ti</p>
          </div>
          
          {/* Date Selection */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Clock className="w-4 h-4 text-primary" />
              </span>
              Selecciona una fecha
            </h3>
            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
              {dates.map((date, idx) => (
                <motion.button
                  key={date.value}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => !date.isSunday && onSelectDate(date.value)}
                  disabled={date.isSunday}
                  whileHover={!date.isSunday ? { scale: 1.05, y: -2 } : {}}
                  whileTap={!date.isSunday ? { scale: 0.95 } : {}}
                  className={`relative flex-shrink-0 w-20 py-4 rounded-2xl text-center transition-all duration-300 ${
                    date.isSunday
                      ? "bg-secondary/30 text-muted-foreground/50 cursor-not-allowed"
                      : selectedDate === date.value
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                        : "bg-card border border-border hover:border-primary/50"
                  }`}
                >
                  {date.isToday && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-primary text-primary-foreground text-[10px] font-semibold rounded-full">
                      Hoy
                    </span>
                  )}
                  <span className="text-xs uppercase opacity-70">{date.dayName}</span>
                  <span className="block text-2xl font-bold mt-1">{date.dayNum}</span>
                  <span className="text-xs opacity-70">{date.month}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Time Selection */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Clock className="w-4 h-4 text-primary" />
              </span>
              Selecciona una hora
            </h3>
            <motion.div 
              className="grid grid-cols-4 md:grid-cols-6 gap-3"
             // variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {timeSlots.map((time, idx) => {
                const isUnavailable = unavailableSlots.includes(time)
                return (
                  <motion.button
                    key={time}
                    //variants={fadeInUp}
                    custom={idx}
                    onClick={() => !isUnavailable && onSelectTime(time)}
                    disabled={isUnavailable}
                    whileHover={!isUnavailable ? { scale: 1.05 } : {}}
                    whileTap={!isUnavailable ? { scale: 0.95 } : {}}
                    className={`py-3 rounded-xl font-medium transition-all duration-300 ${
                      isUnavailable
                        ? "bg-secondary/30 text-muted-foreground/50 cursor-not-allowed line-through"
                        : selectedTime === time
                          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                          : "bg-card border border-border hover:border-primary/50"
                    }`}
                  >
                    {time}
                  </motion.button>
                )
              })}
            </motion.div>
          </div>
        </motion.div>
      )}

      {step === 4 && (
        <motion.div
          key="step4"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="max-w-xl mx-auto"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-3">
              Tus Datos
            </h2>
            <p className="text-muted-foreground">Para confirmar tu reserva</p>
          </div>
          
          <motion.div 
            className="space-y-5"
            //variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {[
              { icon: User, label: "Nombre completo", type: "text", key: "name", placeholder: "Tu nombre" },
              { icon: Phone, label: "Telefono", type: "tel", key: "phone", placeholder: "+57 600 000 000" },
              { icon: Mail, label: "Email", type: "email", key: "email", placeholder: "tu@email.com" },
            ].map((field, idx) => (
              <motion.div key={field.key}  custom={idx}>
                <label className="block text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                  <field.icon className="w-4 h-4 text-primary" />
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={clientInfo[field.key as keyof ClientInfo]}
                  onChange={(e) => onClientInfoChange({ ...clientInfo, [field.key]: e.target.value })}
                  className="w-full px-5 py-4 bg-card border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Summary */}
          <motion.div 
            className="mt-8 p-6 bg-secondary/30 rounded-2xl border border-border"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold text-foreground mb-4">Resumen de tu reserva</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Servicio</span>
                <span className="text-foreground font-medium">{selectedService?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Barbero</span>
                <span className="text-foreground font-medium">{selectedBarber?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fecha y hora</span>
                <span className="text-foreground font-medium">{selectedDate} - {selectedTime}</span>
              </div>
              <div className="flex justify-between pt-3 mt-3 border-t border-border">
                <span className="text-foreground font-semibold">Total</span>
                <span className="text-2xl font-bold text-gold-gradient">${selectedService?.price}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Navigation Buttons */}
      <motion.div 
        className="flex items-center justify-between mt-12 max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {step > 1 ? (
          <motion.button
            onClick={onPrevStep}
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-6 py-3 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Atras
          </motion.button>
        ) : (
          <div />
        )}
        
        <motion.button
          onClick={step === 4 ? onSubmit : onNextStep}
          disabled={!canProceed()}
          whileHover={canProceed() ? { scale: 1.02, x: 4 } : {}}
          whileTap={canProceed() ? { scale: 0.98 } : {}}
          className={`flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
            canProceed()
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl"
              : "bg-secondary text-muted-foreground cursor-not-allowed"
          }`}
        >
          {step === 4 ? "Confirmar Reserva" : "Continuar"}
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </AnimatePresence>
  )
}
