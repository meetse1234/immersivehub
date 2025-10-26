"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mic, MicOff, Video, VideoOff, Settings, Radio, Maximize, Send, Clock, Users, Wifi } from "lucide-react"
import Link from "next/link"

export default function LiveStreamingPage() {
  const [isLive, setIsLive] = useState(false)
  const [activeTab, setActiveTab] = useState("stream")
  const [streamTitle, setStreamTitle] = useState("My 360° Live Adventure")
  const [streamDescription, setStreamDescription] = useState("Join me for an immersive 360° experience!")
  const [micEnabled, setMicEnabled] = useState(true)
  const [cameraEnabled, setCameraEnabled] = useState(true)
  const [chatEnabled, setChatEnabled] = useState(true)
  const [autoRecord, setAutoRecord] = useState(true)
  const [liveChat, setLiveChat] = useState<Array<{ user: string; message: string }>>([
    { user: "John Doe", message: "Amazing stream!" },
    { user: "Jane Smith", message: "Love the 360° view" },
  ])
  const [chatInput, setChatInput] = useState("")

  const handleGoLive = () => {
    setIsLive(true)
  }

  const handleEndStream = () => {
    setIsLive(false)
  }

  const handleSendChat = () => {
    if (chatInput.trim()) {
      setLiveChat([...liveChat, { user: "You", message: chatInput }])
      setChatInput("")
    }
  }

  const scheduledStreams = [
    {
      id: 1,
      title: "Mountain Exploration",
      date: "2024-01-20",
      time: "14:00",
      expectedViewers: 1200,
    },
    {
      id: 2,
      title: "Urban Photography Walk",
      date: "2024-01-22",
      time: "16:00",
      expectedViewers: 800,
    },
  ]

  const streamHistory = [
    {
      id: 1,
      title: "Beach Sunset Live",
      date: "2024-01-15",
      duration: "45m 32s",
      peakViewers: 2340,
      totalViews: 5234,
      likes: 456,
      comments: 123,
    },
    {
      id: 2,
      title: "Forest Walk Live",
      date: "2024-01-10",
      duration: "32m 15s",
      peakViewers: 1890,
      totalViews: 3456,
      likes: 234,
      comments: 89,
    },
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
            {isLive && (
              <div className="flex items-center gap-2 px-3 py-1 bg-red-500/20 rounded-full">
                <Radio className="w-4 h-4 text-red-500 animate-pulse" />
                <span className="text-sm font-semibold text-red-500">LIVE</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="mb-8 border-b border-border">
            <div className="flex gap-8">
              {["stream", "scheduled", "history", "settings"].map((tab) => (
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

          {/* Live Stream Tab */}
          {activeTab === "stream" && (
            <div className="grid md:grid-cols-3 gap-6">
              {/* Main Stream Area */}
              <div className="md:col-span-2 space-y-6">
                {/* Stream Preview */}
                <Card className="p-0 bg-card/50 border-border overflow-hidden">
                  <div className="aspect-video bg-black rounded-lg flex items-center justify-center relative">
                    {isLive ? (
                      <div className="text-center">
                        <Radio className="w-12 h-12 text-red-500 mx-auto mb-2 animate-pulse" />
                        <p className="text-white font-semibold">LIVE STREAM ACTIVE</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Video className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                        <p className="text-muted-foreground">Camera feed will appear here</p>
                      </div>
                    )}

                    {/* Stream Controls Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                      <Button
                        size="sm"
                        variant={micEnabled ? "default" : "outline"}
                        onClick={() => setMicEnabled(!micEnabled)}
                        className="bg-accent hover:bg-accent/90"
                      >
                        {micEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant={cameraEnabled ? "default" : "outline"}
                        onClick={() => setCameraEnabled(!cameraEnabled)}
                        className="bg-accent hover:bg-accent/90"
                      >
                        {cameraEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                      </Button>
                      <Button size="sm" variant="outline">
                        <Settings className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="ml-auto bg-transparent">
                        <Maximize className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* Stream Info */}
                <Card className="p-6 bg-card/50 border-border">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Stream Title</label>
                      <input
                        type="text"
                        value={streamTitle}
                        onChange={(e) => setStreamTitle(e.target.value)}
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Description</label>
                      <textarea
                        value={streamDescription}
                        onChange={(e) => setStreamDescription(e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground"
                      />
                    </div>
                    <div className="flex gap-2">
                      {isLive ? (
                        <Button onClick={handleEndStream} className="flex-1 bg-red-500 hover:bg-red-600 text-white">
                          End Stream
                        </Button>
                      ) : (
                        <Button onClick={handleGoLive} className="flex-1 bg-red-500 hover:bg-red-600 text-white">
                          Go Live
                        </Button>
                      )}
                      <Button variant="outline" className="flex-1 bg-transparent">
                        Share Stream
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Side Panel */}
              <div className="space-y-6">
                {/* Stream Stats */}
                <Card className="p-6 bg-card/50 border-border">
                  <h3 className="font-semibold mb-4">Stream Stats</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Current Viewers</span>
                      <span className="font-semibold">{isLive ? "1,234" : "0"}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        Duration
                      </span>
                      <span className="font-semibold">{isLive ? "12m 34s" : "00m 00s"}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Quality</span>
                      <span className="font-semibold">1080p</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Wifi className="w-4 h-4" />
                        Connection
                      </span>
                      <span className="text-green-500 font-semibold">Good</span>
                    </div>
                  </div>
                </Card>

                {/* Quick Settings */}
                <Card className="p-6 bg-card/50 border-border">
                  <h3 className="font-semibold mb-4">Quick Settings</h3>
                  <div className="space-y-3">
                    <select className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground text-sm">
                      <option>1080p Quality</option>
                      <option>720p Quality</option>
                      <option>480p Quality</option>
                    </select>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={chatEnabled}
                        onChange={(e) => setChatEnabled(e.target.checked)}
                        className="w-4 h-4 rounded"
                      />
                      <span className="text-sm">Enable Chat</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={autoRecord}
                        onChange={(e) => setAutoRecord(e.target.checked)}
                        className="w-4 h-4 rounded"
                      />
                      <span className="text-sm">Auto-Record</span>
                    </label>
                  </div>
                </Card>

                {/* Live Chat */}
                {chatEnabled && (
                  <Card className="p-6 bg-card/50 border-border flex flex-col">
                    <h3 className="font-semibold mb-4">Live Chat</h3>
                    <div className="flex-1 space-y-3 mb-4 max-h-48 overflow-y-auto">
                      {liveChat.map((msg, idx) => (
                        <div key={idx} className="text-sm">
                          <p className="font-medium text-accent">{msg.user}</p>
                          <p className="text-muted-foreground">{msg.message}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSendChat()}
                        placeholder="Send message..."
                        className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-foreground text-sm"
                      />
                      <Button size="sm" onClick={handleSendChat} className="bg-accent hover:bg-accent/90">
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                )}
              </div>
            </div>
          )}

          {/* Scheduled Streams Tab */}
          {activeTab === "scheduled" && (
            <div className="space-y-6">
              <div className="flex justify-end">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Schedule Stream</Button>
              </div>

              <div className="space-y-4">
                {scheduledStreams.map((stream) => (
                  <Card key={stream.id} className="p-6 bg-card/50 border-border">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold mb-2">{stream.title}</h3>
                        <div className="flex gap-6 text-sm text-muted-foreground">
                          <span>
                            <Clock className="w-4 h-4 inline mr-1" />
                            {stream.date} at {stream.time}
                          </span>
                          <span>
                            <Users className="w-4 h-4 inline mr-1" />~{stream.expectedViewers} expected viewers
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Edit
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-500 bg-transparent">
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Stream History Tab */}
          {activeTab === "history" && (
            <div className="space-y-4">
              {streamHistory.map((stream) => (
                <Card key={stream.id} className="p-6 bg-card/50 border-border">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{stream.title}</h3>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Date</p>
                          <p className="font-medium">{stream.date}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Duration</p>
                          <p className="font-medium">{stream.duration}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Peak Viewers</p>
                          <p className="font-medium">{stream.peakViewers.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Total Views</p>
                          <p className="font-medium">{stream.totalViews.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Engagement</p>
                          <p className="font-medium">{stream.likes + stream.comments} interactions</p>
                        </div>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-6">Stream Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Default Quality</label>
                    <select className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground">
                      <option>1080p</option>
                      <option>720p</option>
                      <option>480p</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Bitrate (Mbps)</label>
                    <input type="range" min="1" max="20" defaultValue="10" className="w-full" />
                    <p className="text-xs text-muted-foreground mt-1">10 Mbps</p>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                    <span className="text-sm">Auto-start recording</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                    <span className="text-sm">Enable chat</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                    <span className="text-sm">Show viewer count</span>
                  </label>
                </div>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-6">360° Camera Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Camera Model</label>
                    <select className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground">
                      <option>Ricoh Theta Z1</option>
                      <option>Insta360 Pro 2</option>
                      <option>GoPro Max</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Field of View</label>
                    <select className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground">
                      <option>360° Full</option>
                      <option>270°</option>
                      <option>180°</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Stabilization</label>
                    <select className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground">
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                      <option>Off</option>
                    </select>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                    <span className="text-sm">Auto-rotate correction</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                    <span className="text-sm">Real-time stitching</span>
                  </label>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
