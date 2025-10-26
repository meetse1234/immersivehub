"use client"

import { Viewer360 } from "@/components/viewer-360"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function ViewerPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold">Mountain Panorama</h1>
              <p className="text-sm text-muted-foreground">Viewed 2,341 times • 156 likes</p>
            </div>
          </div>
        </div>
      </header>

      {/* Viewer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="h-96 md:h-[600px] rounded-lg overflow-hidden">
          <Viewer360 imageUrl="/panoramic-mountain-landscape-360-degree.jpg" title="Mountain Panorama - 360° View" autoRotate={false} />
        </div>

        {/* Details */}
        <div className="mt-8 grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-xl font-bold mb-4">About this panorama</h2>
            <p className="text-muted-foreground mb-4">
              This stunning 360-degree panorama captures the breathtaking beauty of mountain landscapes. Shot with
              professional equipment and stitched using advanced AI algorithms, this immersive view allows you to
              explore every detail of the scene.
            </p>
            <p className="text-muted-foreground">
              Use your mouse or touch screen to rotate and explore the panorama. Click the fullscreen button for an
              immersive experience.
            </p>
          </div>

          <div className="bg-card/50 border border-border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Creator Info</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Created by</p>
                <p className="font-medium">Alex Johnson</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Date</p>
                <p className="font-medium">2 days ago</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Resolution</p>
                <p className="font-medium">8K Panorama</p>
              </div>
              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Follow Creator</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
