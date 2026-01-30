"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Check } from "lucide-react"

interface ProgressStepsProps {
  currentStep: number
  onStepClick: (step: number) => void
}

const steps = [
  { num: 1, label: "Servicio" },
  { num: 2, label: "Barbero" },
  { num: 3, label: "Horario" },
  { num: 4, label: "Datos" }
]

export function ProgressSteps({ currentStep, onStepClick }: ProgressStepsProps) {
  return (
    <div className="flex items-center justify-center mb-14">
      {steps.map((step, idx) => (
        <div key={step.num} className="flex items-center">
          <div className="flex flex-col items-center">
            <motion.button
              onClick={() => step.num < currentStep && onStepClick(step.num)}
              disabled={step.num > currentStep}
              whileHover={step.num < currentStep ? { scale: 1.1 } : {}}
              whileTap={step.num < currentStep ? { scale: 0.95 } : {}}
              className={`relative w-12 h-12 rounded-full flex items-center justify-center font-medium transition-all duration-500 ${
                currentStep >= step.num
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-secondary text-muted-foreground"
              } ${step.num < currentStep ? "cursor-pointer" : ""} ${currentStep === step.num ? "ring-4 ring-primary/20" : ""}`}
            >
              <AnimatePresence mode="wait">
                {currentStep > step.num ? (
                  <motion.div
                    key="check"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <Check className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.span
                    key="number"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    {step.num}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
            <span className={`mt-2 text-xs font-medium transition-colors duration-300 ${
              currentStep >= step.num ? "text-foreground" : "text-muted-foreground"
            }`}>
              {step.label}
            </span>
          </div>
          {idx < 3 && (
            <div className="relative w-12 md:w-20 h-0.5 mx-1 md:mx-2 mb-6 bg-border overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-primary"
                initial={{ width: 0 }}
                animate={{ width: currentStep > step.num ? "100%" : "0%" }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
