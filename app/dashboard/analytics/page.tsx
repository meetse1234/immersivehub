"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Eye, Heart, Users, Clock, TrendingUp, Download } from "lucide-react"
import Link from "next/link"

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("30d")
  const [activeTab, setActiveTab] = useState("overview")

  const stats = {
    totalViews: 125430,
    viewsChange: 12.5,
    totalLikes: 8920,
    likesChange: 18.2,
    subscribers: 2340,
    subscribersChange: 8.7,
    watchTime: 1240,
    watchTimeChange: 15.3,
  }

  const topContent = [
    {
      rank: 1,
      title: "Mountain Sunrise Adventure",
      views: 12450,
      likes: 892,
      shares: 234,
      avgWatchTime: "4m 32s",
      engagement: 7.2,
    },
    {
      rank: 2,
      title: "Urban City Exploration",
      views: 9823,
      likes: 756,
      shares: 189,
      avgWatchTime: "3m 45s",
      engagement: 9.1,
    },
    {
      rank: 3,
      title: "Beach Sunset Panorama",
      views: 8456,
      likes: 634,
      shares: 156,
      avgWatchTime: "5m 12s",
      engagement: 9.3,
    },
    {
      rank: 4,
      title: "Forest Walk Experience",
      views: 5234,
      likes: 412,
      shares: 98,
      avgWatchTime: "2m 18s",
      engagement: 7.8,
    },
  ]

  const deviceBreakdown = [
    { device: "Desktop", percentage: 45, views: 56494 },
    { device: "Mobile", percentage: 35, views: 43901 },
    { device: "Tablet", percentage: 15, views: 18815 },
    { device: "VR Headset", percentage: 5, views: 6272 },
  ]

  const geographic = [
    { country: "United States", views: 45230, percentage: 36 },
    { country: "India", views: 28150, percentage: 22 },
    { country: "United Kingdom", views: 18920, percentage: 15 },
    { country: "Canada", views: 12340, percentage: 10 },
    { country: "Australia", views: 8790, percentage: 7 },
    { country: "Others", views: 12000, percentage: 10 },
  ]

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
          {/* Page Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
              <p className="text-muted-foreground">Track performance metrics of your 360° content</p>
            </div>
            <div className="flex gap-2">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
              >
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
                <option value="1y">Last Year</option>
              </select>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Views</p>
                  <p className="text-3xl font-bold">{stats.totalViews.toLocaleString()}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.viewsChange}% from last period</p>
                </div>
                <Eye className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Likes</p>
                  <p className="text-3xl font-bold">{stats.totalLikes.toLocaleString()}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.likesChange}% from last period</p>
                </div>
                <Heart className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Subscribers</p>
                  <p className="text-3xl font-bold">{stats.subscribers.toLocaleString()}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.subscribersChange}% from last period</p>
                </div>
                <Users className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Watch Time (hours)</p>
                  <p className="text-3xl font-bold">{stats.watchTime.toLocaleString()}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.watchTimeChange}% from last period</p>
                </div>
                <Clock className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>
          </div>

          {/* Tabs */}
          <div className="mb-8 border-b border-border">
            <div className="flex gap-8">
              {["overview", "content", "audience", "realtime"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 font-medium transition capitalize ${
                    activeTab === tab
                      ? "text-accent border-b-2 border-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Views & Engagement Trend</h3>
                <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Chart visualization - Views, Likes, Shares over time</p>
                  </div>
                </div>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-card/50 border-border">
                  <h3 className="font-semibold mb-4">Device Breakdown</h3>
                  <div className="space-y-4">
                    {deviceBreakdown.map((item) => (
                      <div key={item.device}>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">{item.device}</span>
                          <span className="text-sm text-muted-foreground">{item.percentage}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-accent h-2 rounded-full" style={{ width: `${item.percentage}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6 bg-card/50 border-border">
                  <h3 className="font-semibold mb-4">Geographic Distribution</h3>
                  <div className="space-y-3">
                    {geographic.map((item) => (
                      <div key={item.country} className="flex items-center justify-between">
                        <span className="text-sm">{item.country}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-muted rounded-full h-2">
                            <div className="bg-accent h-2 rounded-full" style={{ width: `${item.percentage}%` }} />
                          </div>
                          <span className="text-sm text-muted-foreground w-12 text-right">{item.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* Content Performance Tab */}
          {activeTab === "content" && (
            <Card className="p-6 bg-card/50 border-border">
              <h3 className="font-semibold mb-6">Top Performing Content</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-sm">Rank</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Title</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Views</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Likes</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Shares</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Avg Watch Time</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Engagement %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topContent.map((item) => (
                      <tr key={item.rank} className="border-b border-border hover:bg-muted/30 transition">
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center justify-center w-6 h-6 bg-accent text-accent-foreground rounded-full text-xs font-bold">
                            {item.rank}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm">{item.title}</td>
                        <td className="py-3 px-4 text-sm">{item.views.toLocaleString()}</td>
                        <td className="py-3 px-4 text-sm">{item.likes.toLocaleString()}</td>
                        <td className="py-3 px-4 text-sm">{item.shares.toLocaleString()}</td>
                        <td className="py-3 px-4 text-sm">{item.avgWatchTime}</td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center px-2 py-1 bg-green-500/10 text-green-600 text-xs font-semibold rounded">
                            {item.engagement}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {/* Audience Tab */}
          {activeTab === "audience" && (
            <div className="space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Audience Demographics</h3>
                <div className="space-y-4">
                  {[
                    { age: "13-17", percentage: 12 },
                    { age: "18-24", percentage: 28 },
                    { age: "25-34", percentage: 35 },
                    { age: "35-44", percentage: 18 },
                    { age: "45+", percentage: 7 },
                  ].map((item) => (
                    <div key={item.age}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">{item.age} years</span>
                        <span className="text-sm text-muted-foreground">{item.percentage}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-accent h-2 rounded-full" style={{ width: `${item.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Weekly Viewing Patterns</h3>
                <div className="h-48 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
                  <p>Bar chart - Views by day of week</p>
                </div>
              </Card>
            </div>
          )}

          {/* Real-time Tab */}
          {activeTab === "realtime" && (
            <Card className="p-6 bg-card/50 border-border">
              <h3 className="font-semibold mb-6">Real-time Activity</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="p-6 bg-background rounded-lg border border-border text-center">
                  <p className="text-sm text-muted-foreground mb-2">Live Viewers</p>
                  <p className="text-4xl font-bold text-accent">1,234</p>
                </div>
                <div className="p-6 bg-background rounded-lg border border-border text-center">
                  <p className="text-sm text-muted-foreground mb-2">Views This Hour</p>
                  <p className="text-4xl font-bold text-accent">3,456</p>
                </div>
              </div>

              <h4 className="font-semibold mb-4">Recent Activity</h4>
              <div className="space-y-3">
                {[
                  { action: "User viewed", content: "Mountain Sunrise Adventure", time: "2 minutes ago" },
                  { action: "User liked", content: "Urban City Exploration", time: "5 minutes ago" },
                  { action: "User shared", content: "Beach Sunset Panorama", time: "8 minutes ago" },
                  { action: "User subscribed", content: "Your channel", time: "12 minutes ago" },
                  { action: "User downloaded", content: "Forest Walk Experience", time: "15 minutes ago" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-background rounded-lg border border-border"
                  >
                    <div>
                      <p className="text-sm font-medium">{item.action}</p>
                      <p className="text-xs text-muted-foreground">{item.content}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{item.time}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
