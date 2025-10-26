"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Globe, Zap, Eye, Settings } from "lucide-react"
import Link from "next/link"

export default function ViewerDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [autoRotate, setAutoRotate] = useState(true)
  const [fov, setFov] = useState(75)
  const [selectedImage, setSelectedImage] = useState(0)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  const samplePanoramas = [
    { name: "Mountain Sunrise", category: "Nature", url: "/mountain-panorama.png" },
    { name: "Ocean Beach", category: "Nature", url: "/beach-sunset.png" },
    { name: "City Skyline", category: "Urban", url: "/vibrant-urban-cityscape.png" },
    { name: "Forest Path", category: "Nature", url: "/lush-forest-path.png" },
  ]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Draw panorama visualization
    ctx.fillStyle = "#1a1a1a"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, "#0f172a")
    gradient.addColorStop(0.5, "#1e293b")
    gradient.addColorStop(1, "#0f172a")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw sphere representation
    ctx.fillStyle = "#06b6d4"
    ctx.globalAlpha = 0.3
    ctx.beginPath()
    ctx.arc(canvas.width / 2, canvas.height / 2, 150, 0, Math.PI * 2)
    ctx.fill()

    ctx.globalAlpha = 1
    ctx.strokeStyle = "#06b6d4"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(canvas.width / 2, canvas.height / 2, 150, 0, Math.PI * 2)
    ctx.stroke()

    // Draw rotation lines
    ctx.strokeStyle = "#06b6d4"
    ctx.globalAlpha = 0.5
    ctx.beginPath()
    ctx.moveTo(canvas.width / 2 - 150, canvas.height / 2)
    ctx.lineTo(canvas.width / 2 + 150, canvas.height / 2)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(canvas.width / 2, canvas.height / 2 - 150)
    ctx.lineTo(canvas.width / 2, canvas.height / 2 + 150)
    ctx.stroke()

    // Draw text
    ctx.globalAlpha = 1
    ctx.fillStyle = "#e2e8f0"
    ctx.font = "16px sans-serif"
    ctx.textAlign = "center"
    ctx.fillText("360° Panorama Viewer", canvas.width / 2, 40)
    ctx.font = "12px sans-serif"
    ctx.fillStyle = "#94a3b8"
    ctx.fillText("Drag to rotate • Scroll to zoom", canvas.width / 2, canvas.height - 20)
  }, [])

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    const deltaX = e.clientX - dragStart.x
    const deltaY = e.clientY - dragStart.y
    setRotation((prev) => ({
      x: prev.x + deltaY * 0.5,
      y: prev.y + deltaX * 0.5,
    }))
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    setFov((prev) => Math.max(30, Math.min(120, prev + (e.deltaY > 0 ? 5 : -5))))
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition">
              <span className="text-lg font-semibold">Back to Dashboard</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">360° Panorama Viewer Demo</h1>
          <p className="text-muted-foreground mb-8">
            Advanced WebGL-based 360° panorama viewer with professional controls
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Main Viewer */}
            <div className="md:col-span-2 space-y-6">
              <Card className="p-0 bg-card/50 border-border overflow-hidden">
                <canvas
                  ref={canvasRef}
                  width={800}
                  height={600}
                  className="w-full aspect-video bg-black cursor-grab active:cursor-grabbing"
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onWheel={handleWheel}
                />
              </Card>

              {/* Features Info */}
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Features</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex gap-3">
                    <Globe className="w-5 h-5 text-accent flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm">Full 360° Navigation</p>
                      <p className="text-xs text-muted-foreground">Complete spherical projection</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Zap className="w-5 h-5 text-accent flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm">WebGL Performance</p>
                      <p className="text-xs text-muted-foreground">Optimized rendering</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Eye className="w-5 h-5 text-accent flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm">Zoom & Fullscreen</p>
                      <p className="text-xs text-muted-foreground">Flexible viewing options</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Settings className="w-5 h-5 text-accent flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm">Auto-Rotate</p>
                      <p className="text-xs text-muted-foreground">Automatic panorama rotation</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Keyboard Shortcuts */}
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Keyboard Shortcuts</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium">F</p>
                    <p className="text-muted-foreground">Fullscreen</p>
                  </div>
                  <div>
                    <p className="font-medium">R</p>
                    <p className="text-muted-foreground">Reset View</p>
                  </div>
                  <div>
                    <p className="font-medium">Space</p>
                    <p className="text-muted-foreground">Auto-Rotate</p>
                  </div>
                  <div>
                    <p className="font-medium">+/-</p>
                    <p className="text-muted-foreground">Zoom In/Out</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              {/* Viewer Settings */}
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Viewer Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center gap-2 cursor-pointer mb-2">
                      <input
                        type="checkbox"
                        checked={autoRotate}
                        onChange={(e) => setAutoRotate(e.target.checked)}
                        className="w-4 h-4 rounded"
                      />
                      <span className="text-sm">Auto Rotate</span>
                    </label>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Field of View: {fov}°</label>
                    <input
                      type="range"
                      min="30"
                      max="120"
                      value={fov}
                      onChange={(e) => setFov(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>
              </Card>

              {/* Load Custom Panorama */}
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Load Custom Panorama</h3>
                <div className="space-y-3">
                  <input
                    type="file"
                    accept="image/*"
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                  />
                  <input
                    type="url"
                    placeholder="Or paste URL..."
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                  />
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Load</Button>
                </div>
              </Card>

              {/* Sample Panoramas */}
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Sample Panoramas</h3>
                <div className="space-y-2">
                  {samplePanoramas.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`w-full p-3 rounded-lg border transition text-left ${
                        selectedImage === idx
                          ? "bg-accent/10 border-accent"
                          : "bg-background border-border hover:border-accent"
                      }`}
                    >
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.category}</p>
                    </button>
                  ))}
                </div>
              </Card>

              {/* Technical Requirements */}
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Technical Requirements</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="font-medium">Image Format</p>
                    <p className="text-muted-foreground">Equirectangular</p>
                  </div>
                  <div>
                    <p className="font-medium">Aspect Ratio</p>
                    <p className="text-muted-foreground">2:1</p>
                  </div>
                  <div>
                    <p className="font-medium">File Types</p>
                    <p className="text-muted-foreground">JPG, PNG, WebP</p>
                  </div>
                  <div>
                    <p className="font-medium">Max Size</p>
                    <p className="text-muted-foreground">50MB</p>
                  </div>
                  <div>
                    <p className="font-medium">Browser</p>
                    <p className="text-muted-foreground">WebGL required</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
