"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Users, Video, DollarSign, AlertTriangle, Search, MoreVertical, Shield, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("users")

  const stats = {
    totalUsers: 12543,
    usersChange: 5.2,
    totalContent: 8921,
    contentChange: 12.1,
    platformRevenue: 45231,
    revenueChange: 8.7,
    reports: 23,
    reportsChange: -15.3,
  }

  const users = [
    {
      id: 1,
      name: "Alex Johnson",
      email: "alex@example.com",
      joinDate: "2024-01-10",
      contentCount: 45,
      subscribers: 2340,
      status: "active",
    },
    {
      id: 2,
      name: "Sarah Williams",
      email: "sarah@example.com",
      joinDate: "2024-01-05",
      contentCount: 23,
      subscribers: 1200,
      status: "active",
    },
    {
      id: 3,
      name: "Mike Brown",
      email: "mike@example.com",
      joinDate: "2023-12-28",
      contentCount: 67,
      subscribers: 3450,
      status: "suspended",
    },
  ]

  const reports = [
    {
      id: 1,
      title: "Inappropriate Content",
      contentTitle: "Beach Sunset Panorama",
      reporter: "john_doe",
      reason: "Explicit content",
      date: "2024-01-15",
      status: "pending",
    },
    {
      id: 2,
      title: "Copyright Violation",
      contentTitle: "Mountain Adventure",
      reporter: "jane_smith",
      reason: "Copyrighted material",
      date: "2024-01-14",
      status: "resolved",
    },
    {
      id: 3,
      title: "Spam Content",
      contentTitle: "Promotional Video",
      reporter: "mike_johnson",
      reason: "Spam/Advertising",
      date: "2024-01-13",
      status: "pending",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-accent" />
              <span className="text-lg font-bold">Admin Panel</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <div className="flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full">
                <Shield className="w-4 h-4 text-accent" />
                <span className="text-sm font-semibold text-accent">Admin Access</span>
              </div>
            </div>
            <p className="text-muted-foreground">Manage users, content, and platform operations</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Users</p>
                  <p className="text-3xl font-bold">{stats.totalUsers.toLocaleString()}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.usersChange}% from last period</p>
                </div>
                <Users className="w-8 h-8 text-blue-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Content</p>
                  <p className="text-3xl font-bold">{stats.totalContent.toLocaleString()}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.contentChange}% from last period</p>
                </div>
                <Video className="w-8 h-8 text-green-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Platform Revenue</p>
                  <p className="text-3xl font-bold">${(stats.platformRevenue / 1000).toFixed(1)}K</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.revenueChange}% from last period</p>
                </div>
                <DollarSign className="w-8 h-8 text-orange-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Reports</p>
                  <p className="text-3xl font-bold">{stats.reports}</p>
                  <p className="text-xs text-red-500 mt-2">{stats.reportsChange}% from last period</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-500 opacity-50" />
              </div>
            </Card>
          </div>

          {/* Tabs */}
          <div className="mb-8 border-b border-border">
            <div className="flex gap-8">
              {["users", "content", "reports", "analytics"].map((tab) => (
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

          {/* User Management Tab */}
          {activeTab === "users" && (
            <Card className="p-6 bg-card/50 border-border">
              <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                  />
                </div>
                <select className="px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm">
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Suspended</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-sm">User</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Join Date</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Content</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Subscribers</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-border hover:bg-muted/30 transition">
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-sm">{user.name}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm">{user.joinDate}</td>
                        <td className="py-3 px-4 text-sm">{user.contentCount}</td>
                        <td className="py-3 px-4 text-sm">{user.subscribers.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${
                              user.status === "active" ? "bg-green-500/10 text-green-600" : "bg-red-500/10 text-red-600"
                            }`}
                          >
                            {user.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <Button size="sm" variant="ghost">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {/* Content Moderation Tab */}
          {activeTab === "content" && (
            <Card className="p-6 bg-card/50 border-border">
              <h3 className="font-semibold mb-6">Content Moderation</h3>
              <div className="h-48 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Video className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Content moderation tools</p>
                </div>
              </div>
            </Card>
          )}

          {/* Reports Tab */}
          {activeTab === "reports" && (
            <div className="space-y-4">
              {reports.map((report) => (
                <Card key={report.id} className="p-6 bg-card/50 border-border">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{report.title}</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Content</p>
                          <p className="font-medium">{report.contentTitle}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Reporter</p>
                          <p className="font-medium">@{report.reporter}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Reason</p>
                          <p className="font-medium">{report.reason}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Date</p>
                          <p className="font-medium">{report.date}</p>
                        </div>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${
                        report.status === "pending"
                          ? "bg-yellow-500/10 text-yellow-600"
                          : "bg-green-500/10 text-green-600"
                      }`}
                    >
                      {report.status}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-500 bg-transparent">
                      Remove Content
                    </Button>
                    <Button size="sm" variant="outline">
                      Contact User
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === "analytics" && (
            <Card className="p-6 bg-card/50 border-border">
              <h3 className="font-semibold mb-6">Platform Analytics</h3>
              <div className="h-48 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Platform analytics and insights</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
