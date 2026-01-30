"use client"

import { motion } from "framer-motion"
import { Scissors, MapPin, Clock, Star } from "lucide-react"

export function HeroSection() {
  return (
    <header className="relative h-[55vh] min-h-[450px] flex items-center justify-center overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />
      <motion.div 
        className="absolute inset-0 bg-cover bg-center"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop')`,
        }}
      />
      <div className="relative z-20 text-center px-4">
        <motion.div 
          className="flex items-center justify-center gap-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Scissors className="w-8 h-8 text-primary" />
          </motion.div>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
        </motion.div>
        <motion.h1 
          className="text-5xl md:text-7xl font-serif text-foreground mb-4 tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <span className="text-gold-gradient">Elite</span> Barbershop
        </motion.h1>
        <motion.p 
          className="text-xl md:text-2xl text-muted-foreground max-w-xl mx-auto mb-8 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Donde el estilo se encuentra con la tradicion
        </motion.p>
        <motion.div 
          className="flex flex-wrap items-center justify-center gap-4 text-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <span className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">Armenia - Quindío</span>
          </span>
          <span className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">9:00 AM - 9:00 PM</span>
          </span>
          <span className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="text-muted-foreground">4.9 Rating</span>
          </span>
        </motion.div>
      </div>
    </header>
  )
}
