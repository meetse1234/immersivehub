"use client"

import { Button } from "@/components/ui/button"
import { Search, Filter, Users } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function CreatorsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("trending")

  const categories = ["All", "Travel", "Nature", "Tech", "Urban", "Lifestyle", "Sports"]

  // Mock creators data
  const creators = [
    {
      id: 1,
      name: "Alex Travel",
      handle: "@alextravel",
      category: "Travel",
      subscribers: "2.5M",
      avatar: "/placeholder.svg?key=zrioy",
      banner: "/placeholder.svg?key=baaen",
      verified: true,
      description: "Exploring the world in 360°",
      contentCount: 342,
      avgViews: "1.2M",
    },
    {
      id: 2,
      name: "Urban Explorer",
      handle: "@urbanexplorer",
      category: "Urban",
      subscribers: "1.8M",
      avatar: "/placeholder.svg?key=ievei",
      banner: "/placeholder.svg?key=bsmrs",
      verified: true,
      description: "City adventures and street photography",
      contentCount: 287,
      avgViews: "890K",
    },
    {
      id: 3,
      name: "Nature Lens",
      handle: "@naturelens",
      category: "Nature",
      subscribers: "3.2M",
      avatar: "/placeholder.svg?key=36upl",
      banner: "/placeholder.svg?key=p3yp9",
      verified: true,
      description: "Wildlife and landscape 360° content",
      contentCount: 456,
      avgViews: "1.5M",
    },
    {
      id: 4,
      name: "Tech Vlogger",
      handle: "@techvlogger",
      category: "Tech",
      subscribers: "1.5M",
      avatar: "/placeholder.svg?key=amylx",
      banner: "/placeholder.svg?key=tmlvc",
      verified: false,
      description: "Tech reviews and gadget showcases",
      contentCount: 198,
      avgViews: "650K",
    },
    {
      id: 5,
      name: "Fitness Pro",
      handle: "@fitnessPro",
      category: "Sports",
      subscribers: "980K",
      avatar: "/placeholder.svg?key=qwert",
      banner: "/placeholder.svg?key=asdfg",
      verified: false,
      description: "Workout routines in immersive 360°",
      contentCount: 156,
      avgViews: "420K",
    },
    {
      id: 6,
      name: "Food Explorer",
      handle: "@foodexplorer",
      category: "Lifestyle",
      subscribers: "1.2M",
      avatar: "/placeholder.svg?key=zxcvb",
      banner: "/placeholder.svg?key=hjkl",
      verified: true,
      description: "Culinary adventures around the globe",
      contentCount: 234,
      avgViews: "780K",
    },
  ]

  const filteredCreators = creators.filter((creator) => {
    const matchesSearch =
      creator.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.handle.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      selectedCategory === "all" || creator.category.toLowerCase() === selectedCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="text-xl font-bold">Immersive</span>
            </Link>
            <div className="hidden md:flex items-center gap-4">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Create Channel
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Discover Creators</h1>
          <p className="text-muted-foreground mb-8">Find and subscribe to your favorite 360° content creators</p>

          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search creators by name or handle..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-background border border-border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-semibold">Category:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category.toLowerCase())}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    selectedCategory === category.toLowerCase()
                      ? "bg-accent text-accent-foreground"
                      : "bg-card border border-border hover:border-accent"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div className="mt-6 flex items-center gap-4">
            <span className="text-sm font-semibold">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="trending">Trending</option>
              <option value="subscribers">Most Subscribers</option>
              <option value="new">Newest</option>
              <option value="views">Most Views</option>
            </select>
          </div>
        </div>
      </section>

      {/* Creators Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {filteredCreators.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCreators.map((creator) => (
                <Link key={creator.id} href={`/channel/${creator.id}`}>
                  <div className="group cursor-pointer h-full">
                    {/* Banner */}
                    <div className="relative h-40 rounded-xl overflow-hidden mb-4 border border-border">
                      <img
                        src={creator.banner || "/placeholder.svg"}
                        alt={creator.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>

                    {/* Creator Info */}
                    <div className="flex items-start gap-4 mb-4">
                      <img
                        src={creator.avatar || "/placeholder.svg"}
                        alt={creator.name}
                        className="w-16 h-16 rounded-full border-2 border-border"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <h3 className="font-bold text-lg">{creator.name}</h3>
                          {creator.verified && <span className="text-accent text-sm">✓</span>}
                        </div>
                        <p className="text-sm text-muted-foreground">{creator.handle}</p>
                        <p className="text-xs text-muted-foreground mt-1">{creator.category}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{creator.description}</p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-card/50 rounded-lg border border-border">
                      <div>
                        <p className="text-xs text-muted-foreground">Subscribers</p>
                        <p className="font-semibold text-sm">{creator.subscribers}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Content</p>
                        <p className="font-semibold text-sm">{creator.contentCount}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Avg Views</p>
                        <p className="font-semibold text-sm">{creator.avgViews}</p>
                      </div>
                    </div>

                    <Button size="sm" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      Subscribe
                    </Button>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No creators found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
