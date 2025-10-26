"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { UserPlus, MessageCircle } from "lucide-react"
import { useState } from "react"

interface UserProfileCardProps {
  username: string
  avatar: string
  bio: string
  followers: number
  following: number
  contentCount: number
  isFollowing?: boolean
}

export function UserProfileCard({
  username,
  avatar,
  bio,
  followers,
  following,
  contentCount,
  isFollowing = false,
}: UserProfileCardProps) {
  const [followed, setFollowed] = useState(isFollowing)

  return (
    <Card className="p-6 bg-card/50 border-border">
      <div className="flex flex-col items-center text-center">
        <img
          src={avatar || "/placeholder.svg"}
          alt={username}
          className="w-16 h-16 rounded-full mb-4 border-2 border-accent"
        />

        <h3 className="text-lg font-bold mb-1">{username}</h3>
        <p className="text-sm text-muted-foreground mb-4">{bio}</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 w-full mb-6 py-4 border-y border-border">
          <div>
            <p className="text-lg font-bold">{contentCount}</p>
            <p className="text-xs text-muted-foreground">Content</p>
          </div>
          <div>
            <p className="text-lg font-bold">{followers.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Followers</p>
          </div>
          <div>
            <p className="text-lg font-bold">{following.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Following</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 w-full">
          <Button
            onClick={() => setFollowed(!followed)}
            className={`flex-1 gap-2 ${
              followed
                ? "bg-accent/20 text-accent hover:bg-accent/30 border border-accent"
                : "bg-accent hover:bg-accent/90 text-accent-foreground"
            }`}
          >
            <UserPlus className="w-4 h-4" />
            {followed ? "Following" : "Follow"}
          </Button>
          <Button variant="outline" className="flex-1 gap-2 bg-transparent border-border">
            <MessageCircle className="w-4 h-4" />
            Message
          </Button>
        </div>
      </div>
    </Card>
  )
}
