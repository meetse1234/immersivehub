"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Search, Play, Zap, TrendingUp } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // Mock featured creators
  const featuredCreators = [
    {
      id: 1,
      name: "Alex Travel",
      handle: "@alextravel",
      subscribers: "2.5M",
      avatar: "/travel-vlogger-avatar.jpg",
      banner: "/mountain-landscape-360.jpg",
      verified: true,
    },
    {
      id: 2,
      name: "Urban Explorer",
      handle: "@urbanexplorer",
      subscribers: "1.8M",
      avatar: "/urban-explorer-avatar.jpg",
      banner: "/city-skyline-360.jpg",
      verified: true,
    },
    {
      id: 3,
      name: "Nature Lens",
      handle: "@naturelens",
      subscribers: "3.2M",
      avatar: "/nature-photographer-avatar.jpg",
      banner: "/forest-nature-360.jpg",
      verified: true,
    },
    {
      id: 4,
      name: "Tech Vlogger",
      handle: "@techvlogger",
      subscribers: "1.5M",
      avatar: "/tech-vlogger-avatar.jpg",
      banner: "/tech-setup-360.jpg",
      verified: false,
    },
  ]

  // Mock trending content
  const trendingContent = [
    {
      id: 1,
      title: "360° Tour of Tokyo Streets",
      creator: "Alex Travel",
      views: "2.3M",
      thumbnail: "/tokyo-street-360.jpg",
      isPremium: false,
    },
    {
      id: 2,
      title: "Underwater Coral Reef Experience",
      creator: "Nature Lens",
      views: "1.8M",
      thumbnail: "/coral-reef-360.jpg",
      isPremium: true,
    },
    {
      id: 3,
      title: "NYC Rooftop Sunset",
      creator: "Urban Explorer",
      views: "3.1M",
      thumbnail: "/nyc-rooftop-360.jpg",
      isPremium: false,
    },
    {
      id: 4,
      title: "Amazon Rainforest Walk",
      creator: "Nature Lens",
      views: "2.9M",
      thumbnail: "/rainforest-360.jpg",
      isPremium: true,
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="text-xl font-bold">Immersive</span>
            </Link>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search creators, channels..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4">
              <Link href="/auth/signin">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Create Channel
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <div className="w-6 h-6 flex flex-col justify-center gap-1.5">
                <div className="w-full h-0.5 bg-foreground"></div>
                <div className="w-full h-0.5 bg-foreground"></div>
                <div className="w-full h-0.5 bg-foreground"></div>
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 border-t border-border">
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-full text-sm"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Link href="/auth/signin" className="flex-1">
                  <Button variant="ghost" size="sm" className="w-full">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/signup" className="flex-1">
                  <Button size="sm" className="w-full flex-1 bg-accent hover:bg-accent/90 text-accent-foreground">
                    Create Channel
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-balance">
                Explore 360° Content from Your Favorite <span className="text-accent">Creators</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Subscribe to channels, discover immersive 360° videos and photos, and support creators with free and
                premium content.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/creators">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
                    Explore Creators <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button size="lg" variant="outline" className="border-border hover:bg-card bg-transparent">
                    Start Your Channel
                  </Button>
                </Link>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl border border-border flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(96,165,250,0.1),transparent_70%)]"></div>
              <div className="relative z-10 text-center">
                <Play className="w-24 h-24 text-accent mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">360° Content Hub</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Creators Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">Featured Creators</h2>
              <p className="text-muted-foreground">Subscribe to top 360° content creators</p>
            </div>
            <Link href="/creators" className="text-accent hover:text-accent/80 transition flex items-center gap-2">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCreators.map((creator) => (
              <div key={creator.id} className="group cursor-pointer">
                <Link href={`/channel/${creator.id}`}>
                  {/* Banner */}
                  <div className="relative h-32 rounded-xl overflow-hidden mb-4 border border-border">
                    <img
                      src={creator.banner || "/placeholder.svg"}
                      alt={creator.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>

                  {/* Creator Info */}
                  <div className="flex items-start gap-3">
                    <img
                      src={creator.avatar || "/placeholder.svg"}
                      alt={creator.name}
                      className="w-12 h-12 rounded-full border border-border"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <h3 className="font-semibold truncate">{creator.name}</h3>
                        {creator.verified && <span className="text-accent text-xs">✓</span>}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{creator.handle}</p>
                      <p className="text-xs text-muted-foreground mt-1">{creator.subscribers} subscribers</p>
                    </div>
                  </div>
                </Link>

                <Link href={`/channel/${creator.id}`} className="w-full block mt-4">
                  <Button size="sm" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    Subscribe
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Content Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-accent" />
              <h2 className="text-4xl font-bold">Trending Now</h2>
            </div>
            <Link href="/creators" className="text-accent hover:text-accent/80 transition flex items-center gap-2">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingContent.map((content) => (
              <Link key={content.id} href={`/viewer`}>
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
                    {content.isPremium && (
                      <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-semibold">
                        Premium
                      </div>
                    )}
                  </div>

                  {/* Content Info */}
                  <h3 className="font-semibold line-clamp-2 mb-2 group-hover:text-accent transition">
                    {content.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{content.creator}</p>
                  <p className="text-xs text-muted-foreground mt-1">{content.views} views</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Share Your 360° Content?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Create your channel, upload immersive content, and earn from free and premium subscribers.
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
              Create Channel Free <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Browse</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/creators" className="hover:text-accent transition">
                    Creators
                  </Link>
                </li>
                <li>
                  <Link href="/creators" className="hover:text-accent transition">
                    Trending
                  </Link>
                </li>
                <li>
                  <Link href="/creators" className="hover:text-accent transition">
                    Categories
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Creator</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/auth/signup" className="hover:text-accent transition">
                    Create Channel
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/analytics" className="hover:text-accent transition">
                    Monetization
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/analytics" className="hover:text-accent transition">
                    Analytics
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-accent transition">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-accent transition">
                    API Docs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-accent transition">
                    Support
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-accent transition">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-accent transition">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-accent transition">
                    Cookies
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2025 Immersive. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-accent transition">
                Twitter
              </Link>
              <Link href="#" className="hover:text-accent transition">
                GitHub
              </Link>
              <Link href="#" className="hover:text-accent transition">
                LinkedIn
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
