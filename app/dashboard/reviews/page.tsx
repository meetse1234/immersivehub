"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Star, MessageSquare, Flag, MoreVertical, Search } from "lucide-react"
import Link from "next/link"

export default function ReviewsPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [ratingFilter, setRatingFilter] = useState("all")
  const [replyingTo, setReplyingTo] = useState<number | null>(null)

  const stats = {
    totalReviews: 1247,
    reviewsChange: 12.5,
    avgRating: 4.2,
    ratingChange: 0.3,
    responseRate: 78,
    responseChange: 5.2,
    helpfulVotes: 1456,
    helpfulChange: 18.7,
  }

  const reviews = [
    {
      id: 1,
      user: "John Doe",
      avatar: "/diverse-user-avatars.png",
      rating: 5,
      title: "Amazing 360° Experience!",
      comment: "The panoramic quality is incredible. Best immersive content I've seen!",
      date: "2024-01-15",
      helpful: 234,
      notHelpful: 12,
      replies: 1,
      reported: false,
      verified: true,
    },
    {
      id: 2,
      user: "Jane Smith",
      avatar: "/diverse-user-avatars.png",
      rating: 4,
      title: "Great Content, Minor Issues",
      comment: "Love the content but had some loading issues on mobile.",
      date: "2024-01-14",
      helpful: 156,
      notHelpful: 8,
      replies: 0,
      reported: false,
      verified: true,
    },
    {
      id: 3,
      user: "Mike Johnson",
      avatar: "/diverse-user-avatars.png",
      rating: 3,
      title: "Good but Could Be Better",
      comment: "Decent panoramas but would like more variety in categories.",
      date: "2024-01-13",
      helpful: 89,
      notHelpful: 34,
      replies: 2,
      reported: false,
      verified: false,
    },
  ]

  const ratingDistribution = [
    { stars: 5, count: 892, percentage: 71 },
    { stars: 4, count: 234, percentage: 19 },
    { stars: 3, count: 89, percentage: 7 },
    { stars: 2, count: 23, percentage: 2 },
    { stars: 1, count: 9, percentage: 1 },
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
              <h1 className="text-3xl font-bold mb-2">Reviews Management</h1>
              <p className="text-muted-foreground">Manage user reviews and feedback on your content</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Reported Reviews</Button>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Bulk Reply</Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Reviews</p>
                  <p className="text-3xl font-bold">{stats.totalReviews.toLocaleString()}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.reviewsChange}% from last period</p>
                </div>
                <MessageSquare className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Average Rating</p>
                  <p className="text-3xl font-bold">{stats.avgRating}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.ratingChange} from last period</p>
                </div>
                <Star className="w-8 h-8 text-yellow-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Response Rate</p>
                  <p className="text-3xl font-bold">{stats.responseRate}%</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.responseChange}% from last period</p>
                </div>
                <MessageSquare className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>

            <Card className="p-6 bg-card/50 border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Helpful Votes</p>
                  <p className="text-3xl font-bold">{stats.helpfulVotes.toLocaleString()}</p>
                  <p className="text-xs text-green-500 mt-2">+{stats.helpfulChange}% from last period</p>
                </div>
                <Star className="w-8 h-8 text-accent opacity-50" />
              </div>
            </Card>
          </div>

          {/* Tabs */}
          <div className="mb-8 border-b border-border">
            <div className="flex gap-8">
              {["all", "analytics", "moderation"].map((tab) => (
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

          {/* All Reviews Tab */}
          {activeTab === "all" && (
            <div className="space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <div className="flex gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search reviews..."
                      className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                    />
                  </div>
                  <select
                    value={ratingFilter}
                    onChange={(e) => setRatingFilter(e.target.value)}
                    className="px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                  >
                    <option value="all">All Ratings</option>
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                  </select>
                </div>

                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="p-6 bg-background rounded-lg border border-border">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-4">
                          <img
                            src={review.avatar || "/placeholder.svg"}
                            alt={review.user}
                            className="w-10 h-10 rounded-full"
                          />
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-semibold">{review.user}</p>
                              {review.verified && (
                                <span className="text-xs bg-green-500/10 text-green-600 px-2 py-1 rounded">
                                  Verified
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${i < review.rating ? "fill-yellow-500 text-yellow-500" : "text-muted-foreground"}`}
                                  />
                                ))}
                              </div>
                              <span className="text-xs text-muted-foreground">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        <Button size="sm" variant="ghost">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </div>

                      <h4 className="font-semibold mb-2">{review.title}</h4>
                      <p className="text-sm text-muted-foreground mb-4">{review.comment}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex gap-4 text-sm">
                          <button className="text-muted-foreground hover:text-foreground">
                            Helpful ({review.helpful})
                          </button>
                          <button className="text-muted-foreground hover:text-foreground">
                            Not Helpful ({review.notHelpful})
                          </button>
                          <button className="text-muted-foreground hover:text-foreground flex items-center gap-1">
                            <Flag className="w-4 h-4" />
                            Flag
                          </button>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setReplyingTo(replyingTo === review.id ? null : review.id)}
                        >
                          Reply ({review.replies})
                        </Button>
                      </div>

                      {replyingTo === review.id && (
                        <div className="mt-4 pt-4 border-t border-border">
                          <textarea
                            placeholder="Write your reply..."
                            rows={3}
                            className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground text-sm mb-2"
                          />
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                              Send Reply
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => setReplyingTo(null)}>
                              Cancel
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === "analytics" && (
            <div className="space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Rating Distribution</h3>
                <div className="space-y-4">
                  {ratingDistribution.map((item) => (
                    <div key={item.stars}>
                      <div className="flex justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{item.stars} Stars</span>
                          <div className="flex gap-0.5">
                            {Array.from({ length: item.stars }).map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-muted-foreground">{item.percentage}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-accent h-2 rounded-full" style={{ width: `${item.percentage}%` }} />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{item.count} reviews</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Review Trends</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-background rounded-lg border border-border">
                    <p className="text-sm text-muted-foreground mb-1">This Month</p>
                    <p className="text-2xl font-bold">89 reviews</p>
                    <p className="text-xs text-green-500 mt-1">+12%</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-border">
                    <p className="text-sm text-muted-foreground mb-1">Average Rating</p>
                    <p className="text-2xl font-bold">4.2/5</p>
                    <p className="text-xs text-green-500 mt-1">+0.3</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-border">
                    <p className="text-sm text-muted-foreground mb-1">Response Rate</p>
                    <p className="text-2xl font-bold">78%</p>
                    <p className="text-xs text-green-500 mt-1">+5%</p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Moderation Tab */}
          {activeTab === "moderation" && (
            <Card className="p-6 bg-card/50 border-border">
              <h3 className="font-semibold mb-6">Reported Reviews</h3>
              <div className="space-y-4">
                {[
                  { user: "Spam User", title: "Buy cheap stuff here!", reason: "Spam", date: "2024-01-15" },
                  { user: "Offensive User", title: "Inappropriate content", reason: "Offensive", date: "2024-01-14" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-background rounded-lg border border-border flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium text-sm">{item.user}</p>
                      <p className="text-sm text-muted-foreground mb-1">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        Reason: {item.reason} • {item.date}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Approve
                      </Button>
                      <Button size="sm" variant="outline" className="text-red-500 bg-transparent">
                        Remove
                      </Button>
                    </div>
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
