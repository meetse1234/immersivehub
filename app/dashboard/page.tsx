"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BarChart3, Eye, Heart, Share2, Upload, Settings, LogOut, Plus, ImageIcon, Video } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useUploads } from "@/components/uploads-context"
import { PannellumViewer } from "@/components/pannellum-viewer"
import { Navigation } from "@/components/navigation"
import { Floating360Indicator, Interactive360Indicator, Badge360Indicator } from "@/components/360-indicator"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [previewImage, setPreviewImage] = useState<string | null>(null)

  // Get uploaded files from context
  const uploads = (() => {
    try {
      return useUploads()
    } catch (e) {
      return null
    }
  })()

  const uploadedFiles = uploads?.files || []

  // Mock user data
  const user = {
    name: "Alex Johnson",
    email: "alex@example.com",
    avatar: "/diverse-user-avatars.png",
    joinDate: "January 2024",
    totalViews: 12543,
    totalLikes: 892,
    totalShares: 234,
    contentCount: 18,
  }

  // Mock content data
  const content = [
    {
      id: 1,
      title: "Mountain Panorama",
      views: 2341,
      likes: 156,
      shares: 45,
      date: "2 days ago",
      thumbnail: "/mountain-panorama.png",
    },
    {
      id: 2,
      title: "Urban Cityscape",
      views: 1892,
      likes: 134,
      shares: 32,
      date: "1 week ago",
      thumbnail: "/vibrant-urban-cityscape.png",
    },
    {
      id: 3,
      title: "Beach Sunset",
      views: 3456,
      likes: 289,
      shares: 78,
      date: "2 weeks ago",
      thumbnail: "/beach-sunset.png",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation 
        user={{ name: user.name, email: user.email }}
        showSearch={false}
      />

      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* User Profile Section */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
              <div className="flex items-center gap-6">
                <img
                  src={user.avatar || "/placeholder.svg"}
                  alt={user.name}
                  className="w-20 h-20 rounded-full border-2 border-blue-500"
                />
                <div>
                  <h1 className="text-3xl font-bold mb-1 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {user.name}
                  </h1>
                  <p className="text-muted-foreground mb-2">{user.email}</p>
                  <p className="text-sm text-muted-foreground">Member since {user.joinDate}</p>
                </div>
              </div>
              <Link href="/dashboard/upload">
                <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white gap-2">
                  <Plus className="w-4 h-4" />
                  New Content
                </Button>
              </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link href="/dashboard/analytics">
                <Card className="p-6 bg-card/50 border-border cursor-pointer hover:border-accent transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Views</p>
                      <p className="text-2xl font-bold">{user.totalViews.toLocaleString()}</p>
                    </div>
                    <Eye className="w-8 h-8 text-accent opacity-50" />
                  </div>
                </Card>
              </Link>

              <Card className="p-6 bg-card/50 border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Likes</p>
                    <p className="text-2xl font-bold">{user.totalLikes.toLocaleString()}</p>
                  </div>
                  <Heart className="w-8 h-8 text-accent opacity-50" />
                </div>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Shares</p>
                    <p className="text-2xl font-bold">{user.totalShares.toLocaleString()}</p>
                  </div>
                  <Share2 className="w-8 h-8 text-accent opacity-50" />
                </div>
              </Card>

              <Link href="/dashboard/content">
                <Card className="p-6 bg-card/50 border-border cursor-pointer hover:border-accent transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Content</p>
                      <p className="text-2xl font-bold">{user.contentCount}</p>
                    </div>
                    <Upload className="w-8 h-8 text-accent opacity-50" />
                  </div>
                </Card>
              </Link>
            </div>
          </div>

          {/* My Uploads Section */}
          {uploadedFiles.length > 0 ? (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  My Uploads ({uploadedFiles.length})
                </h2>
                <Link href="/dashboard/content">
                  <Button variant="outline" className="hover:bg-blue-50 hover:border-blue-300">
                    View All
                  </Button>
                </Link>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {uploadedFiles.slice(0, 3).map((file) => (
                  <Interactive360Indicator key={file.id}>
                    <Card
                      className="overflow-hidden bg-card/50 border-border hover:border-blue-400 transition cursor-pointer"
                      onClick={() => file.type === "image" && setPreviewImage(file.thumbnail)}
                    >
                      <div className="relative h-48 bg-muted overflow-hidden">
                        <img
                          src={file.thumbnail}
                          alt={file.name}
                          className="w-full h-full object-cover hover:scale-105 transition"
                        />
                        
                        {/* 360° Indicator */}
                        <Floating360Indicator position="top-left" />
                        
                        <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition flex items-center justify-center gap-2">
                          {file.type === "image" ? (
                            <Button size="sm" variant="secondary">
                              <Eye className="w-4 h-4" />
                            </Button>
                          ) : (
                            <Button size="sm" variant="secondary">
                              <Video className="w-4 h-4" />
                            </Button>
                          )}
                          <Button size="sm" variant="secondary">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>

                        {/* Enhanced Badges */}
                        <div className="absolute top-2 right-2 flex flex-col gap-2">
                          <Badge360Indicator variant="default" />
                          <span className="px-2 py-1 bg-green-500/90 text-white text-xs font-semibold rounded">
                            Uploaded
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold mb-3 truncate">{file.name}</h3>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{file.size} MB</span>
                          <span>{new Date(file.created).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </Card>
                  </Interactive360Indicator>
                ))}
              </div>
              
              {uploadedFiles.length > 3 && (
                <div className="text-center mt-4">
                  <Link href="/dashboard/content">
                    <Button variant="outline" className="hover:bg-blue-50 hover:border-blue-300">
                      View {uploadedFiles.length - 3} more uploads
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="mb-8">
              <Card className="p-8 text-center bg-card/50 border-border">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No uploads yet</h3>
                <p className="text-muted-foreground mb-6">Start by uploading your first 360° photo or video</p>
                <Link href="/dashboard/upload">
                  <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white gap-2">
                    <Plus className="w-4 h-4" />
                    Upload Your First Content
                  </Button>
                </Link>
              </Card>
            </div>
          )}

          {/* Tabs */}
          <div className="mb-8 border-b border-border">
            <div className="flex gap-8">
              <button
                onClick={() => setActiveTab("overview")}
                className={`pb-4 font-medium transition ${
                  activeTab === "overview"
                    ? "text-accent border-b-2 border-accent"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                My Content
              </button>
              <Link href="/dashboard/analytics">
                <button className={`pb-4 font-medium transition text-muted-foreground hover:text-foreground`}>
                  Analytics
                </button>
              </Link>
              <Link href="/dashboard/settings">
                <button className={`pb-4 font-medium transition text-muted-foreground hover:text-foreground`}>
                  Settings
                </button>
              </Link>
            </div>
          </div>

          {/* Content Tab */}
          {activeTab === "overview" && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Your 360° Content</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {content.map((item) => (
                  <Card
                    key={item.id}
                    className="overflow-hidden bg-card/50 border-border hover:border-accent transition"
                  >
                    <div className="relative h-48 bg-muted overflow-hidden">
                      <img
                        src={item.thumbnail || "/placeholder.svg"}
                        alt={item.title}
                        className="w-full h-full object-cover hover:scale-105 transition"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition flex items-center justify-center gap-2">
                        <Button size="sm" variant="secondary">
                          Edit
                        </Button>
                        <Button size="sm" variant="secondary">
                          Share
                        </Button>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-3">{item.title}</h3>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Eye className="w-4 h-4" />
                          <span>{item.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Heart className="w-4 h-4" />
                          <span>{item.likes}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Share2 className="w-4 h-4" />
                          <span>{item.shares}</span>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-3">{item.date}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === "analytics" && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Analytics</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-card/50 border-border">
                  <h3 className="font-semibold mb-4">Engagement Trend</h3>
                  <div className="h-48 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
                    Chart placeholder - Views over time
                  </div>
                </Card>
                <Card className="p-6 bg-card/50 border-border">
                  <h3 className="font-semibold mb-4">Top Content</h3>
                  <div className="space-y-4">
                    {content.map((item, idx) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between pb-4 border-b border-border last:border-0"
                      >
                        <div>
                          <p className="font-medium">
                            {idx + 1}. {item.title}
                          </p>
                          <p className="text-sm text-muted-foreground">{item.views.toLocaleString()} views</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{item.likes} likes</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Settings</h2>
              <div className="max-w-2xl">
                <Card className="p-6 bg-card/50 border-border mb-6">
                  <h3 className="font-semibold mb-4">Profile Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Display Name</label>
                      <input
                        type="text"
                        defaultValue={user.name}
                        className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input
                        type="email"
                        defaultValue={user.email}
                        className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Bio</label>
                      <textarea
                        placeholder="Tell us about yourself..."
                        className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground"
                        rows={4}
                      />
                    </div>
                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Save Changes</Button>
                  </div>
                </Card>

                <Card className="p-6 bg-card/50 border-border">
                  <h3 className="font-semibold mb-4">Privacy & Notifications</h3>
                  <div className="space-y-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4" />
                      <span className="text-sm">Make profile public</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4" />
                      <span className="text-sm">Allow comments on content</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4" />
                      <span className="text-sm">Email notifications for likes</span>
                    </label>
                  </div>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 360° Preview Modal */}
      {previewImage && (
        <PannellumViewer 
          imageUrl={previewImage} 
          onClose={() => setPreviewImage(null)} 
        />
      )}
    </div>
  )
}
