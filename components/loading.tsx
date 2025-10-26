"use client"

import { Loader2, Upload, Download, Image, Video, Globe } from "lucide-react"
import { cn } from "@/lib/utils"

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

export function LoadingSpinner({ size = "md", className }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6", 
    lg: "w-8 h-8"
  }

  return (
    <Loader2 
      className={cn("animate-spin text-blue-500", sizeClasses[size], className)} 
    />
  )
}

interface LoadingCardProps {
  title?: string
  description?: string
  icon?: React.ReactNode
  className?: string
}

export function LoadingCard({ 
  title = "Loading...", 
  description, 
  icon = <LoadingSpinner size="lg" />,
  className 
}: LoadingCardProps) {
  return (
    <div className={cn(
      "flex flex-col items-center justify-center p-8 bg-card rounded-lg border border-border",
      className
    )}>
      <div className="mb-4 text-blue-500">
        {icon}
      </div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      {description && (
        <p className="text-muted-foreground text-center max-w-sm">{description}</p>
      )}
    </div>
  )
}

interface UploadProgressProps {
  progress: number
  fileName: string
  fileSize?: string
  className?: string
}

export function UploadProgress({ 
  progress, 
  fileName, 
  fileSize, 
  className 
}: UploadProgressProps) {
  return (
    <div className={cn("w-full space-y-3", className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium truncate max-w-xs">{fileName}</span>
        <span className="text-muted-foreground">{Math.round(progress)}%</span>
      </div>
      
      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {fileSize && (
        <p className="text-xs text-muted-foreground">{fileSize}</p>
      )}
    </div>
  )
}

interface ContentLoadingProps {
  type: "image" | "video" | "360" | "general"
  progress?: number
  className?: string
}

export function ContentLoading({ type, progress, className }: ContentLoadingProps) {
  const getIcon = () => {
    switch (type) {
      case "image":
        return <Image className="w-12 h-12 text-blue-500 animate-pulse" />
      case "video":
        return <Video className="w-12 h-12 text-purple-500 animate-pulse" />
      case "360":
        return <Globe className="w-12 h-12 text-green-500 animate-pulse" />
      default:
        return <LoadingSpinner size="lg" />
    }
  }

  const getTitle = () => {
    switch (type) {
      case "image":
        return "Processing Image..."
      case "video":
        return "Processing Video..."
      case "360":
        return "Loading 360° Content..."
      default:
        return "Loading..."
    }
  }

  const getDescription = () => {
    switch (type) {
      case "image":
        return "Preparing your image for viewing"
      case "video":
        return "Processing video for optimal playback"
      case "360":
        return "Setting up immersive 360° experience"
      default:
        return "Please wait while we process your request"
    }
  }

  return (
    <div className={cn(
      "flex flex-col items-center justify-center p-8 bg-card rounded-lg border border-border",
      className
    )}>
      <div className="mb-6">
        {getIcon()}
      </div>
      
      <h3 className="font-semibold text-lg mb-2">{getTitle()}</h3>
      <p className="text-muted-foreground text-center max-w-sm mb-4">
        {getDescription()}
      </p>
      
      {progress !== undefined && (
        <div className="w-full max-w-xs">
          <div className="flex justify-between text-sm mb-2">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

interface SkeletonProps {
  className?: string
  lines?: number
}

export function Skeleton({ className, lines = 1 }: SkeletonProps) {
  if (lines === 1) {
    return (
      <div className={cn(
        "animate-pulse bg-muted rounded",
        className
      )} />
    )
  }

  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "animate-pulse bg-muted rounded",
            i === lines - 1 ? "w-3/4" : "w-full",
            className
          )}
        />
      ))}
    </div>
  )
}

interface PageLoadingProps {
  title?: string
  description?: string
}

export function PageLoading({ 
  title = "Loading Page...", 
  description = "Please wait while we prepare everything for you" 
}: PageLoadingProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <LoadingSpinner size="lg" className="mx-auto" />
        <div className="space-y-2">
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="text-muted-foreground max-w-md">{description}</p>
        </div>
      </div>
    </div>
  )
}
