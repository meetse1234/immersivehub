"use client"

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { PannellumViewer } from "@/components/pannellum-viewer"
import { Viewer360 } from "@/components/viewer-360"
import { Upload, X, CheckCircle, Zap, ImageIcon, Video, AlertCircle, Info } from "lucide-react"
import { useUploads } from "@/components/uploads-context"
import { Navigation } from "@/components/navigation"
import { LoadingSpinner, UploadProgress } from "@/components/loading"
import { HelpTooltip, InfoTooltip, WarningTooltip } from "@/components/tooltip"
import { useToast, ToastMessages } from "@/components/toast"
import { Floating360Indicator, Interactive360Indicator, Badge360Indicator } from "@/components/360-indicator"

export default function UploadPage() {
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({})
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [previewVideo, setPreviewVideo] = useState<string | null>(null)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [fileErrors, setFileErrors] = useState<Record<string, string>>({})
  // uploadMode will be set automatically on file select/drop
  const [uploadMode, setUploadMode] = useState<"photo" | "video" | null>(null)
  const [metadata, setMetadata] = useState({
    title: "",
    description: "",
    category: "nature",
    visibility: "public",
    enableAiStitching: false,
  })

  const toast = useToast()

  const uploads = (() => {
    try {
      return useUploads()
    } catch (e) {
      return null
    }
  })()

  const validateFile = (file: File): string | null => {
    const maxSize = 500 * 1024 * 1024 // 500MB
    const allowedTypes = uploadMode === "photo" 
      ? ["image/jpeg", "image/png", "image/webp"] 
      : ["video/mp4", "video/webm", "video/quicktime"]

    if (file.size > maxSize) {
      return `File size must be less than 500MB (current: ${(file.size / 1024 / 1024).toFixed(1)}MB)`
    }

    if (!allowedTypes.includes(file.type)) {
      return `File type not supported. Please use ${uploadMode === "photo" ? "JPG, PNG, or WebP" : "MP4, WebM, or MOV"}`
    }

    return null
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const droppedFiles = Array.from(e.dataTransfer.files)
    processFiles(droppedFiles)
  }

  const processFiles = (newFiles: File[]) => {
    const errors: Record<string, string> = {}
    const validFiles: File[] = []

    newFiles.forEach(file => {
      const error = validateFile(file)
      if (error) {
        errors[file.name] = error
      } else {
        validFiles.push(file)
      }
    })

    setFileErrors(errors)

    if (validFiles.length > 0) {
      setFiles((prev) => [...prev, ...validFiles])
      
      // Auto-preview first file
      const first = validFiles[0]
      if (first.type.startsWith("image/")) {
        setUploadMode("photo")
        if (previewVideo) {
          URL.revokeObjectURL(previewVideo)
          setPreviewVideo(null)
        }
        const reader = new FileReader()
        reader.onload = (event) => {
          setPreviewImage(event.target?.result as string)
        }
        reader.readAsDataURL(first)
      } else if (first.type.startsWith("video/")) {
        setUploadMode("video")
        setPreviewImage(null)
        if (previewVideo) {
          URL.revokeObjectURL(previewVideo)
        }
        setPreviewVideo(URL.createObjectURL(first))
      }
      
      toast.success(`${validFiles.length} file(s) added successfully`)
    }

    if (Object.keys(errors).length > 0) {
      toast.error(`${Object.keys(errors).length} file(s) could not be added`)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files)
      processFiles(selectedFiles)
    }
  }

  // cleanup preview object URL when component unmounts or previewVideo changes
  useEffect(() => {
    return () => {
      if (previewVideo) {
        URL.revokeObjectURL(previewVideo)
      }
    }
  }, [previewVideo])

  const removeFile = (index: number) => {
    const fileToRemove = files[index]
    setFiles((prev) => prev.filter((_, i) => i !== index))
    
    // Clean up preview if this was the preview file
    if (previewImage && fileToRemove.type.startsWith("image/")) {
      setPreviewImage(null)
    }
    if (previewVideo && fileToRemove.type.startsWith("video/")) {
      URL.revokeObjectURL(previewVideo)
      setPreviewVideo(null)
    }
    
    toast.info(`Removed ${fileToRemove.name}`)
  }

  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error("Please select files to upload")
      return
    }

    setUploading(true)
    setUploadSuccess(false)
    
    // Simulate upload progress
    files.forEach((file) => {
      let progress = 0
      const interval = setInterval(() => {
        progress += Math.random() * 30
        if (progress >= 100) {
          progress = 100
          clearInterval(interval)
        }
        setUploadProgress((prev) => ({ ...prev, [file.name]: progress }))
      }, 500)
    })

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // persist uploaded files into uploads context
      try {
        uploads?.addFiles(files)
      } catch (e) {
        console.warn("Could not add files to context:", e)
      }

      setUploading(false)
      setUploadSuccess(true)
      setFiles([])
      setUploadProgress({})
      setFileErrors({})
      
      toast.success(ToastMessages.upload.success)
      
      // Show success message for 3 seconds
      setTimeout(() => {
        setUploadSuccess(false)
      }, 3000)
      
    } catch (error) {
      setUploading(false)
      toast.error(ToastMessages.upload.error)
    }
  }

  const handleMetadataChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setMetadata((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation 
        user={{ name: "Alex Johnson", email: "alex@example.com" }}
        showSearch={false}
      />

      <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Upload 360° Content
            </h1>
            <p className="text-muted-foreground">
              Share your immersive panoramas with the world
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {/* Upload Content Card */}
            <div className="lg:col-span-2">
              <Card className="p-6 bg-card/50 border-border">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <Upload className="w-5 h-5 text-accent" />
                  Upload Content
                </h2>

                {!uploadMode ? (
                  <div className="grid sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => setUploadMode("photo")}
                      className="p-6 border-2 border-dashed border-border hover:border-accent rounded-lg transition group"
                    >
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition">
                          <ImageIcon className="w-6 h-6 text-accent" />
                        </div>
                        <div className="text-left">
                          <h3 className="font-semibold">Upload Photo</h3>
                          <p className="text-sm text-muted-foreground">360° panoramic images</p>
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => setUploadMode("video")}
                      className="p-6 border-2 border-dashed border-border hover:border-accent rounded-lg transition group"
                    >
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition">
                          <Video className="w-6 h-6 text-accent" />
                        </div>
                        <div className="text-left">
                          <h3 className="font-semibold">Upload Video</h3>
                          <p className="text-sm text-muted-foreground">360° panoramic videos</p>
                        </div>
                      </div>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">
                        {uploadMode === "photo" ? "Upload 360° Photos" : "Upload 360° Videos"}
                      </h3>
                      <button
                        onClick={() => {
                          setUploadMode(null)
                          setFiles([])
                          setPreviewImage(null)
                          setPreviewVideo(null)
                          setUploadProgress({})
                          // Clean up any object URLs
                          if (previewVideo) {
                            URL.revokeObjectURL(previewVideo)
                          }
                        }}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Drag & Drop Zone */}
                    <Card
                      className={`border-2 border-dashed transition-all p-8 sm:p-12 text-center cursor-pointer bg-card/50 ${
                        dragActive 
                          ? "border-blue-500 bg-blue-50/50 scale-105" 
                          : "border-border hover:border-blue-400"
                      }`}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                    >
                      <div className="flex flex-col items-center gap-4">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                          dragActive 
                            ? "bg-blue-500 text-white scale-110" 
                            : "bg-blue-100 text-blue-500"
                        }`}>
                          <Upload className="w-8 h-8" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">
                            {dragActive ? "Drop files here!" : "Drag and drop your files here"}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            or click to browse
                          </p>
                        </div>
                        <input
                          type="file"
                          multiple
                          accept={uploadMode === "photo" ? "image/*" : "video/*"}
                          onChange={handleFileSelect}
                          className="hidden"
                          id="file-input"
                        />
                        <label htmlFor="file-input">
                          <Button asChild variant="outline" className="hover:bg-blue-50 hover:border-blue-300">
                            <span>Select Files</span>
                          </Button>
                        </label>
                        <div className="text-xs text-muted-foreground space-y-1">
                          <p>
                            {uploadMode === "photo" ? "JPG, PNG, WebP up to 500MB" : "MP4, WebM, MOV up to 500MB"}
                          </p>
                          <HelpTooltip 
                            content={
                              <div className="space-y-2">
                                <p className="font-semibold">Supported Formats:</p>
                                <p>{uploadMode === "photo" ? "Images: JPG, PNG, WebP" : "Videos: MP4, WebM, MOV"}</p>
                                <p>Maximum file size: 500MB per file</p>
                                <p>Multiple files can be uploaded at once</p>
                              </div>
                            }
                          />
                        </div>
                      </div>
                    </Card>

                    {/* File List */}
                    {files.length > 0 && (
                      <Card className="p-4 bg-card/50 border-border">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-semibold text-sm">Files to Upload ({files.length})</h3>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>Total: {(files.reduce((acc, file) => acc + file.size, 0) / 1024 / 1024).toFixed(1)}MB</span>
                          </div>
                        </div>
                        <div className="space-y-3 max-h-48 overflow-y-auto">
                          {files.map((file, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between p-3 bg-background rounded-lg border border-border"
                            >
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <p className="font-medium text-sm truncate">{file.name}</p>
                                  {fileErrors[file.name] && (
                                    <WarningTooltip message={fileErrors[file.name]} />
                                  )}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                  {(file.size / 1024 / 1024).toFixed(2)} MB
                                </p>
                                {uploadProgress[file.name] !== undefined && (
                                  <UploadProgress 
                                    progress={uploadProgress[file.name]}
                                    fileName=""
                                    className="mt-2"
                                  />
                                )}
                              </div>
                              <div className="flex items-center gap-2 ml-4">
                                {uploadProgress[file.name] === 100 ? (
                                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                ) : (
                                  <button
                                    onClick={() => removeFile(index)}
                                    className="text-muted-foreground hover:text-red-500 flex-shrink-0 transition-colors"
                                    title="Remove file"
                                  >
                                    <X className="w-5 h-5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </Card>
                    )}

                    {/* Error Messages */}
                    {Object.keys(fileErrors).length > 0 && (
                      <Card className="p-4 bg-red-50 border-red-200">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <h4 className="font-semibold text-red-800 mb-2">Files with errors:</h4>
                            <div className="space-y-1">
                              {Object.entries(fileErrors).map(([fileName, error]) => (
                                <p key={fileName} className="text-sm text-red-700">
                                  <span className="font-medium">{fileName}:</span> {error}
                                </p>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Card>
                    )}

                    {/* Preview Button */}
                    {previewImage && uploadMode === "photo" && (
                      <div className="space-y-4">
                        <div className="relative">
                          <h3 className="font-semibold mb-3 text-sm flex items-center gap-2">
                            <Badge360Indicator variant="default" />
                            360° Preview
                          </h3>
                          <Interactive360Indicator>
                            <PannellumViewer
                              imageUrl={previewImage}
                              onClose={() => setPreviewImage(null)}
                              isSmallPreview={true}
                            />
                          </Interactive360Indicator>
                        </div>
                        <p className="text-xs text-muted-foreground flex items-center gap-2">
                          <span className="animate-pulse">←</span>
                          Click the fullscreen button to expand and use all controls
                          <span className="animate-pulse" style={{ animationDelay: '150ms' }}>→</span>
                        </p>
                      </div>
                    )}

                    <div className="space-y-3">
                      <Button
                        onClick={handleUpload}
                        disabled={files.length === 0 || uploading || Object.keys(fileErrors).length > 0}
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      >
                        {uploading ? (
                          <div className="flex items-center gap-2">
                            <LoadingSpinner size="sm" className="text-white" />
                            <span>Uploading {files.length} file(s)...</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <Upload className="w-4 h-4" />
                            <span>Upload {files.length} file(s)</span>
                          </div>
                        )}
                      </Button>
                      
                      {uploadSuccess && (
                        <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <span className="text-sm font-medium">
                            Files uploaded successfully! They will remain visible until you reload the page.
                          </span>
                        </div>
                      )}

                      {files.length === 0 && (
                        <div className="text-center text-muted-foreground text-sm">
                          <Info className="w-4 h-4 inline mr-1" />
                          Select files to begin uploading
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </Card>
            </div>

            {/* AI Stitching Card */}
            <div>
              <Card className="p-6 bg-accent/10 border border-accent/20 h-full">
                <div className="flex flex-col gap-4">
                  <div className="flex gap-3">
                    <Zap className="w-6 h-6 text-accent flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">AI Stitching</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Enable automatic panorama stitching for multi-image uploads. Our AI will seamlessly combine your
                        images into perfect 360° panoramas.
                      </p>
                    </div>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="enableAiStitching"
                      checked={metadata.enableAiStitching}
                      onChange={handleMetadataChange}
                      className="w-4 h-4 rounded"
                    />
                    <span className="text-sm font-medium">Enable AI Stitching</span>
                  </label>

                  <div className="pt-4 border-t border-accent/20">
                    <p className="text-xs text-muted-foreground mb-3">Premium Feature</p>
                    <Button variant="outline" className="w-full text-sm bg-transparent">
                      Upgrade to Premium
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Metadata Section */}
          <Card className="p-6 bg-card/50 border-border">
            <h3 className="font-semibold mb-4">Content Details</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <input
                  type="text"
                  name="title"
                  value={metadata.title}
                  onChange={handleMetadataChange}
                  placeholder="Enter title"
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-1">
              </div>

              <div className="sm:col-span-2 lg:col-span-1">
              </div>

              <div className="sm:col-span-2 lg:col-span-2">
                <textarea
                  name="description"
                  value={metadata.description}
                  onChange={handleMetadataChange}
                  placeholder="Describe your content..."
                  rows={2}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                />
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Show 360 canvas preview for photos or videos using the same viewer */}
      {uploadMode === "photo" && previewImage && (
        <PannellumViewer 
          imageUrl={previewImage} 
          onClose={() => { 
            setPreviewImage(null)
            // Don't reset uploadMode here - let user continue with upload process
          }} 
        />
      )}
      {uploadMode === "video" && previewVideo && (
        <div className="max-w-4xl mx-auto p-4">
          <video src={previewVideo} controls className="w-full rounded-lg bg-black" />
        </div>
      )}
    </div>
  )
}
