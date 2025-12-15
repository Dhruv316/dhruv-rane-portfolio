"use client"

import { Mail, Linkedin, Github, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    href: "mailto:dhruvrane88306@gmail.com",
    color: "from-red-500/20 to-orange-500/20",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/dhruv-rane",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/dhruvrane",
    color: "from-purple-500/20 to-pink-500/20",
  },
]

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section ref={ref} className="relative px-6 py-32 border-t border-border overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary/20 via-accent/20 to-chart-2/20 rounded-full gradient-blur -z-10" />

      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-sm font-mono text-primary uppercase tracking-wider mb-8"
        >
          Get In Touch
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h3 className="text-4xl md:text-5xl font-bold text-balance">Let's Connect</h3>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed max-w-2xl">
              I'm open to opportunities in Data Analytics, Data Science, and AI/ML roles. Feel free to reach out through
              any of these channels.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3 pt-4">
            {contactMethods.map((method, index) => {
              const Icon = method.icon
              return (
                <motion.div
                  key={method.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                >
                  <motion.div whileHover={{ y: -5 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outline"
                      size="lg"
                      asChild
                      className={`relative w-full h-auto p-6 overflow-hidden border-border bg-gradient-to-br ${method.color} backdrop-blur-sm group`}
                    >
                      <a
                        href={method.href}
                        target={method.label !== "Email" ? "_blank" : undefined}
                        rel={method.label !== "Email" ? "noopener noreferrer" : undefined}
                        className="flex flex-col items-center gap-3"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0"
                          animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                          transition={{ duration: 0.3 }}
                        />

                        <motion.div
                          animate={{
                            rotate: hoveredIndex === index ? 360 : 0,
                            scale: hoveredIndex === index ? 1.2 : 1,
                          }}
                          transition={{ duration: 0.6 }}
                          className="relative"
                        >
                          <Icon className="h-8 w-8 text-primary" />
                        </motion.div>

                        <span className="relative font-semibold text-foreground">{method.label}</span>
                      </a>
                    </Button>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="pt-8 text-center"
          >
            <p className="text-muted-foreground flex items-center justify-center gap-2">
              <Send className="h-4 w-4" />
              <span>Looking forward to hearing from you</span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
