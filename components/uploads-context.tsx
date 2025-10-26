"use client"

import * as React from "react"
import { useState, useEffect, useCallback } from "react"

export interface UploadedItem {
  id: string
  name: string
  size: number
  type: "image" | "video"
  created: string
  thumbnail: string // data URL
  views: number
  isPublic: boolean
}

interface UploadsContextValue {
  files: UploadedItem[]
  addFiles: (files: File[]) => Promise<void>
  removeFile: (id: string) => void
  clear: () => void
  hasFile: (fileName: string) => boolean
  getFileById: (id: string) => UploadedItem | undefined
}

const UploadsContext = React.createContext<UploadsContextValue | undefined>(undefined)

const STORAGE_KEY = "immhub_uploads_v1"

async function fileToDataUrl(file: File): Promise<string> {
  return await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target?.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export function UploadsProvider({ children }: { children: React.ReactNode }) {
  const [files, setFiles] = useState<UploadedItem[]>([])

  // load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as UploadedItem[]
        setFiles(parsed)
      }
    } catch (e) {
      console.error("Failed to load uploads from storage", e)
    }
  }, [])

  // persist to localStorage when files change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(files))
    } catch (e) {
      console.error("Failed to save uploads to storage", e)
    }
  }, [files])

  const addFiles = useCallback(async (incoming: File[]) => {
    const processed: UploadedItem[] = []
    for (const file of incoming) {
      try {
        const dataUrl = await fileToDataUrl(file)
        const item: UploadedItem = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: Math.round((file.size / 1024 / 1024) * 100) / 100, // MB
          type: file.type.startsWith("image/") ? "image" : "video",
          created: new Date().toISOString(),
          thumbnail: dataUrl,
          views: 0,
          isPublic: true,
        }
        processed.push(item)
      } catch (e) {
        console.warn("Skipping file, failed to read", file.name, e)
      }
    }

    if (processed.length > 0) {
      setFiles((prev) => [...processed, ...prev])
    }
  }, [])

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }, [])

  const clear = useCallback(() => setFiles([]), [])

  const hasFile = useCallback((fileName: string) => {
    return files.some(f => f.name === fileName)
  }, [files])

  const getFileById = useCallback((id: string) => {
    return files.find(f => f.id === id)
  }, [files])

  return (
    <UploadsContext.Provider value={{ files, addFiles, removeFile, clear, hasFile, getFileById }}>
      {children}
    </UploadsContext.Provider>
  )
}

export function useUploads() {
  const ctx = React.useContext(UploadsContext)
  if (!ctx) throw new Error("useUploads must be used within UploadsProvider")
  return ctx
}

export default UploadsContext
