"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Sparkles, Globe } from "lucide-react"

const infoItems = [
  {
    icon: Globe,
    text: "Experience working with international organizations",
  },
  {
    icon: Sparkles,
    text: "Strong interest in AI-driven and cloud-based business solutions",
  },
]

export function AdditionalInfo() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative px-6 py-32 border-t border-border overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full gradient-blur -z-10" />

      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-sm font-mono text-primary uppercase tracking-wider mb-12"
        >
          Additional Information
        </motion.h2>

        <div className="space-y-6">
          {infoItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ x: 10 }}
                className="relative group"
              >
                <div className="flex items-start gap-4 p-6 rounded-xl border border-border bg-gradient-to-br from-card to-card/50 backdrop-blur-sm overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />

                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="relative"
                  >
                    <Icon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  </motion.div>

                  <span className="relative text-foreground/90 leading-relaxed text-lg">{item.text}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
