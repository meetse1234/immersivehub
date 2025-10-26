"use client"

import { Button } from "@/components/ui/button"
import { Upload, Lock, Globe, Edit2, Trash2, Eye } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function ContentManagementPage() {
  const [contents, setContents] = useState([
    {
      id: 1,
      title: "360° Tour of Tokyo Streets",
      type: "video",
      tier: "free",
      uploadDate: "2 weeks ago",
      views: "2.3M",
      likes: "45K",
      thumbnail: "/placeholder.svg?key=0a6ly",
      description: "Explore the vibrant streets of Tokyo in immersive 360°",
      duration: "12:45",
    },
    {
      id: 2,
      title: "Exploring Tokyo's Hidden Temples",
      type: "video",
      tier: "premium",
      uploadDate: "3 weeks ago",
      views: "1.8M",
      likes: "38K",
      thumbnail: "/placeholder.svg?key=gekku",
      description: "Discover hidden temples and spiritual sites in Tokyo",
      duration: "18:30",
    },
    {
      id: 3,
      title: "Tokyo Night Life 360°",
      type: "video",
      tier: "free",
      uploadDate: "1 month ago",
      views: "3.1M",
      likes: "52K",
      thumbnail: "/placeholder.svg?key=585ir",
      description: "Experience Tokyo's vibrant nightlife in 360°",
      duration: "15:20",
    },
    {
      id: 4,
      title: "Shibuya Crossing Experience",
      type: "photo",
      tier: "premium",
      uploadDate: "1 month ago",
      views: "2.9M",
      likes: "41K",
      thumbnail: "/placeholder.svg?key=u2vse",
      description: "Immersive 360° panorama of Shibuya Crossing",
      duration: "N/A",
    },
  ])

  const [showUploadModal, setShowUploadModal] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)

  const deleteContent = (id: number) => {
    setContents(contents.filter((c) => c.id !== id))
  }

  const changeTier = (id: number, newTier: "free" | "premium") => {
    setContents(contents.map((c) => (c.id === id ? { ...c, tier: newTier } : c)))
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Upload className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="text-xl font-bold">Immersive</span>
            </Link>
            <div className="hidden md:flex items-center gap-4">
              <Link href="/creator-dashboard">
                <Button variant="ghost" size="sm">
                  Dashboard
                </Button>
              </Link>
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Settings
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-32 pb-8 px-4 sm:px-6 lg:px-8 bg-card/50 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold mb-2">Content Management</h1>
              <p className="text-muted-foreground">Manage your 360° content and set tier access</p>
            </div>
            <Button
              size="lg"
              onClick={() => setShowUploadModal(true)}
              className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
            >
              <Upload className="w-4 h-4" />
              Upload New Content
            </Button>
          </div>
        </div>
      </section>

      {/* Content List */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {contents.length > 0 ? (
            <div className="space-y-4">
              {contents.map((content) => (
                <div
                  key={content.id}
                  className="flex flex-col md:flex-row gap-4 p-4 border border-border rounded-lg hover:bg-card/50 transition"
                >
                  {/* Thumbnail */}
                  <div className="relative w-full md:w-40 h-32 rounded-lg overflow-hidden border border-border flex-shrink-0">
                    <img
                      src={content.thumbnail || "/placeholder.svg"}
                      alt={content.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition flex items-center justify-center">
                      <Eye className="w-6 h-6 text-white opacity-0 hover:opacity-100 transition" />
                    </div>
                    {content.tier === "premium" && (
                      <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        Premium
                      </div>
                    )}
                  </div>

                  {/* Content Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg line-clamp-1">{content.title}</h3>
                        <p className="text-sm text-muted-foreground">{content.description}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Type</p>
                        <p className="font-semibold capitalize">{content.type}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Views</p>
                        <p className="font-semibold">{content.views}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Likes</p>
                        <p className="font-semibold">{content.likes}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Uploaded</p>
                        <p className="font-semibold">{content.uploadDate}</p>
                      </div>
                    </div>

                    {/* Tier Selection */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-sm font-semibold">Access Tier:</span>
                      <select
                        value={content.tier}
                        onChange={(e) => changeTier(content.id, e.target.value as "free" | "premium")}
                        className="px-3 py-1 bg-background border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        <option value="free">Free</option>
                        <option value="premium">Premium Only</option>
                      </select>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 md:flex-col">
                    <button
                      onClick={() => setEditingId(content.id)}
                      className="p-2 hover:bg-accent/20 rounded-lg border border-border hover:border-accent transition text-muted-foreground hover:text-accent"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteContent(content.id)}
                      className="p-2 hover:bg-destructive/20 rounded-lg border border-border hover:border-destructive/50 transition text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground mb-6">No content uploaded yet.</p>
              <Button
                onClick={() => setShowUploadModal(true)}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                Upload Your First Content
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Tier Information */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/50 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Content Tier Guide</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Free Tier */}
            <div className="p-6 border border-border rounded-lg">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-6 h-6 text-accent" />
                <h3 className="text-xl font-bold">Free Content</h3>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Accessible to all users</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Earn from ad revenue</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Build audience and subscribers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Eligible for sponsorships</span>
                </li>
              </ul>
            </div>

            {/* Premium Tier */}
            <div className="p-6 border-2 border-accent rounded-lg bg-accent/5">
              <div className="flex items-center gap-2 mb-4">
                <Lock className="w-6 h-6 text-accent" />
                <h3 className="text-xl font-bold">Premium Content</h3>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Only for premium subscribers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Higher revenue per view</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Exclusive content strategy</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Direct subscriber support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-background border border-border rounded-lg p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Upload New Content</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Content Type</label>
                <select className="w-full px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent">
                  <option>360° Video</option>
                  <option>360° Photo</option>
                  <option>Panorama</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Access Tier</label>
                <select className="w-full px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent">
                  <option>Free</option>
                  <option>Premium Only</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Title</label>
                <input
                  type="text"
                  placeholder="Enter content title"
                  className="w-full px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Description</label>
                <textarea
                  placeholder="Enter content description"
                  rows={3}
                  className="w-full px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                ></textarea>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => setShowUploadModal(false)}
                  variant="outline"
                  className="flex-1 border-border bg-transparent"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => setShowUploadModal(false)}
                  className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Upload
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
