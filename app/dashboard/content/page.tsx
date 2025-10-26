"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Eye, Heart, Share2, MoreVertical, Search, Download, Edit, LinkIcon, Move3D, Upload, Calendar, FileImage, FileVideo } from "lucide-react"
import Link from "next/link"
import { useUploads } from "@/components/uploads-context"
import { PannellumViewer } from "@/components/pannellum-viewer"
import { Navigation } from "@/components/navigation"
import { useToast } from "@/components/toast"
import { Floating360Indicator, Interactive360Indicator, Badge360Indicator } from "@/components/360-indicator"

export default function ContentManagementPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [visibility, setVisibility] = useState("all")
  const [sortBy, setSortBy] = useState("newest")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [showUploadedOnly, setShowUploadedOnly] = useState(false)
  
  const toast = useToast()
  
  // Get uploaded files from context
  const uploads = (() => {
    try {
      return useUploads()
    } catch (e) {
      return null
    }
  })()

  // Combine uploaded files with mock data for demonstration
  const uploadedFiles = uploads?.files || []
  const mockContent = [
    {
      id: 1,
      title: "Mountain Sunrise Adventure",
      type: "360° Photo",
      views: 2341,
      likes: 156,
      shares: 45,
      date: "2024-01-15",
      visibility: "public",
      category: "nature",
      thumbnail: "/mountain-panorama.png",
      isPremium: false,
      fileSize: "45.2 MB",
    },
    {
      id: 2,
      title: "Urban City Exploration",
      type: "360° Video",
      views: 1892,
      likes: 134,
      shares: 32,
      date: "2024-01-10",
      visibility: "public",
      category: "urban",
      thumbnail: "/vibrant-urban-cityscape.png",
      isPremium: true,
      fileSize: "128.5 MB",
    },
  ]

  // Convert uploaded files to content format
  const uploadedContent = uploadedFiles.map((file, index) => ({
    id: `uploaded-${file.id}`,
    title: file.name.replace(/\.[^/.]+$/, ""), // Remove file extension
    type: file.type === "image" ? "360° Photo" : "360° Video",
    views: file.views,
    likes: Math.floor(Math.random() * 100),
    shares: Math.floor(Math.random() * 50),
    date: new Date(file.created).toISOString().split('T')[0],
    visibility: file.isPublic ? "public" : "private",
    category: "nature", // Default category
    thumbnail: file.thumbnail,
    isPremium: false,
    fileSize: `${file.size} MB`,
    isUploaded: true, // Flag to identify uploaded files
  }))

  const contentList = [...uploadedContent, ...mockContent]

  const filteredContent = contentList.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = category === "all" || item.category === category
    const matchesVisibility = visibility === "all" || item.visibility === visibility
    const matchesUploadedFilter = !showUploadedOnly || item.isUploaded
    
    return matchesSearch && matchesCategory && matchesVisibility && matchesUploadedFilter
  })

  const handleDeleteContent = (id: string) => {
    if (id.startsWith('uploaded-')) {
      const fileId = id.replace('uploaded-', '')
      uploads?.removeFile(fileId)
      toast.success("Content deleted successfully!")
    } else {
      toast.info("Mock content cannot be deleted")
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation 
        user={{ name: "Alex Johnson", email: "alex@example.com" }}
        showSearch={true}
      />

      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Content Management</h1>
              <p className="text-muted-foreground">Manage your 360° photos and videos</p>
            </div>
            <Link href="/dashboard/upload">
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white gap-2">
                <Upload className="w-4 h-4" />
                Upload Content
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-4 bg-card/50 border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <FileImage className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Photos</p>
                  <p className="text-xl font-bold">{uploadedContent.filter(c => c.type === "360° Photo").length}</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/10 rounded-lg">
                  <FileVideo className="w-5 h-5 text-purple-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Videos</p>
                  <p className="text-xl font-bold">{uploadedContent.filter(c => c.type === "360° Video").length}</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 rounded-lg">
                  <Eye className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Views</p>
                  <p className="text-xl font-bold">{uploadedContent.reduce((sum, c) => sum + c.views, 0)}</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-500/10 rounded-lg">
                  <Calendar className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-xl font-bold">{uploadedContent.filter(c => {
                    const created = new Date(c.date)
                    const now = new Date()
                    return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear()
                  }).length}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Filters & Search */}
          <Card className="p-6 bg-card/50 border-border mb-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by title or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                />
              </div>

              {/* My Uploads Filter */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="my-uploads"
                  checked={showUploadedOnly}
                  onChange={(e) => setShowUploadedOnly(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <label htmlFor="my-uploads" className="text-sm font-medium cursor-pointer">
                  My Uploads Only
                </label>
              </div>

              {/* Category Filter */}
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
              >
                <option value="all">All Categories</option>
                <option value="nature">Nature</option>
                <option value="urban">Urban</option>
                <option value="travel">Travel</option>
                <option value="architecture">Architecture</option>
              </select>

              {/* Visibility Filter */}
              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value)}
                className="px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
              >
                <option value="all">All Visibility</option>
                <option value="public">Public</option>
                <option value="unlisted">Unlisted</option>
                <option value="private">Private</option>
              </select>

              {/* Sort By */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="most-viewed">Most Viewed</option>
                <option value="most-liked">Most Liked</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>
          </Card>

          {/* Content Grid */}
          {filteredContent.length > 0 ? (
            <div className={viewMode === "grid" ? "grid md:grid-cols-3 gap-6" : "space-y-4"}>
              {filteredContent.map((item) => (
                <Interactive360Indicator key={item.id}>
                  <Card
                    className={`overflow-hidden bg-card/50 border-border hover:border-accent transition ${viewMode === "list" ? "flex" : ""}`}
                  >
                    {/* Thumbnail */}
                    <div
                      className={`relative ${viewMode === "list" ? "w-32 h-32 flex-shrink-0" : "h-48"} bg-muted overflow-hidden`}
                    >
                      <img
                        src={item.thumbnail || "/placeholder.svg"}
                        alt={item.title}
                        className="w-full h-full object-cover hover:scale-105 transition"
                      />
                      
                      {/* 360° Indicator for uploaded content */}
                      {item.isUploaded && (
                        <Floating360Indicator position="top-left" />
                      )}
                      
                      <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition flex items-center justify-center gap-2">
                        {item.isUploaded && item.type === "360° Photo" ? (
                          <Button 
                            size="sm" 
                            variant="secondary"
                            onClick={() => setPreviewImage(item.thumbnail)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        ) : (
                          <Button size="sm" variant="secondary">
                            <Edit className="w-4 h-4" />
                          </Button>
                        )}
                        <Button size="sm" variant="secondary">
                          <LinkIcon className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Enhanced Badges */}
                      <div className="absolute top-2 left-2 flex flex-col gap-2">
                        {item.isUploaded ? (
                          <Badge360Indicator variant="default" />
                        ) : (
                          <span className="px-2 py-1 bg-accent/90 text-accent-foreground text-xs font-semibold rounded">
                            {item.type}
                          </span>
                        )}
                        {item.isPremium && (
                          <span className="px-2 py-1 bg-yellow-500/90 text-white text-xs font-semibold rounded">
                            Premium
                          </span>
                        )}
                        {item.isUploaded && (
                          <span className="px-2 py-1 bg-green-500/90 text-white text-xs font-semibold rounded">
                            Uploaded
                          </span>
                        )}
                      </div>

                      {/* View Count Overlay */}
                      <div className="absolute bottom-2 right-2 bg-black/60 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {item.views.toLocaleString()}
                      </div>
                    </div>

                  {/* Content Info */}
                  <div className={`p-4 flex-1 flex flex-col ${viewMode === "list" ? "justify-between" : ""}`}>
                    <div>
                      <h3 className="font-semibold mb-2 line-clamp-2">{item.title}</h3>
                      <div
                        className={`flex gap-4 text-sm text-muted-foreground ${viewMode === "list" ? "mb-2" : "mb-3"}`}
                      >
                        <div className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          <span>{item.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Share2 className="w-4 h-4" />
                          <span>{item.shares}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <div className="text-xs text-muted-foreground">
                        <p>{new Date(item.date).toLocaleDateString()}</p>
                        <p>{item.fileSize}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
                </Interactive360Indicator>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center bg-card/50 border-border">
              <Move3D className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="font-semibold mb-2">No content found</h3>
              <p className="text-muted-foreground mb-6">Try adjusting your filters or upload your first content</p>
              <Link href="/dashboard/upload">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Upload Your First Content
                </Button>
              </Link>
            </Card>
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
