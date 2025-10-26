"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Users, TrendingUp, MessageSquare, Send, Search, Mail, Gift } from "lucide-react"
import Link from "next/link"

export default function SubscribersPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubscribers, setSelectedSubscribers] = useState<number[]>([])

  const stats = {
    totalSubscribers: 2340,
    subscribersChange: 8.1,
    newThisMonth: 190,
    newChange: -18.2,
    premiumSubscribers: 890,
    premiumChange: 12.5,
    avgEngagement: 7.4,
    engagementChange: 2.3,
  }

  const subscribers = [
    {
      id: 1,
      name: "Alex Johnson",
      avatar: "/diverse-user-avatars.png",
      joinDate: "2024-01-10",
      views: 1234,
      likes: 89,
      engagement: 8.2,
      tier: "premium",
    },
    {
      id: 2,
      name: "Sarah Williams",
      avatar: "/diverse-user-avatars.png",
      joinDate: "2024-01-05",
      views: 892,
      likes: 67,
      engagement: 7.5,
      tier: "free",
    },
    {
      id: 3,
      name: "Mike Brown",
      avatar: "/diverse-user-avatars.png",
      joinDate: "2023-12-28",
      views: 2156,
      likes: 145,
      engagement: 9.1,
      tier: "premium",
    },
    {
      id: 4,
      name: "Emma Davis",
      avatar: "/diverse-user-avatars.png",
      joinDate: "2023-12-15",
      views: 1567,
      likes: 112,
      engagement: 8.7,
      tier: "free",
    },
  ]

  const topEngaged = [
    { rank: 1, name: "Alex Johnson", views: 1234, likes: 89, engagement: 8.2 },
    { rank: 2, name: "Mike Brown", views: 2156, likes: 145, engagement: 9.1 },
    { rank: 3, name: "Emma Davis", views: 1567, likes: 112, engagement: 8.7 },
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
              <h1 className="text-3xl font-bold mb-2">Subscribers Management</h1>
              <p className="text-muted-foreground">Manage subscriber relationships and community engagement</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2 bg-transparent">
                <Mail className="w-4 h-4" />
                Send Newsletter
              </Button>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
                <Send className="w-4 h-4" />
                Send Announcement
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Subscribers</p>
                  <p className="text-3xl font-bold">{stats.totalSubscribers.toLocaleString()}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.subscribersChange}% from last period</p>
                </div>
                <Users className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">New This Month</p>
                  <p className="text-3xl font-bold">{stats.newThisMonth}</p>
                  <p className="text-xs text-red-500 mt-2">{stats.newChange}% from last period</p>
                </div>
                <TrendingUp className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Premium Subscribers</p>
                  <p className="text-3xl font-bold">{stats.premiumSubscribers}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.premiumChange}% from last period</p>
                </div>
                <Gift className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Avg. Engagement</p>
                  <p className="text-3xl font-bold">{stats.avgEngagement}%</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.engagementChange}% from last period</p>
                </div>
                <MessageSquare className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>
          </div>

          {/* Tabs */}
          <div className="mb-8 border-b border-border">
            <div className="flex gap-8">
              {["overview", "all", "engagement", "communication"].map((tab) => (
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
                <h3 className="font-semibold mb-4">Subscriber Growth</h3>
                <div className="h-48 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
                  <p>Line chart - Subscriber growth over time</p>
                </div>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-card/50 border-border">
                  <h3 className="font-semibold mb-4">Weekly Engagement</h3>
                  <div className="h-48 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
                    <p>Bar chart - Views, Likes, Comments by day</p>
                  </div>
                </Card>

                <Card className="p-6 bg-card/50 border-border">
                  <h3 className="font-semibold mb-4">Top Engaged Subscribers</h3>
                  <div className="space-y-4">
                    {topEngaged.map((sub) => (
                      <div
                        key={sub.rank}
                        className="flex items-center justify-between pb-4 border-b border-border last:border-0"
                      >
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center justify-center w-6 h-6 bg-accent text-accent-foreground rounded-full text-xs font-bold">
                            {sub.rank}
                          </span>
                          <div>
                            <p className="font-medium text-sm">{sub.name}</p>
                            <p className="text-xs text-muted-foreground">{sub.views} views</p>
                          </div>
                        </div>
                        <span className="inline-flex items-center px-2 py-1 bg-green-500/10 text-green-600 text-xs font-semibold rounded">
                          {sub.engagement}%
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* All Subscribers Tab */}
          {activeTab === "all" && (
            <div className="space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <div className="flex gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search subscribers..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                    />
                  </div>
                  <select className="px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm">
                    <option>All Tiers</option>
                    <option>Free</option>
                    <option>Premium</option>
                  </select>
                </div>

                {selectedSubscribers.length > 0 && (
                  <div className="mb-4 p-3 bg-accent/10 rounded-lg flex items-center justify-between">
                    <span className="text-sm font-medium">{selectedSubscribers.length} subscriber(s) selected</span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Send Message
                      </Button>
                      <Button size="sm" variant="outline">
                        Send Gift
                      </Button>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  {subscribers.map((sub) => (
                    <div
                      key={sub.id}
                      className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border hover:border-accent transition"
                    >
                      <input
                        type="checkbox"
                        checked={selectedSubscribers.includes(sub.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedSubscribers([...selectedSubscribers, sub.id])
                          } else {
                            setSelectedSubscribers(selectedSubscribers.filter((id) => id !== sub.id))
                          }
                        }}
                        className="w-4 h-4 rounded"
                      />
                      <img src={sub.avatar || "/placeholder.svg"} alt={sub.name} className="w-10 h-10 rounded-full" />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{sub.name}</p>
                        <p className="text-xs text-muted-foreground">Joined {sub.joinDate}</p>
                      </div>
                      <div className="flex gap-6 text-sm">
                        <div className="text-center">
                          <p className="font-medium">{sub.views}</p>
                          <p className="text-xs text-muted-foreground">Views</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium">{sub.likes}</p>
                          <p className="text-xs text-muted-foreground">Likes</p>
                        </div>
                        <div className="text-center">
                          <span className="inline-flex items-center px-2 py-1 bg-green-500/10 text-green-600 text-xs font-semibold rounded">
                            {sub.engagement}%
                          </span>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${sub.tier === "premium" ? "bg-yellow-500/10 text-yellow-600" : "bg-slate-500/10 text-slate-600"}`}
                      >
                        {sub.tier}
                      </span>
                      <Button size="sm" variant="ghost">
                        More
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {/* Engagement Tab */}
          {activeTab === "engagement" && (
            <Card className="p-6 bg-card/50 border-border">
              <h3 className="font-semibold mb-6">Engagement Metrics</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="h-48 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
                  <p>Demographics chart - Age groups</p>
                </div>
                <div className="h-48 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
                  <p>Weekly activity bar chart</p>
                </div>
              </div>
            </Card>
          )}

          {/* Communication Tab */}
          {activeTab === "communication" && (
            <div className="space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Send Announcement</h3>
                <div className="space-y-4">
                  <textarea
                    placeholder="Write your announcement message..."
                    rows={4}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground"
                  />
                  <div className="flex gap-2">
                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      Send to All Subscribers
                    </Button>
                    <Button variant="outline">Send to Premium Only</Button>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Recent Communications</h3>
                <div className="space-y-3">
                  {[
                    {
                      title: "New 360° Content Available",
                      date: "2024-01-15",
                      recipients: 2340,
                      openRate: 68,
                      clickRate: 12,
                    },
                    { title: "Premium Tier Launch", date: "2024-01-10", recipients: 2200, openRate: 75, clickRate: 18 },
                    { title: "Monthly Newsletter", date: "2024-01-05", recipients: 2100, openRate: 62, clickRate: 9 },
                  ].map((comm, idx) => (
                    <div key={idx} className="p-4 bg-background rounded-lg border border-border">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium">{comm.title}</h4>
                        <span className="text-xs text-muted-foreground">{comm.date}</span>
                      </div>
                      <div className="flex gap-6 text-sm text-muted-foreground">
                        <span>{comm.recipients} recipients</span>
                        <span>{comm.openRate}% open rate</span>
                        <span>{comm.clickRate}% click rate</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
