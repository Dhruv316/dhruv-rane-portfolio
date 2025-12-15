"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Briefcase } from "lucide-react"

const experiences = [
  {
    company: "McKinsey & Company",
    role: "Trainee",
    period: "Oct 2025 – Dec 2025",
    responsibilities: [
      "Exposure to data-driven problem-solving in a global consulting environment",
      "Supported analytical and research tasks aligned with business strategy initiatives",
      "Collaborated with cross-functional teams, demonstrating adaptability and professional discipline",
    ],
  },
  {
    company: "Prodigy InfoTech",
    role: "Machine Learning Intern",
    period: "Oct 2025 – Nov 2025",
    responsibilities: [
      "Worked on machine learning concepts and practical implementations",
      "Applied foundational ML techniques to structured datasets",
      "Strengthened skills in data analysis, model understanding, and technical problem-solving",
    ],
  },
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative px-6 py-32 border-t border-border overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-chart-2/10 rounded-full gradient-blur -z-10" />

      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-sm font-mono text-primary uppercase tracking-wider mb-12"
        >
          Experience
        </motion.h2>

        <div className="relative space-y-16">
          {/* Animated timeline line */}
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: "100%" } : {}}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="absolute left-0 top-0 w-0.5 bg-gradient-to-b from-primary via-accent to-transparent"
          />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              className="relative pl-12"
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.3 + 0.2 }}
                className="absolute left-0 top-0 -translate-x-[7px]"
              >
                <div className="w-4 h-4 rounded-full bg-primary border-4 border-background" />
              </motion.div>

              {/* Company icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={isInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.3 + 0.3 }}
                className="absolute left-8 top-0"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-border flex items-center justify-center backdrop-blur-sm">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
              </motion.div>

              <div className="pl-16 space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-2">
                  <div>
                    <motion.h3
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: index * 0.3 + 0.4 }}
                      className="text-2xl font-bold text-foreground"
                    >
                      {exp.role}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: index * 0.3 + 0.5 }}
                      className="text-foreground/80 text-lg"
                    >
                      {exp.company}
                    </motion.p>
                  </div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: index * 0.3 + 0.6 }}
                    className="text-sm text-muted-foreground font-mono px-3 py-1 bg-muted rounded-full w-fit"
                  >
                    {exp.period}
                  </motion.p>
                </div>

                <motion.ul
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: index * 0.3 + 0.7 }}
                  className="space-y-3 text-foreground/90 leading-relaxed"
                >
                  {exp.responsibilities.map((responsibility, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: index * 0.3 + 0.8 + idx * 0.1 }}
                      className="flex gap-3"
                    >
                      <span className="text-primary mt-2">•</span>
                      <span>{responsibility}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
