"use client"

import { useState, useEffect } from "react"

interface Indicator360Props {
  className?: string
  size?: "sm" | "md" | "lg"
  animated?: boolean
  showText?: boolean
}

export function Indicator360({ 
  className = "", 
  size = "md", 
  animated = true,
  showText = true 
}: Indicator360Props) {
  const [isHovered, setIsHovered] = useState(false)
  
  const sizeClasses = {
    sm: "text-xs",
    md: "text-sm", 
    lg: "text-base"
  }

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5"
  }

  return (
    <div 
      className={`inline-flex items-center gap-1 px-2 py-1 bg-black/70 text-white rounded-full backdrop-blur-sm transition-all duration-300 ${sizeClasses[size]} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Left Arrow */}
      <span 
        className={`transition-transform duration-300 ${animated && isHovered ? 'animate-bounce' : ''}`}
        style={{ animationDelay: '0ms' }}
      >
        ←
      </span>
      
      {/* 360° Text */}
      {showText && (
        <span className="font-semibold">
          360°
        </span>
      )}
      
      {/* Right Arrow */}
      <span 
        className={`transition-transform duration-300 ${animated && isHovered ? 'animate-bounce' : ''}`}
        style={{ animationDelay: '150ms' }}
      >
        →
      </span>
    </div>
  )
}

// Floating indicator for cards
export function Floating360Indicator({ 
  className = "",
  position = "top-left" 
}: { 
  className?: string
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right"
}) {
  const positionClasses = {
    "top-left": "top-2 left-2",
    "top-right": "top-2 right-2", 
    "bottom-left": "bottom-2 left-2",
    "bottom-right": "bottom-2 right-2"
  }

  return (
    <div className={`absolute ${positionClasses[position]} z-10 ${className}`}>
      <Indicator360 animated={true} showText={true} />
    </div>
  )
}

// Animated pulse indicator
export function Pulse360Indicator({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping"></div>
      <div className="relative bg-blue-500/80 text-white px-3 py-1 rounded-full text-sm font-semibold">
        <span className="animate-pulse">← 360° →</span>
      </div>
    </div>
  )
}

// Interactive hover indicator
export function Interactive360Indicator({ 
  children, 
  className = "",
  showOnHover = true 
}: { 
  children: React.ReactNode
  className?: string
  showOnHover?: boolean 
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div 
      className={`relative group ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      
      {/* Show indicator on hover */}
      {showOnHover && isHovered && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
          <div className="bg-black/80 text-white px-4 py-2 rounded-lg text-sm font-semibold backdrop-blur-sm animate-pulse">
            <span className="flex items-center gap-2">
              <span className="animate-bounce">←</span>
              <span>Click to view 360°</span>
              <span className="animate-bounce" style={{ animationDelay: '150ms' }}>→</span>
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

// Badge indicator for content cards
export function Badge360Indicator({ 
  className = "",
  variant = "default" 
}: { 
  className?: string
  variant?: "default" | "premium" | "new"
}) {
  const variants = {
    default: "bg-blue-500/90 text-white",
    premium: "bg-gradient-to-r from-yellow-400 to-orange-500 text-white",
    new: "bg-green-500/90 text-white"
  }

  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}>
      <span className="animate-pulse">←</span>
      <span>360°</span>
      <span className="animate-pulse" style={{ animationDelay: '150ms' }}>→</span>
    </div>
  )
}
