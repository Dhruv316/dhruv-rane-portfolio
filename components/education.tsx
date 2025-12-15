"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Calendar } from "lucide-react"

export function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const educationItems = [
    {
      institution: "Bharat College of Engineering",
      degree: "BE in Computer Science (AIML)",
      period: "Sept 2025 – May 2029",
      delay: 0.3,
    },
    {
      institution: "Indian Institute of Technology, Guwahati",
      degree: "Credit-Linked Program in Artificial Intelligence",
      period: "Apr 2025 – Apr 2026",
      delay: 0.5,
    },
  ]

  return (
    <section ref={ref} className="relative px-6 py-32 border-t border-border overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-chart-2/10 rounded-full gradient-blur -z-10" />

      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-sm font-mono text-primary uppercase tracking-wider mb-12"
        >
          Education
        </motion.h2>

        <div className="space-y-6">
          {educationItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative group"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative p-8 rounded-2xl border border-border bg-gradient-to-br from-card to-card/50 backdrop-blur-sm overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />

                <div className="relative flex items-start gap-6">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={isInView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ duration: 0.8, delay: item.delay }}
                    whileHover={{ rotate: 360 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-border flex-shrink-0"
                  >
                    <GraduationCap className="h-8 w-8 text-primary" />
                  </motion.div>

                  <div className="flex-1 space-y-3">
                    <div className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-2">
                      <div>
                        <motion.h3
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.6, delay: item.delay + 0.1 }}
                          className="text-2xl font-bold text-foreground"
                        >
                          {item.institution}
                        </motion.h3>
                        <motion.p
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.6, delay: item.delay + 0.2 }}
                          className="text-foreground/80 text-lg mt-1"
                        >
                          {item.degree}
                        </motion.p>
                      </div>

                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6, delay: item.delay + 0.3 }}
                        className="flex items-center gap-2 text-sm text-muted-foreground font-mono px-4 py-2 bg-muted rounded-full w-fit"
                      >
                        <Calendar className="h-4 w-4" />
                        <span>{item.period}</span>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
