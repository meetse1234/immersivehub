"use client"

import { Button } from "@/components/ui/button"
import { BarChart3, Users, DollarSign, TrendingUp, Upload, Settings } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function CreatorDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  // Mock creator data
  const creatorStats = {
    channelName: "Alex Travel",
    subscribers: "2.5M",
    totalViews: "125M",
    totalEarnings: "$45,230",
    monthlyEarnings: "$3,850",
    premiumSubscribers: "125K",
    freeSubscribers: "2.375M",
  }

  // Mock revenue data
  const revenueBreakdown = [
    { source: "Premium Subscriptions", amount: "$2,450", percentage: 63 },
    { source: "Ad Revenue", amount: "$980", percentage: 25 },
    { source: "Sponsorships", amount: "$420", percentage: 12 },
  ]

  // Mock recent videos
  const recentVideos = [
    {
      id: 1,
      title: "360° Tour of Tokyo Streets",
      views: "2.3M",
      likes: "45K",
      comments: "3.2K",
      uploadDate: "2 weeks ago",
      isPremium: false,
      earnings: "$1,200",
    },
    {
      id: 2,
      title: "Exploring Tokyo's Hidden Temples",
      views: "1.8M",
      likes: "38K",
      comments: "2.8K",
      uploadDate: "3 weeks ago",
      isPremium: true,
      earnings: "$850",
    },
    {
      id: 3,
      title: "Tokyo Night Life 360°",
      views: "3.1M",
      likes: "52K",
      comments: "4.1K",
      uploadDate: "1 month ago",
      isPremium: false,
      earnings: "$1,550",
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
                <BarChart3 className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="text-xl font-bold">Immersive</span>
            </Link>
            <div className="hidden md:flex items-center gap-4">
              <Link href="/channel/1">
                <Button variant="ghost" size="sm">
                  View Channel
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
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">{creatorStats.channelName}</h1>
              <p className="text-muted-foreground">Creator Dashboard & Monetization</p>
            </div>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
              <Upload className="w-4 h-4" />
              Upload Content
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-4 bg-background border border-border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Subscribers</p>
              <p className="text-2xl font-bold">{creatorStats.subscribers}</p>
            </div>
            <div className="p-4 bg-background border border-border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Total Views</p>
              <p className="text-2xl font-bold">{creatorStats.totalViews}</p>
            </div>
            <div className="p-4 bg-background border border-border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Monthly Earnings</p>
              <p className="text-2xl font-bold text-accent">{creatorStats.monthlyEarnings}</p>
            </div>
            <div className="p-4 bg-background border border-border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Total Earnings</p>
              <p className="text-2xl font-bold text-accent">{creatorStats.totalEarnings}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="sticky top-16 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab("overview")}
              className={`py-4 px-2 border-b-2 font-semibold text-sm transition ${
                activeTab === "overview"
                  ? "border-accent text-foreground"
                  : "border-transparent text-muted-foreground hover:border-border"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("monetization")}
              className={`py-4 px-2 border-b-2 font-semibold text-sm transition ${
                activeTab === "monetization"
                  ? "border-accent text-foreground"
                  : "border-transparent text-muted-foreground hover:border-border"
              }`}
            >
              Monetization
            </button>
            <button
              onClick={() => setActiveTab("content")}
              className={`py-4 px-2 border-b-2 font-semibold text-sm transition ${
                activeTab === "content"
                  ? "border-accent text-foreground"
                  : "border-transparent text-muted-foreground hover:border-border"
              }`}
            >
              Content
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* Subscriber Breakdown */}
              <div className="p-6 border border-border rounded-lg bg-card/50">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Users className="w-6 h-6 text-accent" />
                  Subscriber Breakdown
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 bg-background border border-border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Free Subscribers</p>
                    <p className="text-3xl font-bold">{creatorStats.freeSubscribers}</p>
                    <p className="text-xs text-muted-foreground mt-2">95% of total</p>
                  </div>
                  <div className="p-4 bg-background border border-border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Premium Subscribers</p>
                    <p className="text-3xl font-bold text-accent">{creatorStats.premiumSubscribers}</p>
                    <p className="text-xs text-muted-foreground mt-2">5% of total</p>
                  </div>
                </div>
              </div>

              {/* Growth Chart */}
              <div className="p-6 border border-border rounded-lg bg-card/50">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-accent" />
                  Growth Trend
                </h2>
                <div className="h-64 bg-background border border-border rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Chart visualization would go here</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "monetization" && (
            <div className="space-y-8">
              {/* Revenue Breakdown */}
              <div className="p-6 border border-border rounded-lg bg-card/50">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <DollarSign className="w-6 h-6 text-accent" />
                  Revenue Breakdown
                </h2>
                <div className="space-y-4">
                  {revenueBreakdown.map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold">{item.source}</span>
                        <span className="text-accent font-bold">{item.amount}</span>
                      </div>
                      <div className="w-full bg-background border border-border rounded-full h-2">
                        <div className="bg-accent h-2 rounded-full" style={{ width: `${item.percentage}%` }}></div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{item.percentage}% of revenue</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Monetization Settings */}
              <div className="p-6 border border-border rounded-lg bg-card/50">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Settings className="w-6 h-6 text-accent" />
                  Monetization Settings
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-background border border-border rounded-lg">
                    <div>
                      <p className="font-semibold">Premium Content Tier</p>
                      <p className="text-sm text-muted-foreground">Enable premium-only videos</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-background border border-border rounded-lg">
                    <div>
                      <p className="font-semibold">Ad Revenue Sharing</p>
                      <p className="text-sm text-muted-foreground">Earn from ads on free content</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-background border border-border rounded-lg">
                    <div>
                      <p className="font-semibold">Sponsorship Opportunities</p>
                      <p className="text-sm text-muted-foreground">Allow brand partnerships</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "content" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Recent Videos</h2>
              <div className="space-y-4">
                {recentVideos.map((video) => (
                  <div
                    key={video.id}
                    className="p-4 border border-border rounded-lg bg-card/50 hover:bg-card transition"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg">{video.title}</h3>
                          {video.isPremium && (
                            <span className="text-xs font-semibold bg-accent text-accent-foreground px-2 py-1 rounded">
                              Premium
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{video.uploadDate}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-accent">{video.earnings}</p>
                        <p className="text-xs text-muted-foreground">Earnings</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Views</p>
                        <p className="font-semibold">{video.views}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Likes</p>
                        <p className="font-semibold">{video.likes}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Comments</p>
                        <p className="font-semibold">{video.comments}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
