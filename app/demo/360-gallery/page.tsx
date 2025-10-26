"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Move3D, Search, Eye, Heart } from "lucide-react"
import Link from "next/link"

export default function GalleryDemo() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [sortBy, setSortBy] = useState("newest")

  const panoramas = [
    {
      id: 1,
      title: "Mountain Sunrise Adventure",
      category: "Nature",
      views: 12450,
      likes: 892,
      date: "2024-01-15",
      thumbnail: "/mountain-panorama.png",
      description: "Breathtaking sunrise over the mountain peaks",
    },
    {
      id: 2,
      title: "Ocean Beach Paradise",
      category: "Nature",
      views: 9823,
      likes: 756,
      date: "2024-01-14",
      thumbnail: "/beach-sunset.png",
      description: "Serene beach with crystal clear waters",
    },
    {
      id: 3,
      title: "Urban City Exploration",
      category: "Urban",
      views: 8456,
      likes: 634,
      date: "2024-01-13",
      thumbnail: "/vibrant-urban-cityscape.png",
      description: "Vibrant city streets and architecture",
    },
    {
      id: 4,
      title: "Forest Walk Experience",
      category: "Nature",
      views: 5234,
      likes: 412,
      date: "2024-01-12",
      thumbnail: "/lush-forest-path.png",
      description: "Peaceful forest path surrounded by nature",
    },
  ]

  const filteredPanoramas = panoramas.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const currentPanorama = filteredPanoramas[selectedIndex] || panoramas[0]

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
          <h1 className="text-3xl font-bold mb-2">360° Panorama Gallery</h1>
          <p className="text-muted-foreground mb-8">Browse and explore immersive 360° panorama collection</p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Featured Viewer */}
            <div className="md:col-span-2 space-y-6">
              <Card className="p-0 bg-card/50 border-border overflow-hidden">
                <div className="aspect-video bg-black rounded-lg flex items-center justify-center">
                  <img
                    src={currentPanorama.thumbnail || "/placeholder.svg"}
                    alt={currentPanorama.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Card>

              {/* Panorama Info */}
              <Card className="p-6 bg-card/50 border-border">
                <h2 className="text-2xl font-bold mb-2">{currentPanorama.title}</h2>
                <p className="text-muted-foreground mb-4">{currentPanorama.description}</p>
                <div className="flex gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-accent" />
                    <span>{currentPanorama.views.toLocaleString()} views</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-accent" />
                    <span>{currentPanorama.likes.toLocaleString()} likes</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">{currentPanorama.date}</span>
                  </div>
                </div>
              </Card>

              {/* Gallery Instructions */}
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">How to Use</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Desktop Controls</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>Click and drag to look around</li>
                      <li>Scroll to zoom</li>
                      <li>F for fullscreen</li>
                      <li>R to reset</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Mobile Controls</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>Touch and drag to look around</li>
                      <li>Pinch to zoom</li>
                      <li>Tap fullscreen</li>
                      <li>VR headset support</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              {/* Filters */}
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Filters</h3>
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                    />
                  </div>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                  >
                    <option value="all">All Categories</option>
                    <option value="Nature">Nature</option>
                    <option value="Urban">Urban</option>
                    <option value="Travel">Travel</option>
                  </select>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                  >
                    <option value="newest">Newest First</option>
                    <option value="popular">Most Popular</option>
                    <option value="trending">Trending</option>
                  </select>
                </div>
              </Card>

              {/* Gallery Thumbnails */}
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Gallery</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {filteredPanoramas.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedIndex(idx)}
                      className={`w-full p-3 rounded-lg border transition text-left ${
                        selectedIndex === idx
                          ? "bg-accent/10 border-accent"
                          : "bg-background border-border hover:border-accent"
                      }`}
                    >
                      <div className="flex gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Move3D className="w-6 h-6 text-accent-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{item.title}</p>
                          <p className="text-xs text-muted-foreground">{item.category}</p>
                          <p className="text-xs text-muted-foreground">{item.views.toLocaleString()} views</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </Card>

              {/* Current Selection Info */}
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Current Selection</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Title</p>
                    <p className="font-medium">{currentPanorama.title}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Category</p>
                    <p className="font-medium">{currentPanorama.category}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Views</p>
                    <p className="font-medium">{currentPanorama.views.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Likes</p>
                    <p className="font-medium">{currentPanorama.likes.toLocaleString()}</p>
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
