"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AnalyticsMetrics } from "@/components/analytics-metrics"
import { AnalyticsCharts } from "@/components/analytics-charts"
import { ArrowLeft, Download } from "lucide-react"
import Link from "next/link"

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState("7d")

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">Analytics</h1>
                <p className="text-muted-foreground">Track your content performance and engagement</p>
              </div>
            </div>
            <Button className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </div>

          {/* Date Range Selector */}
          <div className="flex gap-2">
            {[
              { label: "7 Days", value: "7d" },
              { label: "30 Days", value: "30d" },
              { label: "90 Days", value: "90d" },
              { label: "1 Year", value: "1y" },
            ].map((option) => (
              <Button
                key={option.value}
                onClick={() => setDateRange(option.value)}
                variant={dateRange === option.value ? "default" : "outline"}
                size="sm"
                className={
                  dateRange === option.value ? "bg-accent text-accent-foreground" : "bg-transparent border-border"
                }
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="mb-8">
          <AnalyticsMetrics />
        </div>

        {/* Charts */}
        <AnalyticsCharts />

        {/* Additional Insights */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {/* Audience Insights */}
          <Card className="p-6 bg-card/50 border-border">
            <h3 className="font-semibold mb-4">Audience Insights</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Average Session Duration</span>
                  <span className="font-medium">4m 32s</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: "72%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Bounce Rate</span>
                  <span className="font-medium">28%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: "28%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Return Visitors</span>
                  <span className="font-medium">64%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: "64%" }} />
                </div>
              </div>
            </div>
          </Card>

          {/* Engagement Breakdown */}
          <Card className="p-6 bg-card/50 border-border">
            <h3 className="font-semibold mb-4">Engagement Breakdown</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Likes</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-muted rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: "45%" }} />
                  </div>
                  <span className="font-medium text-sm">45%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Comments</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-muted rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "30%" }} />
                  </div>
                  <span className="font-medium text-sm">30%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Shares</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-muted rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "25%" }} />
                  </div>
                  <span className="font-medium text-sm">25%</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Recommendations */}
        <Card className="mt-8 p-6 bg-accent/10 border border-accent/30 rounded-lg">
          <h3 className="font-semibold mb-3 text-accent">Recommendations</h3>
          <ul className="space-y-2 text-sm text-foreground">
            <li>• Your panoramas perform best on weekends. Consider scheduling uploads for Friday evenings.</li>
            <li>• Mobile users represent 35% of your audience. Ensure content is optimized for mobile viewing.</li>
            <li>
              • Your "Mountain Panorama" content has the highest engagement. Create similar content for better results.
            </li>
            <li>• Engage with comments within the first hour for 3x higher response rates.</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
