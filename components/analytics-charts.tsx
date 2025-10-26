"use client"

import { Card } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const viewsData = [
  { date: "Mon", views: 240, likes: 24, shares: 12 },
  { date: "Tue", views: 380, likes: 36, shares: 18 },
  { date: "Wed", views: 200, likes: 20, shares: 10 },
  { date: "Thu", views: 490, likes: 49, shares: 25 },
  { date: "Fri", views: 590, likes: 59, shares: 30 },
  { date: "Sat", views: 720, likes: 72, shares: 36 },
  { date: "Sun", views: 650, likes: 65, shares: 32 },
]

const contentPerformance = [
  { name: "Mountain Panorama", views: 2341, engagement: 156 },
  { name: "Urban Cityscape", views: 1892, engagement: 134 },
  { name: "Beach Sunset", views: 3456, engagement: 289 },
  { name: "Forest Trail", views: 1234, engagement: 98 },
  { name: "Desert Dunes", views: 2156, engagement: 167 },
]

const deviceData = [
  { name: "Desktop", value: 45, color: "#60a5fa" },
  { name: "Mobile", value: 35, color: "#34d399" },
  { name: "Tablet", value: 20, color: "#a78bfa" },
]

const geographicData = [
  { country: "USA", views: 4500 },
  { country: "UK", views: 3200 },
  { country: "Canada", views: 2800 },
  { country: "Australia", views: 2100 },
  { country: "Germany", views: 1900 },
]

export function AnalyticsCharts() {
  return (
    <div className="w-full space-y-6">
      {/* Views Trend */}
      <Card className="p-6 bg-card/50 border-border">
        <h3 className="font-semibold mb-4">Views & Engagement Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={viewsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "var(--color-foreground)" }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="views"
              stroke="var(--color-accent)"
              strokeWidth={2}
              dot={{ fill: "var(--color-accent)" }}
            />
            <Line
              type="monotone"
              dataKey="likes"
              stroke="var(--color-primary)"
              strokeWidth={2}
              dot={{ fill: "var(--color-primary)" }}
            />
            <Line
              type="monotone"
              dataKey="shares"
              stroke="var(--color-chart-3)"
              strokeWidth={2}
              dot={{ fill: "var(--color-chart-3)" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Content Performance */}
        <Card className="p-6 bg-card/50 border-border">
          <h3 className="font-semibold mb-4">Top Content Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={contentPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-muted-foreground)" angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "var(--color-foreground)" }}
              />
              <Legend />
              <Bar dataKey="views" fill="var(--color-accent)" />
              <Bar dataKey="engagement" fill="var(--color-primary)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Device Distribution */}
        <Card className="p-6 bg-card/50 border-border">
          <h3 className="font-semibold mb-4">Device Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "var(--color-foreground)" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Geographic Data */}
      <Card className="p-6 bg-card/50 border-border">
        <h3 className="font-semibold mb-4">Views by Country</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={geographicData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis type="number" stroke="var(--color-muted-foreground)" />
            <YAxis dataKey="country" type="category" stroke="var(--color-muted-foreground)" width={80} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "var(--color-foreground)" }}
            />
            <Bar dataKey="views" fill="var(--color-accent)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
