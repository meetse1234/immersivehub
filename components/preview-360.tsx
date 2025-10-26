"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import {
  Plus,
  Minus,
  RotateCcw,
  Maximize2,
  X,
  Smartphone,
  RectangleHorizontal,
  Play,
  Pause,
  RotateCw,
  Volume2,
  VolumeX,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface Preview360Props {
  imageUrl?: string
  videoUrl?: string
  onClose: () => void
  isSmallPreview?: boolean
}

export function Preview360({ imageUrl, videoUrl, onClose, isSmallPreview = false }: Preview360Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [hasGyro, setHasGyro] = useState(false)
  const [gyroEnabled, setGyroEnabled] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(!isSmallPreview)
  const [autoRotate, setAutoRotate] = useState(false)
  const [isHorizontalView, setIsHorizontalView] = useState(false)
  const autoRotateRef = useRef(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true) // muted initially to improve autoplay reliability

  useEffect(() => {
    if (typeof window !== "undefined" && "DeviceOrientationEvent" in window) {
      setHasGyro(true)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // sizing
    const setSize = () => {
      if (isFullscreen) {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
        canvas.style.width = "100vw"
        canvas.style.height = "100vh"
        canvas.style.position = "absolute"
        canvas.style.top = "0"
        canvas.style.left = "0"
      } else {
        canvas.width = 400
        canvas.height = 300
        canvas.style.position = ""
      }
    }
    setSize()

    let img: HTMLImageElement | null = null
    let animationId: number
    let sourceReady = false

    // If videoUrl present, use video as source (priority)
    if (videoUrl) {
      const video = document.createElement("video")
      videoRef.current = video
      video.src = videoUrl
      video.loop = true
      video.playsInline = true
      video.muted = isMuted
      video.preload = "auto"

      const handleCanPlay = () => {
        sourceReady = true
        // try to play - if autoplay prevented, user can toggle play
        video.play().catch(() => {})
        setIsPlaying(!video.paused)
      }
      video.addEventListener("canplay", handleCanPlay)
      // if file is a blob URL canplay may fire quickly
      video.addEventListener("error", () => {
        sourceReady = false
      })
    } else if (imageUrl) {
      img = new Image()
      img.crossOrigin = "anonymous"
      img.src = imageUrl
      img.onload = () => {
        sourceReady = true
      }
    }

    const drawFrame = () => {
      const width = canvas.width
      const height = canvas.height

      ctx.clearRect(0, 0, width, height)
      ctx.save()

      if (isHorizontalView) {
        // horizontal tiled loop (works for panoramas)
        const source = videoRef.current ?? img
        if (!source || !sourceReady) {
          ctx.restore()
          animationId = requestAnimationFrame(drawFrame)
          return
        }
        const sWidth = (source as any).width
        const sHeight = (source as any).height
        const scale = (height / sHeight) * zoom
        const scaledWidth = sWidth * scale
        const scaledHeight = sHeight * scale
        const verticalOffset = (height - scaledHeight) / 2
        const panFactor = scaledWidth / (2 * Math.PI)
        const offsetX = rotation.y * panFactor
        const panOffset = offsetX % scaledWidth
        const startX = -panOffset

        for (let x = startX - scaledWidth; x < width; x += scaledWidth) {
          try {
            if (videoRef.current && videoRef.current.readyState >= 2) {
              ctx.drawImage(videoRef.current, x, verticalOffset, scaledWidth, scaledHeight)
            } else if (img) {
              ctx.drawImage(img, x, verticalOffset, scaledWidth, scaledHeight)
            }
          } catch (e) {}
        }
      } else {
        // spherical-like canvas transform used previously
        const centerX = width / 2
        const centerY = height / 2
        ctx.translate(centerX, centerY)
        ctx.rotate(rotation.y)
        ctx.transform(1, 0, Math.tan(rotation.x), 1, 0, 0)
        ctx.scale(zoom, zoom)
        try {
          if (videoRef.current && videoRef.current.readyState >= 2) {
            ctx.drawImage(videoRef.current, -width / 2, -height / 2, width, height)
          } else if (img) {
            ctx.drawImage(img, -img.width / 2, -img.height / 2)
          }
        } catch (e) {}
      }

      ctx.restore()

      if (autoRotate && !isDragging && !gyroEnabled && !isHorizontalView && !videoUrl) {
        autoRotateRef.current += 0.002
        setRotation((prev) => ({ ...prev, y: autoRotateRef.current }))
      }

      animationId = requestAnimationFrame(drawFrame)
    }

    animationId = requestAnimationFrame(drawFrame)

    const onResize = () => {
      setSize()
    }
    window.addEventListener("resize", onResize)

    return () => {
      window.removeEventListener("resize", onResize)
      cancelAnimationFrame(animationId)
      if (videoRef.current) {
        videoRef.current.pause()
        videoRef.current.src = ""
        videoRef.current = null
      }
      if (img) img.src = ""
    }
  }, [imageUrl, videoUrl, rotation, zoom, isFullscreen, isDragging, gyroEnabled, autoRotate, isHorizontalView, isMuted])

  // play/pause toggle (for video toggles playback, for image toggles autoRotate)
  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {})
        setIsPlaying(true)
      } else {
        videoRef.current.pause()
        setIsPlaying(false)
      }
    } else {
      setAutoRotate((prev) => !prev)
    }
  }

  const toggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev
      if (videoRef.current) videoRef.current.muted = next
      return next
    })
  }

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted
    }
  }, [isMuted])

  // mouse & touch handlers (unchanged)
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    const deltaX = e.clientX - dragStart.x
    const deltaY = e.clientY - dragStart.y
    setRotation((prev) => ({
      x: prev.x + deltaY * 0.005,
      y: prev.y + deltaX * 0.005,
    }))
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseUp = () => setIsDragging(false)

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY })
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return
    const deltaX = e.touches[0].clientX - dragStart.x
    const deltaY = e.touches[0].clientY - dragStart.y
    setRotation((prev) => ({
      x: prev.x + deltaY * 0.005,
      y: prev.y + deltaX * 0.005,
    }))
    setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY })
  }

  const handleTouchEnd = () => setIsDragging(false)

  useEffect(() => {
    if (!gyroEnabled || !hasGyro) return
    const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
      const alpha = (event.alpha || 0) * (Math.PI / 180)
      const beta = (event.beta || 0) * (Math.PI / 180)
      setRotation({
        x: beta * 0.3,
        y: alpha * 0.3,
      })
    }
    window.addEventListener("deviceorientation", handleDeviceOrientation)
    return () => window.removeEventListener("deviceorientation", handleDeviceOrientation)
  }, [gyroEnabled, hasGyro])

  const requestGyroPermission = async () => {
    if (typeof (DeviceOrientationEvent as any).requestPermission === "function") {
      try {
        const permission = await (DeviceOrientationEvent as any).requestPermission()
        if (permission === "granted") {
          setGyroEnabled(true)
          setIsHorizontalView(false)
        }
      } catch {}
    } else {
      setGyroEnabled(true)
      setIsHorizontalView(false)
    }
  }

  const toggleGyro = () => {
    if (!gyroEnabled) requestGyroPermission()
    else setGyroEnabled(false)
  }

  const toggleHorizontalView = () => {
    setRotation(prev => ({ ...prev, x: 0 }));
    setIsHorizontalView(prev => {
      const enter = !prev
      if (enter) {
        setAutoRotate(false)
        setGyroEnabled(false)
      }
      return enter
    })
  }

  if (!isFullscreen) {
    return (
      <div
        ref={containerRef}
        className="relative w-full bg-black rounded-lg overflow-hidden border-2 border-accent/30 hover:border-accent/50 transition"
      >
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
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black/60 backdrop-blur-md p-2 rounded-full">
          <Button size="sm" variant="ghost" onClick={() => setZoom((p) => Math.max(0.5, p - 0.2))} className="text-white h-8 w-8 p-0"><Minus className="w-4 h-4" /></Button>
          <Button size="sm" variant="ghost" onClick={() => { setZoom(1); setRotation({ x: 0, y: 0 }) }} className="text-white h-8 w-8 p-0"><RotateCcw className="w-4 h-4" /></Button>
          <Button size="sm" variant="ghost" onClick={() => setZoom((p) => Math.min(3, p + 0.2))} className="text-white h-8 w-8 p-0"><Plus className="w-4 h-4" /></Button>
          <div className="w-px bg-white/20" />
          <Button size="sm" variant="ghost" onClick={() => setIsFullscreen(true)} className="text-white h-8 w-8 p-0"><Maximize2 className="w-4 h-4" /></Button>
        </div>
        <div className="absolute top-2 left-2 text-white text-xs bg-black/60 backdrop-blur-md px-2 py-1 rounded">Click fullscreen to expand</div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black z-50 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        style={{ width: "100vw", height: "100vh", position: "absolute", top: 0, left: 0 }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      />

      <div className="absolute top-2 left-2 right-2 flex justify-between items-center z-50">
        <div className="text-white text-sm bg-black/80 backdrop-blur-md px-3 py-2 rounded-lg shadow-lg max-w-xs text-xs">
          {isHorizontalView ? "↔️ Drag to pan horizontally" : gyroEnabled ? "🎯 Gyro Enabled" : "Drag to rotate • Pinch to zoom"}
        </div>

        <div className="flex items-center gap-2">
          <Button size="icon" variant="ghost" onClick={toggleMute} className="text-white bg-black/60 h-8 w-8 p-0 border border-white/20">
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </Button>
          <Button size="icon" variant="ghost" onClick={onClose} className="text-white bg-black/60 h-8 w-8 p-0 border border-white/20">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1 bg-black/80 backdrop-blur-md p-2 rounded-lg z-50 shadow-lg max-w-fit mx-auto">
        <Button size="icon" variant="ghost" onClick={() => setZoom((p) => Math.max(0.5, p - 0.2))} className="text-white bg-black/40 h-8 w-8 p-0 border border-white/20" title="Zoom Out"><Minus className="w-4 h-4" /></Button>

        <Button size="icon" variant="ghost" onClick={() => { setZoom(1); setRotation({ x: 0, y: 0 }); setAutoRotate(false); setGyroEnabled(false); setIsHorizontalView(false); if (canvasRef.current && isFullscreen) { canvasRef.current.width = window.innerWidth; canvasRef.current.height = window.innerHeight; } }} className="text-white bg-black/40 h-8 w-8 p-0 border border-white/20" title="Reset View">
          <RotateCcw className="w-4 h-4" />
        </Button>

        <Button size="icon" variant="ghost" onClick={() => setZoom((p) => Math.min(3, p + 0.2))} className="text-white bg-black/40 h-8 w-8 p-0 border border-white/20" title="Zoom In"><Plus className="w-4 h-4" /></Button>

        <div className="w-px bg-white/20" />

        <Button size="icon" variant="ghost" onClick={toggleHorizontalView} className={`${isHorizontalView ? "bg-blue-500/50 text-blue-300 border-blue-500/50" : "text-white bg-black/40 border-white/20"} h-8 w-8 p-0`} title={isHorizontalView ? "Exit Horizontal View" : "Enter Horizontal View"}>
          <RectangleHorizontal className="w-4 h-4" />
        </Button>

        <Button size="icon" variant="ghost" onClick={togglePlay} className={`${(videoUrl ? isPlaying : autoRotate) ? "bg-blue-500/50 text-blue-300 border-blue-500/50" : "text-white bg-black/40 border-white/20"} h-8 w-8 p-0`} title={videoUrl ? (isPlaying ? "Pause Video" : "Play Video") : "Auto Rotate"}>
          {videoUrl ? (isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />) : (autoRotate ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />)}
        </Button>

        {hasGyro && (
          <>
            <div className="w-px bg-white/20" />
            <Button size="icon" variant="ghost" onClick={toggleGyro} className={`${gyroEnabled ? "bg-blue-500/50 text-blue-300 border-blue-500/50" : "text-white bg-black/40 border-white/20"} h-8 w-8 p-0`} title={gyroEnabled ? "Disable Gyro" : "Enable Gyro"}>
              <Smartphone className="w-4 h-4" />
            </Button>
          </>
        )}
      </div>

      <div className="absolute bottom-20 right-2 text-white text-sm bg-black/80 backdrop-blur-md px-3 py-2 rounded-lg shadow-lg z-40">Zoom: {zoom.toFixed(1)}x</div>
    </div>
  )
}