"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function ScrollProgress({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      if (scrollHeight > 0) {
        setProgress(window.scrollY / scrollHeight)
      } else {
        setProgress(0)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll)
    
    // Initial calculation
    handleScroll()
    
    // Re-calculate after a delay to account for hydration and dynamic content rendering (like the loading screen disappearing)
    const timeoutId = setTimeout(handleScroll, 500)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
      clearTimeout(timeoutId)
    }
  }, [])

  return (
    <div
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-primary transition-transform duration-200 ease-out",
        className
      )}
      style={{
        transform: `scaleX(${progress})`,
      }}
      {...props}
    />
  )
}
