"use client"

import { Award } from "lucide-react"
import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

const certifications = [
  "Oracle Cloud Infrastructure (OCI) Data Science Certification",
  "AWS Cloud Practitioner Essentials",
  "Data Science Certification",
  "Machine Learning I",
  "Introduction to Career Skills in Data Analytics",
]

export function Certifications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section ref={ref} className="relative px-6 py-32 border-t border-border overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full gradient-blur -z-10" />

      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-sm font-mono text-primary uppercase tracking-wider mb-12"
        >
          Certifications
        </motion.h2>

        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <motion.div
                animate={{
                  scale: hoveredIndex === index ? 1.05 : 1,
                  rotateY: hoveredIndex === index ? 5 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="relative flex items-start gap-4 p-6 rounded-xl border border-border bg-gradient-to-br from-card to-card/50 backdrop-blur-sm overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0"
                  animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />

                <motion.div
                  animate={{
                    rotate: hoveredIndex === index ? 360 : 0,
                  }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <Award className="h-6 w-6 text-primary flex-shrink-0" />
                </motion.div>

                <span className="relative text-foreground/90 leading-relaxed">{cert}</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
