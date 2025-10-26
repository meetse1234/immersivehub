"use client"

import { useState } from "react"
import { Heart, MessageCircle, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface Comment {
  id: string
  author: string
  avatar: string
  text: string
  timestamp: string
  likes: number
}

interface SocialPanelProps {
  contentId: string
  initialLikes?: number
  initialComments?: Comment[]
}

export function SocialPanel({ contentId, initialLikes = 156, initialComments = [] }: SocialPanelProps) {
  const [likes, setLikes] = useState(initialLikes)
  const [isLiked, setIsLiked] = useState(false)
  const [comments, setComments] = useState<Comment[]>(initialComments)
  const [newComment, setNewComment] = useState("")
  const [showComments, setShowComments] = useState(false)

  const mockComments: Comment[] =
    initialComments.length > 0
      ? initialComments
      : [
          {
            id: "1",
            author: "Sarah Chen",
            avatar: "/placeholder.svg?key=user1",
            text: "Absolutely stunning panorama! The detail is incredible.",
            timestamp: "2 hours ago",
            likes: 12,
          },
          {
            id: "2",
            author: "Mike Johnson",
            avatar: "/placeholder.svg?key=user2",
            text: "This is the best mountain view I've seen. Great work!",
            timestamp: "4 hours ago",
            likes: 8,
          },
          {
            id: "3",
            author: "Emma Wilson",
            avatar: "/placeholder.svg?key=user3",
            text: "How did you stitch this together? The quality is amazing.",
            timestamp: "6 hours ago",
            likes: 5,
          },
        ]

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1)
    } else {
      setLikes(likes + 1)
    }
    setIsLiked(!isLiked)
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Math.random().toString(36).substr(2, 9),
        author: "You",
        avatar: "/placeholder.svg?key=you",
        text: newComment,
        timestamp: "just now",
        likes: 0,
      }
      setComments([comment, ...comments])
      setNewComment("")
    }
  }

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/viewer?id=${contentId}`
    navigator.clipboard.writeText(shareUrl)
    alert("Link copied to clipboard!")
  }

  return (
    <div className="w-full space-y-6">
      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          onClick={handleLike}
          className={`flex-1 gap-2 ${
            isLiked
              ? "bg-red-500/20 text-red-500 hover:bg-red-500/30"
              : "bg-card/50 text-foreground hover:bg-card border border-border"
          }`}
        >
          <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
          <span>{likes} Likes</span>
        </Button>

        <Button
          onClick={() => setShowComments(!showComments)}
          className="flex-1 gap-2 bg-card/50 text-foreground hover:bg-card border border-border"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{comments.length} Comments</span>
        </Button>

        <Button
          onClick={handleShare}
          className="flex-1 gap-2 bg-card/50 text-foreground hover:bg-card border border-border"
        >
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </Button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <Card className="p-6 bg-card/50 border-border space-y-4">
          <h3 className="font-semibold">Comments ({comments.length})</h3>

          {/* Add Comment */}
          <div className="space-y-3">
            <div className="flex gap-3">
              <img src="/placeholder.svg?key=you" alt="Your avatar" className="w-8 h-8 rounded-full" />
              <div className="flex-1">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share your thoughts..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground text-sm resize-none"
                  rows={3}
                />
                <div className="flex justify-end gap-2 mt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setNewComment("")}
                    className="bg-transparent border-border"
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleAddComment}
                    disabled={!newComment.trim()}
                    className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    Comment
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-4 border-t border-border pt-4">
            {comments.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No comments yet. Be the first to comment!
              </p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <img
                    src={comment.avatar || "/placeholder.svg"}
                    alt={comment.author}
                    className="w-8 h-8 rounded-full flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-sm">{comment.author}</p>
                      <p className="text-xs text-muted-foreground">{comment.timestamp}</p>
                    </div>
                    <p className="text-sm text-foreground mb-2">{comment.text}</p>
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-accent transition">
                        <Heart className="w-3 h-3" />
                        <span>{comment.likes}</span>
                      </button>
                      <button className="text-xs text-muted-foreground hover:text-accent transition">Reply</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      )}
    </div>
  )
}
