"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, FileDown, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const firstName = "Dhruv"
  const lastName = "Rane"

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Animated gradient orbs with mouse parallax */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full gradient-blur"
        animate={{
          x: mousePosition.x * 0.02,
          y: mousePosition.y * 0.02,
          scale: [1, 1.2, 1],
        }}
        transition={{ scale: { duration: 8, repeat: Number.POSITIVE_INFINITY } }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full gradient-blur"
        animate={{
          x: mousePosition.x * -0.03,
          y: mousePosition.y * -0.03,
          scale: [1, 1.3, 1],
        }}
        transition={{ scale: { duration: 10, repeat: Number.POSITIVE_INFINITY, delay: 1 } }}
      />
      <motion.div
        className="absolute top-1/2 right-1/3 w-72 h-72 bg-chart-2/20 rounded-full gradient-blur"
        animate={{
          x: mousePosition.x * 0.015,
          y: mousePosition.y * 0.015,
          scale: [1, 1.1, 1],
        }}
        transition={{ scale: { duration: 7, repeat: Number.POSITIVE_INFINITY, delay: 2 } }}
      />

      <div className="max-w-4xl w-full space-y-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <div className="overflow-hidden">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight text-balance leading-[0.9]">
              <motion.span className="inline-block">
                {firstName.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>{" "}
              <motion.span className="inline-block bg-gradient-to-r from-primary via-accent to-chart-2 bg-clip-text text-transparent">
                {lastName.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: (firstName.length + index) * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>
            </h1>
          </div>

          {/* Role with sparkle icon */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex items-center gap-3"
          >
            <Sparkles className="h-6 w-6 text-primary animate-pulse" />
            <p className="text-xl md:text-3xl text-muted-foreground font-mono">
              Data Analyst · Aspiring Data Scientist
            </p>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="text-lg md:text-xl text-foreground/80 max-w-2xl text-pretty"
          >
            Building data-driven solutions using <span className="text-primary font-semibold">Python</span>,{" "}
            <span className="text-accent font-semibold">SQL</span>,{" "}
            <span className="text-chart-2 font-semibold">Machine Learning</span>, and{" "}
            <span className="text-chart-3 font-semibold">Cloud platforms</span>.
          </motion.p>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="space-y-4 text-foreground/90 leading-relaxed max-w-3xl text-lg"
        >
          <p className="text-pretty">
            Early-career data professional with certifications in{" "}
            <span className="text-foreground font-medium">Oracle Cloud Infrastructure Data Science</span> and{" "}
            <span className="text-foreground font-medium">AWS fundamentals</span>. Experienced in analytical
            problem-solving through consulting exposure and machine learning internships, with a strong interest in
            AI-driven and cloud-based business solutions.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.8 }}
          className="flex flex-wrap gap-4 pt-4"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="relative overflow-hidden group text-base px-8 py-6"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              <span className="relative z-10">View Projects</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/50 to-accent/50"
                initial={{ x: "-100%" }}
                whileHover={{ x: "0%" }}
                transition={{ duration: 0.3 }}
              />
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button size="lg" variant="outline" className="text-base px-8 py-6 bg-transparent" asChild>
              <a href="/resume.pdf" download>
                Download Résumé
                <FileDown className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-sm font-mono">Scroll to explore</span>
            <ArrowDown className="h-5 w-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
