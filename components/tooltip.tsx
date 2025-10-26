"use client"

import { useState, ReactNode } from "react"
import { HelpCircle, Info, AlertTriangle, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface TooltipProps {
  content: ReactNode
  children: ReactNode
  side?: "top" | "bottom" | "left" | "right"
  variant?: "default" | "info" | "warning" | "success"
  className?: string
  delayDuration?: number
}

export function Tooltip({ 
  content, 
  children, 
  side = "top", 
  variant = "default",
  className,
  delayDuration = 300
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false)

  const getVariantStyles = () => {
    switch (variant) {
      case "info":
        return "bg-blue-50 border-blue-200 text-blue-900"
      case "warning":
        return "bg-yellow-50 border-yellow-200 text-yellow-900"
      case "success":
        return "bg-green-50 border-green-200 text-green-900"
      default:
        return "bg-gray-900 border-gray-700 text-white"
    }
  }

  const getSideStyles = () => {
    switch (side) {
      case "top":
        return "bottom-full left-1/2 transform -translate-x-1/2 mb-2"
      case "bottom":
        return "top-full left-1/2 transform -translate-x-1/2 mt-2"
      case "left":
        return "right-full top-1/2 transform -translate-y-1/2 mr-2"
      case "right":
        return "left-full top-1/2 transform -translate-y-1/2 ml-2"
    }
  }

  const getArrowStyles = () => {
    switch (side) {
      case "top":
        return "top-full left-1/2 transform -translate-x-1/2 border-l-transparent border-r-transparent border-b-transparent"
      case "bottom":
        return "bottom-full left-1/2 transform -translate-x-1/2 border-l-transparent border-r-transparent border-t-transparent"
      case "left":
        return "left-full top-1/2 transform -translate-y-1/2 border-t-transparent border-b-transparent border-r-transparent"
      case "right":
        return "right-full top-1/2 transform -translate-y-1/2 border-t-transparent border-b-transparent border-l-transparent"
    }
  }

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      
      {isVisible && (
        <div
          className={cn(
            "absolute z-50 px-3 py-2 text-sm rounded-lg border shadow-lg max-w-xs",
            getVariantStyles(),
            getSideStyles(),
            className
          )}
          style={{ 
            animationDelay: `${delayDuration}ms`,
            animation: isVisible ? "fadeIn 0.2s ease-in-out" : "fadeOut 0.2s ease-in-out"
          }}
        >
          {content}
          
          {/* Arrow */}
          <div
            className={cn(
              "absolute w-0 h-0 border-4",
              getArrowStyles()
            )}
            style={{
              [side === "top" || side === "bottom" ? "borderLeftColor" : "borderTopColor"]: 
                variant === "default" ? "#1f2937" : 
                variant === "info" ? "#dbeafe" :
                variant === "warning" ? "#fef3c7" :
                "#dcfce7"
            }}
          />
        </div>
      )}
    </div>
  )
}

interface HelpTooltipProps {
  content: ReactNode
  icon?: ReactNode
  className?: string
}

export function HelpTooltip({ content, icon, className }: HelpTooltipProps) {
  return (
    <Tooltip content={content} className={className}>
      <button className="inline-flex items-center justify-center w-4 h-4 text-muted-foreground hover:text-foreground transition-colors">
        {icon || <HelpCircle className="w-4 h-4" />}
      </button>
    </Tooltip>
  )
}

interface InfoTooltipProps {
  title: string
  description: string
  icon?: ReactNode
  className?: string
}

export function InfoTooltip({ title, description, icon, className }: InfoTooltipProps) {
  return (
    <Tooltip 
      content={
        <div className="space-y-1">
          <div className="font-semibold">{title}</div>
          <div className="text-sm opacity-90">{description}</div>
        </div>
      }
      variant="info"
      className={className}
    >
      <button className="inline-flex items-center justify-center w-4 h-4 text-blue-500 hover:text-blue-600 transition-colors">
        {icon || <Info className="w-4 h-4" />}
      </button>
    </Tooltip>
  )
}

interface WarningTooltipProps {
  message: string
  icon?: ReactNode
  className?: string
}

export function WarningTooltip({ message, icon, className }: WarningTooltipProps) {
  return (
    <Tooltip 
      content={message}
      variant="warning"
      className={className}
    >
      <button className="inline-flex items-center justify-center w-4 h-4 text-yellow-500 hover:text-yellow-600 transition-colors">
        {icon || <AlertTriangle className="w-4 h-4" />}
      </button>
    </Tooltip>
  )
}

interface SuccessTooltipProps {
  message: string
  icon?: ReactNode
  className?: string
}

export function SuccessTooltip({ message, icon, className }: SuccessTooltipProps) {
  return (
    <Tooltip 
      content={message}
      variant="success"
      className={className}
    >
      <button className="inline-flex items-center justify-center w-4 h-4 text-green-500 hover:text-green-600 transition-colors">
        {icon || <CheckCircle className="w-4 h-4" />}
      </button>
    </Tooltip>
  )
}

// Predefined tooltip content for common UI elements
export const TooltipContent = {
  upload: {
    dragDrop: "Drag and drop your 360° images or videos here, or click to browse",
    fileTypes: "Supported formats: JPG, PNG, MP4, WebM (up to 500MB each)",
    aiStitching: "AI stitching automatically combines multiple images into seamless 360° panoramas",
  },
  viewer: {
    controls: "Drag to rotate • Scroll to zoom • Click maximize for fullscreen",
    gyro: "Enable device orientation for immersive mobile experience",
    autoRotate: "Automatically rotates the view for a cinematic experience",
  },
  content: {
    visibility: "Public: Visible to everyone • Private: Only you can see • Unlisted: Only with direct link",
    premium: "Premium content requires subscription to view",
    download: "Download the original file to your device",
  },
  settings: {
    profile: "Your public profile information visible to other users",
    privacy: "Control who can see your content and profile",
    notifications: "Manage email and push notification preferences",
  },
}

// Add CSS animations
const style = document.createElement('style')
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
  
  @keyframes fadeOut {
    from { opacity: 1; transform: scale(1); }
    to { opacity: 0; transform: scale(0.95); }
  }
`
document.head.appendChild(style)
