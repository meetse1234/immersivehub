"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Share2, Eye } from "lucide-react"
import { useState } from "react"

interface FeedItem {
  id: string
  author: string
  avatar: string
  title: string
  thumbnail: string
  views: number
  likes: number
  comments: number
  timestamp: string
}

interface CommunityFeedProps {
  items?: FeedItem[]
}

export function CommunityFeed({ items = [] }: CommunityFeedProps) {
  const mockItems: FeedItem[] =
    items.length > 0
      ? items
      : [
          {
            id: "1",
            author: "Alex Johnson",
            avatar: "/placeholder.svg?key=alex",
            title: "Mountain Panorama - 8K Resolution",
            thumbnail: "/placeholder.svg?key=mountain",
            views: 2341,
            likes: 156,
            comments: 23,
            timestamp: "2 days ago",
          },
          {
            id: "2",
            author: "Sarah Chen",
            avatar: "/placeholder.svg?key=sarah",
            title: "Urban Cityscape at Sunset",
            thumbnail: "/placeholder.svg?key=urban",
            views: 1892,
            likes: 134,
            comments: 18,
            timestamp: "1 week ago",
          },
          {
            id: "3",
            author: "Mike Wilson",
            avatar: "/placeholder.svg?key=mike",
            title: "Beach 360° Experience",
            thumbnail: "/placeholder.svg?key=beach",
            views: 3456,
            likes: 289,
            comments: 45,
            timestamp: "2 weeks ago",
          },
        ]

  const [likedItems, setLikedItems] = useState<string[]>([])

  const toggleLike = (itemId: string) => {
    setLikedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  return (
    <div className="w-full space-y-4">
      <h2 className="text-2xl font-bold mb-6">Community Feed</h2>

      {mockItems.map((item) => (
        <Card key={item.id} className="overflow-hidden bg-card/50 border-border hover:border-accent transition">
          <div className="flex flex-col md:flex-row gap-4 p-4">
            {/* Thumbnail */}
            <div className="md:w-48 h-32 md:h-auto flex-shrink-0 rounded-lg overflow-hidden bg-muted">
              <img src={item.thumbnail || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                {/* Author */}
                <div className="flex items-center gap-2 mb-3">
                  <img src={item.avatar || "/placeholder.svg"} alt={item.author} className="w-8 h-8 rounded-full" />
                  <div>
                    <p className="font-medium text-sm">{item.author}</p>
                    <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-semibold mb-2 line-clamp-2">{item.title}</h3>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{item.views.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    <span>{item.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{item.comments}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-4">
                <Button
                  size="sm"
                  onClick={() => toggleLike(item.id)}
                  className={`flex-1 gap-2 ${
                    likedItems.includes(item.id)
                      ? "bg-red-500/20 text-red-500 hover:bg-red-500/30"
                      : "bg-background text-foreground hover:bg-muted border border-border"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${likedItems.includes(item.id) ? "fill-current" : ""}`} />
                  Like
                </Button>
                <Button
                  size="sm"
                  className="flex-1 gap-2 bg-background text-foreground hover:bg-muted border border-border"
                >
                  <MessageCircle className="w-4 h-4" />
                  Comment
                </Button>
                <Button
                  size="sm"
                  className="flex-1 gap-2 bg-background text-foreground hover:bg-muted border border-border"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
