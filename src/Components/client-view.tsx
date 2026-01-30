"use client"

import { useState, useMemo } from "react"
import { services, clientBarbers, timeSlots, unavailableSlots } from "./Lib/data"
import type { Service, Barber, DateOption, ClientInfo } from "./Lib/types"

// Components
import { HeroSection } from "./Client/hero-section"
import { ProgressSteps } from "./Client/progress-steps"
import { BookingSteps } from "./Client/booking-steps"
import { BookingConfirmation } from "./Client/booking-confirmation"

export default function ClientView() {
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null)
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [clientInfo, setClientInfo] = useState<ClientInfo>({ name: "", phone: "", email: "" })
  const [bookingComplete, setBookingComplete] = useState(false)

  // Generate dates for the next 14 days
  const dates = useMemo<DateOption[]>(() => {
    const result: DateOption[] = []
    const today = new Date()
    for (let i = 0; i < 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      const dayName = date.toLocaleDateString('es-ES', { weekday: 'short' })
      result.push({
        value: date.toISOString().split('T')[0],
        dayName: dayName.charAt(0).toUpperCase() + dayName.slice(1),
        dayNum: date.getDate(),
        month: date.toLocaleDateString('es-ES', { month: 'short' }),
        isToday: i === 0,
        isSunday: date.getDay() === 0
      })
    }
    return result
  }, [])

  const handleSelectService = (service: Service) => {
    setSelectedService(service)
    setStep(2)
  }

  const handleSelectBarber = (barber: Barber) => {
    setSelectedBarber(barber)
    setStep(3)
  }

  const handleNextStep = () => {
    if (step < 4) setStep(step + 1)
  }

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = () => {
    setBookingComplete(true)
  }

  const resetBooking = () => {
    setBookingComplete(false)
    setStep(1)
    setSelectedService(null)
    setSelectedBarber(null)
    setSelectedDate("")
    setSelectedTime("")
    setClientInfo({ name: "", phone: "", email: "" })
  }

  if (bookingComplete) {
    return (
      <BookingConfirmation
        service={selectedService}
        barber={selectedBarber}
        date={selectedDate}
        time={selectedTime}
        onReset={resetBooking}
      />
    )
  }

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      {/* Booking Section */}
      <main className="max-w-5xl mx-auto px-4 py-16">
        <ProgressSteps currentStep={step} onStepClick={setStep} />
        
        <BookingSteps
          step={step}
          services={services}
          barbers={clientBarbers}
          dates={dates}
          timeSlots={timeSlots}
          unavailableSlots={unavailableSlots}
          selectedService={selectedService}
          selectedBarber={selectedBarber}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          clientInfo={clientInfo}
          onSelectService={handleSelectService}
          onSelectBarber={handleSelectBarber}
          onSelectDate={setSelectedDate}
          onSelectTime={setSelectedTime}
          onClientInfoChange={setClientInfo}
          onNextStep={handleNextStep}
          onPrevStep={handlePrevStep}
          onSubmit={handleSubmit}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-12 mt-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            Elite Barbershop - Lunes a Sabado, 9:00 - 19:00
          </p>
        </div>
      </footer>
    </div>
  )
}
