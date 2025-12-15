"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Brain, Cloud, BarChart3 } from "lucide-react"

const projects = [
  {
    title: "Machine Learning Model Development",
    description: "Practical ML implementations during internship",
    icon: Brain,
    problem:
      "Applied machine learning techniques to structured datasets to understand model performance and data patterns.",
    approach:
      "Implemented foundational ML algorithms, conducted data preprocessing, feature engineering, and model evaluation.",
    badges: ["Python", "Machine Learning", "Data Analysis"],
    outcome: "Strengthened understanding of ML workflows and technical problem-solving in data science contexts.",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    title: "Cloud Platform Exploration",
    description: "Hands-on experience with AWS and OCI",
    icon: Cloud,
    problem: "Gaining practical knowledge of cloud infrastructure and data science platforms for scalable solutions.",
    approach:
      "Completed certifications and hands-on labs in Oracle Cloud Infrastructure Data Science and AWS fundamentals.",
    badges: ["AWS", "Oracle Cloud (OCI)", "Cloud Computing"],
    outcome: "Developed understanding of cloud-based data science workflows and infrastructure management.",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Data Analytics Initiatives",
    description: "SQL and Python-based analytical work",
    icon: BarChart3,
    problem: "Extracting insights from datasets to support decision-making processes.",
    approach: "Used SQL for data extraction and Python for analysis, visualization, and reporting.",
    badges: ["SQL", "Python", "Data Analytics"],
    outcome: "Enhanced proficiency in data manipulation, analytical reasoning, and communicating findings.",
    gradient: "from-green-500/20 to-emerald-500/20",
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="projects" ref={ref} className="relative px-6 py-32 border-t border-border overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full gradient-blur -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full gradient-blur -z-10" />

      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-sm font-mono text-primary uppercase tracking-wider mb-4"
        >
          Hands-on Work & Learning Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-3xl md:text-4xl font-bold mb-12 text-balance"
        >
          Building Skills Through Real Projects
        </motion.p>

        <div className="space-y-8">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
              >
                <Card className="relative overflow-hidden border-border bg-card/50 backdrop-blur-sm group">
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0`}
                    animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />

                  <CardHeader className="relative">
                    <div className="flex items-start gap-4">
                      <motion.div
                        animate={{
                          rotate: hoveredIndex === index ? 360 : 0,
                          scale: hoveredIndex === index ? 1.1 : 1,
                        }}
                        transition={{ duration: 0.6 }}
                        className={`p-4 rounded-xl bg-gradient-to-br ${project.gradient} border border-border`}
                      >
                        <Icon className="h-8 w-8 text-primary" />
                      </motion.div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl mb-2">{project.title}</CardTitle>
                        <CardDescription className="text-base">{project.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="relative space-y-6">
                    <div className="space-y-4">
                      <div>
                        <span className="font-semibold text-primary">Problem:</span>
                        <p className="text-foreground/90 leading-relaxed mt-1">{project.problem}</p>
                      </div>

                      <div>
                        <span className="font-semibold text-accent">Approach:</span>
                        <p className="text-foreground/90 leading-relaxed mt-1">{project.approach}</p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {project.badges.map((badge, badgeIndex) => (
                          <motion.div
                            key={badge}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: index * 0.2 + badgeIndex * 0.05 }}
                            whileHover={{ scale: 1.1 }}
                          >
                            <Badge variant="outline" className="text-sm px-3 py-1">
                              {badge}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>

                      <div>
                        <span className="font-semibold text-chart-2">Outcome:</span>
                        <p className="text-foreground/90 leading-relaxed mt-1">{project.outcome}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
