"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, X, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUploads } from "@/components/uploads-context"
import { Card } from "@/components/ui/card"

interface UploadFile {
  id: string
  name: string
  size: number
  progress: number
  status: "pending" | "uploading" | "success" | "error"
  error?: string
}

interface UploadZoneProps {
  onFilesSelected?: (files: File[]) => void
}

export function UploadZone({ onFilesSelected }: UploadZoneProps) {
  const [files, setFiles] = useState<UploadFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const uploads = (() => {
    try {
      return useUploads()
    } catch (e) {
      return null
    }
  })()

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    processFiles(Array.from(e.dataTransfer.files))
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(Array.from(e.target.files))
    }
  }

  const processFiles = (newFiles: File[]) => {
    const validFiles = newFiles.filter((file) => {
      const validTypes = ["image/jpeg", "image/png", "image/webp", "video/mp4"]
      const maxSize = 500 * 1024 * 1024 // 500MB

      if (!validTypes.includes(file.type)) {
        return false
      }
      if (file.size > maxSize) {
        return false
      }
      return true
    })

    const uploadFiles: UploadFile[] = validFiles.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      progress: 0,
      status: "pending",
    }))

    setFiles((prev) => [...prev, ...uploadFiles])

    // Simulate upload
    uploadFiles.forEach((uploadFile) => {
      simulateUpload(uploadFile.id)
    })

    // Inform parent callback
    if (onFilesSelected) {
      onFilesSelected(validFiles)
    }

    // Also add to uploads context so files show up in dashboard/file manager immediately
    try {
      uploads?.addFiles(validFiles)
    } catch (e) {
      // ignore if provider not present
    }
  }

  const simulateUpload = (fileId: string) => {
    setFiles((prev) => prev.map((f) => (f.id === fileId ? { ...f, status: "uploading" } : f)))

    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 30
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        setFiles((prev) => prev.map((f) => (f.id === fileId ? { ...f, progress: 100, status: "success" } : f)))
      } else {
        setFiles((prev) => prev.map((f) => (f.id === fileId ? { ...f, progress } : f)))
      }
    }, 500)
  }

  const removeFile = (fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
  }

  return (
    <div className="w-full space-y-6">
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition ${
          isDragging ? "border-accent bg-accent/10" : "border-border bg-card/30 hover:border-accent/50"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          onChange={handleFileInput}
          className="hidden"
        />

        <Upload className="w-12 h-12 mx-auto mb-4 text-accent opacity-50" />
        <h3 className="text-lg font-semibold mb-2">Drop your files here</h3>
        <p className="text-sm text-muted-foreground mb-4">or click to browse. Supports images and videos up to 500MB</p>
        <Button
          onClick={() => fileInputRef.current?.click()}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          Select Files
        </Button>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold">Uploads ({files.length})</h3>
          {files.map((file) => (
            <Card key={file.id} className="p-4 bg-card/50 border-border">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                    </div>
                    {file.status === "success" && <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />}
                    {file.status === "error" && <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />}
                  </div>

                  {/* Progress Bar */}
                  {file.status !== "success" && file.status !== "error" && (
                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-accent h-full transition-all duration-300"
                        style={{ width: `${file.progress}%` }}
                      />
                    </div>
                  )}

                  {file.error && <p className="text-xs text-red-500 mt-2">{file.error}</p>}
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(file.id)}
                  className="text-muted-foreground hover:text-foreground flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
