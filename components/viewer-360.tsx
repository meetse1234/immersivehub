"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Maximize2, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Viewer360Props {
  imageUrl: string
  title?: string
  autoRotate?: boolean
}

export function Viewer360({ imageUrl, title = "360° Panorama", autoRotate = false }: Viewer360Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const dragStart = useRef({ x: 0, y: 0 })
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const updateCanvasSize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    updateCanvasSize()

    // Load and draw image
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.src = imageUrl

    const drawPanorama = () => {
      if (!img.complete) return

      const width = canvas.offsetWidth
      const height = canvas.offsetHeight

      // Clear canvas
      ctx.fillStyle = "#1a1a1a"
      ctx.fillRect(0, 0, width, height)

      // Save context state
      ctx.save()

      // Translate to center
      ctx.translate(width / 2, height / 2)

      // Apply rotations
      ctx.rotateX = (angle: number) => {
        const cos = Math.cos(angle)
        const sin = Math.sin(angle)
        const m11 = ctx.getTransform().a
        const m12 = ctx.getTransform().b
        const m21 = ctx.getTransform().c
        const m22 = ctx.getTransform().d
        ctx.transform(m11, m12 * cos, m21, m22 * cos, 0, 0)
      }

      ctx.rotateY = (angle: number) => {
        const cos = Math.cos(angle)
        const sin = Math.sin(angle)
        const m11 = ctx.getTransform().a
        const m12 = ctx.getTransform().b
        const m21 = ctx.getTransform().c
        const m22 = ctx.getTransform().d
        ctx.transform(m11 * cos, m12, m21 * cos, m22, 0, 0)
      }

      // Apply perspective transformation
      ctx.rotate(rotation.y)

      // Draw the panoramic image with distortion effect
      const scale = 1 + Math.cos(rotation.x) * 0.2
      const offsetY = Math.sin(rotation.x) * 20

      ctx.drawImage(img, (-width / 2) * scale, (-height / 2) * scale + offsetY, width * scale, height * scale)

      // Add vignette effect
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(width, height))
      gradient.addColorStop(0, "rgba(0,0,0,0)")
      gradient.addColorStop(1, "rgba(0,0,0,0.3)")
      ctx.fillStyle = gradient
      ctx.fillRect(-width / 2, -height / 2, width, height)

      ctx.restore()
    }

    const animate = () => {
      drawPanorama()

      // Auto-rotate if enabled
      if (autoRotate) {
        setRotation((prev) => ({
          ...prev,
          y: (prev.y + 0.002) % (Math.PI * 2),
        }))
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    img.onload = () => {
      animate()
    }

    if (img.complete) {
      animate()
    }

    const handleResize = () => {
      updateCanvasSize()
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [imageUrl, rotation, autoRotate])

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    dragStart.current = { x: e.clientX, y: e.clientY }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return

    const deltaX = e.clientX - dragStart.current.x
    const deltaY = e.clientY - dragStart.current.y

    setRotation((prev) => ({
      x: prev.x + deltaY * 0.01,
      y: prev.y + deltaX * 0.01,
    }))

    dragStart.current = { x: e.clientX, y: e.clientY }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true)
      dragStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    }
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return

    const deltaX = e.touches[0].clientX - dragStart.current.x
    const deltaY = e.touches[0].clientY - dragStart.current.y

    setRotation((prev) => ({
      x: prev.x + deltaY * 0.01,
      y: prev.y + deltaX * 0.01,
    }))

    dragStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
  }

  const handleFullscreen = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    if (!isFullscreen) {
      canvas.requestFullscreen?.()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen?.()
      setIsFullscreen(false)
    }
  }

  const rotateLeft = () => {
    setRotation((prev) => ({
      ...prev,
      y: prev.y - 0.2,
    }))
  }

  const rotateRight = () => {
    setRotation((prev) => ({
      ...prev,
      y: prev.y + 0.2,
    }))
  }

  return (
    <div className="w-full h-full flex flex-col bg-background rounded-lg overflow-hidden border border-border">
      {/* Title Bar */}
      <div className="bg-card/50 border-b border-border px-4 py-3 flex items-center justify-between">
        <h3 className="font-semibold text-foreground">{title}</h3>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setIsMuted(!isMuted)}
            className="text-muted-foreground hover:text-foreground"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleFullscreen}
            className="text-muted-foreground hover:text-foreground"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 relative bg-black overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        />

        {/* Controls Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <div className="flex items-center justify-center gap-4">
            <Button
              size="sm"
              variant="secondary"
              onClick={rotateLeft}
              className="bg-white/20 hover:bg-white/30 text-white border-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="text-white text-sm">Drag to rotate • Use arrow buttons</div>
            <Button
              size="sm"
              variant="secondary"
              onClick={rotateRight}
              className="bg-white/20 hover:bg-white/30 text-white border-0"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Info Overlay */}
        <div className="absolute top-4 left-4 bg-black/40 text-white px-3 py-2 rounded-lg text-xs backdrop-blur-sm">
          <p>Rotation X: {rotation.x.toFixed(2)}</p>
          <p>Rotation Y: {rotation.y.toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}
