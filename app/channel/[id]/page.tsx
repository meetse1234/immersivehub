"use client"

import { Button } from "@/components/ui/button"
import { Bell, Share2, MoreVertical, Play, Lock } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function ChannelPage({ params }: { params: { id: string } }) {
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  // Mock channel data
  const channel = {
    id: params.id,
    name: "Alex Travel",
    handle: "@alextravel",
    subscribers: "2.5M",
    verified: true,
    banner: "/placeholder.svg?key=baaen",
    avatar: "/placeholder.svg?key=zrioy",
    description:
      "Welcome to Alex Travel! I explore the world in 360° and share immersive experiences from the most beautiful places on Earth. Subscribe for weekly 360° travel content.",
    joinedDate: "Joined Jan 2020",
    totalViews: "125M",
    contentCount: 342,
  }

  // Mock content
  const channelContent = [
    {
      id: 1,
      title: "360° Tour of Tokyo Streets",
      views: "2.3M",
      date: "2 weeks ago",
      thumbnail: "/placeholder.svg?key=0a6ly",
      isPremium: false,
      duration: "12:45",
    },
    {
      id: 2,
      title: "Exploring Tokyo's Hidden Temples",
      views: "1.8M",
      date: "3 weeks ago",
      thumbnail: "/placeholder.svg?key=gekku",
      isPremium: true,
      duration: "18:30",
    },
    {
      id: 3,
      title: "Tokyo Night Life 360°",
      views: "3.1M",
      date: "1 month ago",
      thumbnail: "/placeholder.svg?key=585ir",
      isPremium: false,
      duration: "15:20",
    },
    {
      id: 4,
      title: "Shibuya Crossing Experience",
      views: "2.9M",
      date: "1 month ago",
      thumbnail: "/placeholder.svg?key=u2vse",
      isPremium: true,
      duration: "10:15",
    },
    {
      id: 5,
      title: "Mount Fuji 360° View",
      views: "4.2M",
      date: "2 months ago",
      thumbnail: "/placeholder.svg?key=abcde",
      isPremium: false,
      duration: "14:00",
    },
    {
      id: 6,
      title: "Japanese Countryside Tour",
      views: "1.5M",
      date: "2 months ago",
      thumbnail: "/placeholder.svg?key=fghij",
      isPremium: true,
      duration: "20:45",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Play className="w-5 h-5 text-accent-foreground" />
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

      {/* Channel Header */}
      <section className="pt-20">
        {/* Banner */}
        <div className="relative h-48 md:h-64 bg-gradient-to-br from-primary/20 to-accent/20 border-b border-border overflow-hidden">
          <img src={channel.banner || "/placeholder.svg"} alt={channel.name} className="w-full h-full object-cover" />
        </div>

        {/* Channel Info */}
        <div className="px-4 sm:px-6 lg:px-8 py-8 bg-card/50 border-b border-border">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
              {/* Avatar */}
              <img
                src={channel.avatar || "/placeholder.svg"}
                alt={channel.name}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-border -mt-16 md:-mt-20"
              />

              {/* Channel Details */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h1 className="text-3xl md:text-4xl font-bold">{channel.name}</h1>
                  {channel.verified && <span className="text-accent text-xl">✓</span>}
                </div>
                <p className="text-muted-foreground mb-4">{channel.handle}</p>
                <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-4">
                  <span>{channel.subscribers} subscribers</span>
                  <span>{channel.contentCount} videos</span>
                  <span>{channel.totalViews} total views</span>
                  <span>{channel.joinedDate}</span>
                </div>
                <p className="text-foreground max-w-2xl mb-6">{channel.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 w-full md:w-auto">
                <Button
                  size="lg"
                  onClick={() => setIsSubscribed(!isSubscribed)}
                  className={`${
                    isSubscribed
                      ? "bg-card border border-border hover:bg-card/80"
                      : "bg-accent hover:bg-accent/90 text-accent-foreground"
                  }`}
                >
                  {isSubscribed ? "Subscribed" : "Subscribe"}
                </Button>
                <div className="flex gap-2">
                  <Button size="lg" variant="outline" className="flex-1 border-border bg-transparent">
                    <Bell className="w-4 h-4 mr-2" />
                    Notify
                  </Button>
                  <Button size="lg" variant="outline" className="flex-1 border-border bg-transparent">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  <button
                    onClick={() => setShowMenu(!showMenu)}
                    className="p-3 hover:bg-card rounded-lg border border-border transition"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="sticky top-16 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button className="py-4 px-2 border-b-2 border-accent font-semibold text-sm">Videos</button>
            <button className="py-4 px-2 border-b-2 border-transparent hover:border-border font-semibold text-sm text-muted-foreground">
              Playlists
            </button>
            <button className="py-4 px-2 border-b-2 border-transparent hover:border-border font-semibold text-sm text-muted-foreground">
              About
            </button>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {channelContent.map((content) => (
              <Link key={content.id} href={`/watch/${content.id}`}>
                <div className="group cursor-pointer">
                  {/* Thumbnail */}
                  <div className="relative h-40 rounded-xl overflow-hidden mb-4 border border-border bg-card">
                    <img
                      src={content.thumbnail || "/placeholder.svg"}
                      alt={content.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition flex items-center justify-center">
                      <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition" />
                    </div>

                    {/* Duration */}
                    <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-semibold">
                      {content.duration}
                    </div>

                    {/* Premium Badge */}
                    {content.isPremium && (
                      <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        Premium
                      </div>
                    )}
                  </div>

                  {/* Content Info */}
                  <h3 className="font-semibold line-clamp-2 mb-2 group-hover:text-accent transition">
                    {content.title}
                  </h3>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{content.views} views</span>
                    <span>{content.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
