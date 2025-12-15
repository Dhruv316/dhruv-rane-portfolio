"use client"

import type { ReactNode } from "react"

interface SectionWrapperProps {
  children: ReactNode
  id?: string
}

export function SectionWrapper({ children, id }: SectionWrapperProps) {
  return (
    <div id={id} className="scroll-mt-20">
      {children}
    </div>
  )
}
