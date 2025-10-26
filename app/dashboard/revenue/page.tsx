"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { DollarSign, Users, TrendingUp, CreditCard, Download, ArrowUpRight } from "lucide-react"
import Link from "next/link"

export default function RevenueDashboard() {
  const [timeRange, setTimeRange] = useState("30d")
  const [activeTab, setActiveTab] = useState("overview")

  const stats = {
    totalRevenue: 282200,
    revenueChange: 16.4,
    premiumSubscribers: 890,
    subscribersChange: 12.8,
    avgRevenuePerUser: 317,
    avgChange: 8.2,
    conversionRate: 7.2,
    conversionChange: 2.1,
  }

  const revenueBreakdown = [
    { source: "Premium Subscriptions", amount: 194220, percentage: 68.8 },
    { source: "Donations", amount: 56440, percentage: 20.0 },
    { source: "Ad Revenue", amount: 31540, percentage: 11.2 },
  ]

  const topEarningContent = [
    {
      rank: 1,
      title: "Mountain Sunrise Adventure",
      revenue: 4520,
      views: 12450,
      conversionRate: 8.2,
      type: "360° Photo",
    },
    {
      rank: 2,
      title: "Urban City Exploration",
      revenue: 3890,
      views: 9823,
      conversionRate: 9.1,
      type: "360° Video",
    },
    {
      rank: 3,
      title: "Beach Sunset Panorama",
      revenue: 3240,
      views: 8456,
      conversionRate: 9.3,
      type: "360° Photo",
    },
    {
      rank: 4,
      title: "Forest Walk Experience",
      revenue: 2150,
      views: 5234,
      conversionRate: 7.8,
      type: "360° Video",
    },
  ]

  const transactions = [
    { id: 1, type: "subscription", user: "John Doe", amount: 9.99, date: "2024-01-15", status: "completed" },
    { id: 2, type: "donation", user: "Jane Smith", amount: 25.0, date: "2024-01-14", status: "completed" },
    { id: 3, type: "subscription", user: "Mike Johnson", amount: 9.99, date: "2024-01-13", status: "completed" },
    { id: 4, type: "donation", user: "Sarah Williams", amount: 50.0, date: "2024-01-12", status: "completed" },
    { id: 5, type: "subscription", user: "Tom Brown", amount: 9.99, date: "2024-01-11", status: "completed" },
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
              <h1 className="text-3xl font-bold mb-2">Revenue Dashboard</h1>
              <p className="text-muted-foreground">Track your earnings from 360° content monetization</p>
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
                Export Report
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                  <p className="text-3xl font-bold">₹{(stats.totalRevenue / 1000).toFixed(1)}K</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.revenueChange}% from last period</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Premium Subscribers</p>
                  <p className="text-3xl font-bold">{stats.premiumSubscribers}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.subscribersChange}% from last period</p>
                </div>
                <Users className="w-8 h-8 text-blue-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Avg. Revenue per User</p>
                  <p className="text-3xl font-bold">₹{stats.avgRevenuePerUser}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.avgChange}% from last period</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Conversion Rate</p>
                  <p className="text-3xl font-bold">{stats.conversionRate}%</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.conversionChange}% from last period</p>
                </div>
                <CreditCard className="w-8 h-8 text-orange-500 opacity-50" />
              </div>
            </Card>
          </div>

          {/* Tabs */}
          <div className="mb-8 border-b border-border">
            <div className="flex gap-8">
              {["overview", "content", "transactions", "payouts"].map((tab) => (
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
                <h3 className="font-semibold mb-4">Revenue Trend</h3>
                <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
                  <p>Line chart - Revenue over time (Subscriptions, Donations, Ads)</p>
                </div>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-card/50 border-border">
                  <h3 className="font-semibold mb-4">Revenue Breakdown</h3>
                  <div className="space-y-4">
                    {revenueBreakdown.map((item) => (
                      <div key={item.source}>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">{item.source}</span>
                          <span className="text-sm text-muted-foreground">{item.percentage}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-accent h-2 rounded-full" style={{ width: `${item.percentage}%` }} />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">₹{(item.amount / 1000).toFixed(1)}K</p>
                      </div>
                    ))}
                  </div>
                </Card>

                <div className="space-y-4">
                  <Card className="p-6 bg-card/50 border-border">
                    <h4 className="font-semibold mb-3">Available Balance</h4>
                    <p className="text-3xl font-bold text-green-500 mb-4">₹1,02,961</p>
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      Request Payout
                    </Button>
                  </Card>

                  <Card className="p-6 bg-card/50 border-border">
                    <h4 className="font-semibold mb-3">This Month</h4>
                    <p className="text-2xl font-bold mb-2">₹2,82,200</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subscriptions</span>
                        <span>₹1,94,220</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Donations</span>
                        <span>₹56,440</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ads</span>
                        <span>₹31,540</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-card/50 border-border">
                    <h4 className="font-semibold mb-3">Growth Rate</h4>
                    <div className="flex items-center gap-2">
                      <ArrowUpRight className="w-5 h-5 text-green-500" />
                      <span className="text-2xl font-bold text-green-500">+24.8%</span>
                    </div>
                    <div className="mt-3 w-full bg-muted rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: "75%" }} />
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* Content Performance Tab */}
          {activeTab === "content" && (
            <Card className="p-6 bg-card/50 border-border">
              <h3 className="font-semibold mb-6">Top Earning Content</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-sm">Rank</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Title</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Revenue</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Views</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Conversion %</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topEarningContent.map((item) => (
                      <tr key={item.rank} className="border-b border-border hover:bg-muted/30 transition">
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center justify-center w-6 h-6 bg-accent text-accent-foreground rounded-full text-xs font-bold">
                            {item.rank}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm">{item.title}</td>
                        <td className="py-3 px-4 text-sm font-semibold">₹{item.revenue.toLocaleString()}</td>
                        <td className="py-3 px-4 text-sm">{item.views.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center px-2 py-1 bg-green-500/10 text-green-600 text-xs font-semibold rounded">
                            {item.conversionRate}%
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm">{item.type}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {/* Transactions Tab */}
          {activeTab === "transactions" && (
            <Card className="p-6 bg-card/50 border-border">
              <h3 className="font-semibold mb-6">Recent Transactions</h3>
              <div className="space-y-3">
                {transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between p-4 bg-background rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                        {tx.type === "subscription" ? (
                          <Users className="w-5 h-5 text-accent" />
                        ) : (
                          <DollarSign className="w-5 h-5 text-accent" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{tx.user}</p>
                        <p className="text-xs text-muted-foreground capitalize">{tx.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{tx.amount.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">{tx.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Payouts Tab */}
          {activeTab === "payouts" && (
            <div className="space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Payment Method</h3>
                <div className="p-4 bg-background rounded-lg border border-border mb-4">
                  <p className="text-sm text-muted-foreground mb-2">Current Payment Method</p>
                  <p className="font-semibold">Bank Account ending in ****1234</p>
                </div>
                <Button variant="outline">Add Payment Method</Button>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Payout Settings</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Minimum Payout Threshold</p>
                    <p className="text-muted-foreground text-sm">₹1,000 (Current balance: ₹1,02,961)</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">Payout Schedule</p>
                    <p className="text-muted-foreground text-sm">Monthly on the 15th</p>
                  </div>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Request Early Payout</Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
