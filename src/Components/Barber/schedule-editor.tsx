"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, Coffee, Save, RotateCcw, Check } from "lucide-react"
import type { WorkSchedule } from "../Lib/types"

/* ─────────────────────────────
   Button local
───────────────────────────── */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline"
}

function Button({
  children,
  variant = "default",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-50"

  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline:
      "border border-border bg-transparent text-foreground hover:bg-secondary/40",
  }

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

/* ─────────────────────────────
   Switch local
───────────────────────────── */
function Switch({
  checked,
  onCheckedChange,
}: {
  checked: boolean
  onCheckedChange: (value: boolean) => void
}) {
  return (
    <button
      onClick={() => onCheckedChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
        checked ? "bg-primary" : "bg-muted"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  )
}

/* ───────────────────────────── */

interface ScheduleEditorProps {
  schedule: WorkSchedule[]
  onSave: (schedule: WorkSchedule[]) => void
}

const timeOptions = [
  "07:00","07:30","08:00","08:30","09:00","09:30","10:00","10:30",
  "11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30",
  "15:00","15:30","16:00","16:30","17:00","17:30","18:00","18:30",
  "19:00","19:30","20:00","20:30","21:00",
]

export function ScheduleEditor({
  schedule: initialSchedule,
  onSave,
}: ScheduleEditorProps) {
  const [schedule, setSchedule] = useState<WorkSchedule[]>(initialSchedule)
  const [hasChanges, setHasChanges] = useState(false)
  const [saved, setSaved] = useState(false)

  const updateDay = (dayIndex: number, updates: Partial<WorkSchedule>) => {
    setSchedule((prev) =>
      prev.map((d) =>
        d.dayIndex === dayIndex ? { ...d, ...updates } : d
      )
    )
    setHasChanges(true)
    setSaved(false)
  }

  const handleSave = () => {
    onSave(schedule)
    setHasChanges(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleReset = () => {
    setSchedule(initialSchedule)
    setHasChanges(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Mi Horario de Trabajo</h2>
          <p className="text-muted-foreground mt-1">
            Configura tus días y horas de disponibilidad
          </p>
        </div>

        <div className="flex items-center gap-3">
          <AnimatePresence>
            {hasChanges && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <Button variant="outline" onClick={handleReset}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Descartar
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          <Button
            onClick={handleSave}
            disabled={!hasChanges}
            className={saved ? "bg-emerald-600 hover:bg-emerald-600" : ""}
          >
            {saved ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Guardado
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Guardar cambios
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Schedule */}
      <div className="grid gap-4">
        {schedule
          .sort(
            (a, b) =>
              (a.dayIndex === 0 ? 7 : a.dayIndex) -
              (b.dayIndex === 0 ? 7 : b.dayIndex)
          )
          .map((day) => (
            <div
              key={day.day}
              className={`bg-card border rounded-xl p-5 ${
                day.enabled
                  ? "border-primary/30"
                  : "border-border opacity-60"
              }`}
            >
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Day toggle */}
                <div className="flex items-center gap-4 lg:w-48">
                  <Switch
                    checked={day.enabled}
                    onCheckedChange={(v) =>
                      updateDay(day.dayIndex, { enabled: v })
                    }
                  />
                  <span className="font-semibold text-lg">
                    {day.day}
                  </span>
                </div>

                {/* Times */}
                <AnimatePresence>
                  {day.enabled && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-wrap gap-4 flex-1"
                    >
                      <div className="flex items-center gap-2 bg-secondary/50 rounded-lg px-4 py-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <select
                          value={day.startTime}
                          onChange={(e) =>
                            updateDay(day.dayIndex, {
                              startTime: e.target.value,
                            })
                          }
                          className="bg-transparent text-sm"
                        >
                          {timeOptions.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                        <span>-</span>
                        <select
                          value={day.endTime}
                          onChange={(e) =>
                            updateDay(day.dayIndex, {
                              endTime: e.target.value,
                            })
                          }
                          className="bg-transparent text-sm"
                        >
                          {timeOptions.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                      </div>

                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={!!day.breakStart}
                          onChange={(e) =>
                            updateDay(day.dayIndex,
                              e.target.checked
                                ? { breakStart: "13:00", breakEnd: "14:00" }
                                : { breakStart: undefined, breakEnd: undefined }
                            )
                          }
                        />
                        <Coffee className="w-4 h-4" />
                        Descanso
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!day.enabled && (
                  <span className="text-muted-foreground text-sm">
                    Día libre
                  </span>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}
