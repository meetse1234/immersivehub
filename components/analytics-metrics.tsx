"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Eye, Heart, Share2, Users } from "lucide-react"

interface MetricCardProps {
  label: string
  value: string | number
  change: number
  icon: React.ReactNode
}

function MetricCard({ label, value, change, icon }: MetricCardProps) {
  const isPositive = change >= 0

  return (
    <Card className="p-6 bg-card/50 border-border">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-2">{label}</p>
          <p className="text-3xl font-bold mb-2">{value}</p>
          <div className={`flex items-center gap-1 text-sm ${isPositive ? "text-green-500" : "text-red-500"}`}>
            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{Math.abs(change)}% from last week</span>
          </div>
        </div>
        <div className="p-3 bg-accent/20 rounded-lg text-accent">{icon}</div>
      </div>
    </Card>
  )
}

export function AnalyticsMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard label="Total Views" value="12,543" change={24} icon={<Eye className="w-6 h-6" />} />
      <MetricCard label="Total Likes" value="892" change={18} icon={<Heart className="w-6 h-6" />} />
      <MetricCard label="Total Shares" value="234" change={-5} icon={<Share2 className="w-6 h-6" />} />
      <MetricCard label="New Followers" value="156" change={42} icon={<Users className="w-6 h-6" />} />
    </div>
  )
}
