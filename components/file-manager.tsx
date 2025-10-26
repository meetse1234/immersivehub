"use client"

import { useState } from "react"
import { useUploads } from "@/components/uploads-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MoreVertical, Eye, Download } from "lucide-react"

interface FileItem {
  id: string
  name: string
  type: "image" | "video"
  size: number
  created: string
  thumbnail: string
  views: number
  isPublic: boolean
}

interface FileManagerProps {
  files?: FileItem[]
}

export function FileManager({ files = [] }: FileManagerProps) {
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const uploadsCtx = (() => {
    try {
      return useUploads()
    } catch (e) {
      return null
    }
  })()

  const mockFiles: FileItem[] =
    files.length > 0
      ? files
      : uploadsCtx && uploadsCtx.files.length > 0
      ? uploadsCtx.files.map((f) => ({
          id: f.id,
          name: f.name,
          type: f.type,
          size: f.size,
          created: f.created,
          thumbnail: f.thumbnail,
          views: f.views,
          isPublic: f.isPublic,
        }))
      : [
          {
            id: "1",
            name: "Mountain Panorama.jpg",
            type: "image",
            size: 45.2,
            created: "2 days ago",
            thumbnail: "/placeholder.svg?key=mountain",
            views: 2341,
            isPublic: true,
          },
        ]

  const toggleFileSelection = (fileId: string) => {
    setSelectedFiles((prev) => (prev.includes(fileId) ? prev.filter((id) => id !== fileId) : [...prev, fileId]))
  }

  const formatFileSize = (mb: number) => {
    return mb > 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${mb.toFixed(1)} MB`
  }

  return (
    <div className="w-full space-y-6">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">My Files</h2>
          <p className="text-sm text-muted-foreground">
            {mockFiles.length} items • {mockFiles.reduce((sum, f) => sum + f.size, 0).toFixed(1)} MB used
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant={viewMode === "grid" ? "default" : "outline"} size="sm" onClick={() => setViewMode("grid")}>
            Grid
          </Button>
          <Button variant={viewMode === "list" ? "default" : "outline"} size="sm" onClick={() => setViewMode("list")}>
            List
          </Button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockFiles.map((file) => (
            <Card
              key={file.id}
              className="overflow-hidden bg-card/50 border-border hover:border-accent transition cursor-pointer"
              onClick={() => toggleFileSelection(file.id)}
            >
              <div className="relative h-40 bg-muted overflow-hidden">
                <img
                  src={file.thumbnail || "/placeholder.svg"}
                  alt={file.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition flex items-center justify-center gap-2">
                  <Button size="sm" variant="secondary">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="secondary">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
                {selectedFiles.includes(file.id) && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-accent rounded-full border-2 border-white flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-medium truncate mb-2">{file.name}</h3>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{formatFileSize(file.size)}</span>
                  <span>{file.views} views</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{file.created}</p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === "list" && (
        <div className="space-y-2">
          {mockFiles.map((file) => (
            <Card
              key={file.id}
              className="p-4 bg-card/50 border-border hover:border-accent transition cursor-pointer flex items-center justify-between"
              onClick={() => toggleFileSelection(file.id)}
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <input
                  type="checkbox"
                  checked={selectedFiles.includes(file.id)}
                  onChange={() => toggleFileSelection(file.id)}
                  className="w-4 h-4"
                  onClick={(e) => e.stopPropagation()}
                />
                <img
                  src={file.thumbnail || "/placeholder.svg"}
                  alt={file.name}
                  className="w-12 h-12 rounded object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatFileSize(file.size)} • {file.created}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium">{file.views}</p>
                  <p className="text-xs text-muted-foreground">views</p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    file.isPublic ? "bg-green-500/20 text-green-600" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {file.isPublic ? "Public" : "Private"}
                </span>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
