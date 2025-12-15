"use client"

import { Badge } from "@/components/ui/badge"
import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Code2, Database, Cloud, Users } from "lucide-react"

const skillCategories = [
  {
    category: "Programming & Data",
    skills: ["Python", "SQL"],
    icon: Code2,
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    category: "Data & ML",
    skills: ["Data Analytics", "Machine Learning", "Data Science"],
    icon: Database,
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    category: "Cloud Platforms",
    skills: ["AWS", "Oracle Cloud Infrastructure (OCI)"],
    icon: Cloud,
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    category: "Professional Skills",
    skills: ["Problem Solving", "Critical Thinking", "Team Collaboration"],
    icon: Users,
    color: "from-orange-500/20 to-red-500/20",
  },
]

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section ref={ref} className="relative px-6 py-32 border-t border-border overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full gradient-blur -z-10" />

      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-sm font-mono text-primary uppercase tracking-wider mb-12"
        >
          Core Skills
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                onHoverStart={() => setHoveredIndex(categoryIndex)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="relative group"
              >
                <motion.div
                  animate={{
                    scale: hoveredIndex === categoryIndex ? 1.02 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className={`relative p-6 rounded-xl border border-border bg-gradient-to-br ${category.color} backdrop-blur-sm overflow-hidden`}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0"
                    animate={{
                      opacity: hoveredIndex === categoryIndex ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  <div className="relative space-y-4">
                    <div className="flex items-center gap-3">
                      <motion.div
                        animate={{
                          rotate: hoveredIndex === categoryIndex ? 360 : 0,
                        }}
                        transition={{ duration: 0.6 }}
                      >
                        <Icon className="h-6 w-6 text-primary" />
                      </motion.div>
                      <h3 className="font-semibold text-foreground text-lg">{category.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{
                            duration: 0.3,
                            delay: categoryIndex * 0.1 + skillIndex * 0.05,
                          }}
                          whileHover={{ scale: 1.1 }}
                        >
                          <Badge variant="secondary" className="text-sm px-3 py-1.5">
                            {skill}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
