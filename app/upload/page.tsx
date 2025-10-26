"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { UploadZone } from "@/components/upload-zone"
import { FileManager } from "@/components/file-manager"
import { ArrowLeft, Settings } from "lucide-react"
import Link from "next/link"

export default function UploadPage() {
  const [activeTab, setActiveTab] = useState<"upload" | "manage">("upload")

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold">Upload & Manage</h1>
                <p className="text-sm text-muted-foreground">Upload and organize your 360° content</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Settings className="w-4 h-4" />
              Settings
            </Button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab("upload")}
              className={`py-4 font-medium transition border-b-2 ${
                activeTab === "upload"
                  ? "text-accent border-accent"
                  : "text-muted-foreground hover:text-foreground border-transparent"
              }`}
            >
              Upload New
            </button>
            <button
              onClick={() => setActiveTab("manage")}
              className={`py-4 font-medium transition border-b-2 ${
                activeTab === "manage"
                  ? "text-accent border-accent"
                  : "text-muted-foreground hover:text-foreground border-transparent"
              }`}
            >
              Manage Files
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "upload" && (
          <div>
            <Card className="p-8 bg-card/50 border-border">
              <UploadZone />
            </Card>

            {/* Upload Tips */}
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-2">Supported Formats</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• JPEG, PNG, WebP</li>
                  <li>• MP4 Video</li>
                  <li>• Up to 500MB per file</li>
                </ul>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-2">Best Practices</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Use high-resolution images</li>
                  <li>• Ensure proper stitching</li>
                  <li>• Add descriptive titles</li>
                </ul>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-2">Processing</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Automatic optimization</li>
                  <li>• AI-powered stitching</li>
                  <li>• Ready in minutes</li>
                </ul>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "manage" && <FileManager />}
      </div>
    </div>
  )
}
