"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CommunityFeed } from "@/components/community-feed"
import { UserProfileCard } from "@/components/user-profile-card"
import { Search, TrendingUp } from "lucide-react"

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold mb-4">Community</h1>
          <p className="text-muted-foreground">Discover amazing 360° content from creators around the world</p>
        </div>
      </header>

      {/* Search & Filter */}
      <div className="border-b border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search content..."
                className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground"
              />
            </div>
            <Button variant="outline" className="bg-transparent border-border gap-2">
              <TrendingUp className="w-4 h-4" />
              Trending
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Feed */}
          <div className="lg:col-span-2">
            <CommunityFeed />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Featured Creator */}
            <div>
              <h3 className="font-semibold mb-4">Featured Creator</h3>
              <UserProfileCard
                username="Alex Johnson"
                avatar="/placeholder.svg?key=alex"
                bio="360° photographer & immersive content creator"
                followers={12543}
                following={234}
                contentCount={18}
                isFollowing={false}
              />
            </div>

            {/* Trending Tags */}
            <Card className="p-6 bg-card/50 border-border">
              <h3 className="font-semibold mb-4">Trending Tags</h3>
              <div className="flex flex-wrap gap-2">
                {["#360photography", "#panorama", "#immersive", "#landscape", "#travel", "#urban"].map((tag) => (
                  <Button
                    key={tag}
                    variant="outline"
                    size="sm"
                    className="bg-background text-accent border-border hover:border-accent"
                  >
                    {tag}
                  </Button>
                ))}
              </div>
            </Card>

            {/* Stats */}
            <Card className="p-6 bg-card/50 border-border">
              <h3 className="font-semibold mb-4">Platform Stats</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Content</p>
                  <p className="text-2xl font-bold">45.2K</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Active Users</p>
                  <p className="text-2xl font-bold">12.8K</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Views</p>
                  <p className="text-2xl font-bold">2.3M</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
