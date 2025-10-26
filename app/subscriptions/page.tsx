"use client"

import { Button } from "@/components/ui/button"
import { Bell, Trash2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState([
    {
      id: 1,
      name: "Alex Travel",
      handle: "@alextravel",
      avatar: "/placeholder.svg?key=zrioy",
      subscribers: "2.5M",
      verified: true,
      notificationsEnabled: true,
      subscribedDate: "Jan 15, 2024",
      newVideos: 12,
    },
    {
      id: 2,
      name: "Nature Lens",
      handle: "@naturelens",
      avatar: "/placeholder.svg?key=36upl",
      subscribers: "3.2M",
      verified: true,
      notificationsEnabled: false,
      subscribedDate: "Feb 20, 2024",
      newVideos: 8,
    },
    {
      id: 3,
      name: "Urban Explorer",
      handle: "@urbanexplorer",
      avatar: "/placeholder.svg?key=ievei",
      subscribers: "1.8M",
      verified: true,
      notificationsEnabled: true,
      subscribedDate: "Mar 10, 2024",
      newVideos: 5,
    },
  ])

  const toggleNotifications = (id: number) => {
    setSubscriptions(
      subscriptions.map((sub) => (sub.id === id ? { ...sub, notificationsEnabled: !sub.notificationsEnabled } : sub)),
    )
  }

  const unsubscribe = (id: number) => {
    setSubscriptions(subscriptions.filter((sub) => sub.id !== id))
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-accent-foreground" />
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
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-card/50 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">My Subscriptions</h1>
          <p className="text-muted-foreground">Manage your channel subscriptions and notifications</p>
        </div>
      </section>

      {/* Subscriptions List */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {subscriptions.length > 0 ? (
            <div className="space-y-4">
              {subscriptions.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-card/50 transition"
                >
                  {/* Avatar */}
                  <img
                    src={sub.avatar || "/placeholder.svg"}
                    alt={sub.name}
                    className="w-16 h-16 rounded-full border border-border"
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-lg">{sub.name}</h3>
                      {sub.verified && <span className="text-accent text-sm">✓</span>}
                    </div>
                    <p className="text-sm text-muted-foreground">{sub.handle}</p>
                    <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                      <span>{sub.subscribers} subscribers</span>
                      <span>{sub.newVideos} new videos</span>
                      <span>Subscribed {sub.subscribedDate}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleNotifications(sub.id)}
                      className={`p-2 rounded-lg border transition ${
                        sub.notificationsEnabled
                          ? "bg-accent/20 border-accent text-accent"
                          : "border-border hover:bg-card"
                      }`}
                      title={sub.notificationsEnabled ? "Notifications enabled" : "Notifications disabled"}
                    >
                      <Bell className="w-4 h-4" />
                    </button>
                    <Link href={`/channel/${sub.id}`}>
                      <Button size="sm" variant="outline" className="border-border bg-transparent">
                        View Channel
                      </Button>
                    </Link>
                    <button
                      onClick={() => unsubscribe(sub.id)}
                      className="p-2 hover:bg-destructive/20 rounded-lg border border-border hover:border-destructive/50 transition text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground mb-6">You haven't subscribed to any channels yet.</p>
              <Link href="/creators">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Discover Creators</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Subscription Tiers Info */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/50 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Subscription Tiers</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Free Tier */}
            <div className="p-6 border border-border rounded-lg">
              <h3 className="text-xl font-bold mb-4">Free Content</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Access all free 360° videos</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Subscribe to channels</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Like and comment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Create playlists</span>
                </li>
              </ul>
            </div>

            {/* Premium Tier */}
            <div className="p-6 border-2 border-accent rounded-lg bg-accent/5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Premium Content</h3>
                <span className="text-xs font-semibold bg-accent text-accent-foreground px-3 py-1 rounded-full">
                  $4.99/month
                </span>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>All free features</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Exclusive premium videos</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Ad-free experience</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Early access to new content</span>
                </li>
              </ul>
              <Button size="sm" className="w-full mt-6 bg-accent hover:bg-accent/90 text-accent-foreground">
                Upgrade to Premium
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
