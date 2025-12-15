"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const paragraphs = [
    "I'm drawn to the intersection of data, technology, and problem-solving. My journey into analytics and machine learning stems from a genuine curiosity about how organizations can make better decisions through data.",
    "My experience spans structured consulting environments at McKinsey & Company and hands-on technical work through machine learning internships. I've learned to balance analytical rigor with practical execution, and I thrive in environments where precision and collaboration matter.",
    "I believe in continuous learning, disciplined execution, and building solutions that are both technically sound and aligned with real business needs. I'm particularly interested in the application of AI and cloud technologies to create scalable, data-driven systems.",
  ]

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
          About Me
        </motion.h2>

        <div className="space-y-8 text-lg leading-relaxed">
          {paragraphs.map((text, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="text-foreground/90 text-xl"
            >
              {text}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  )
}
