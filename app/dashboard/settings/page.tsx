"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Eye, EyeOff, Lock, Download, Trash2 } from "lucide-react"
import Link from "next/link"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")
  const [showPassword, setShowPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)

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
          <h1 className="text-3xl font-bold mb-8">Settings</h1>

          {/* Tabs */}
          <div className="mb-8 border-b border-border">
            <div className="flex gap-8 overflow-x-auto">
              {["profile", "notifications", "privacy", "security", "billing", "account"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 font-medium transition capitalize whitespace-nowrap ${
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

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="max-w-2xl space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-6">Profile Picture</h3>
                <div className="flex items-center gap-6">
                  <img src="/diverse-user-avatars.png" alt="Avatar" className="w-20 h-20 rounded-full" />
                  <div className="flex gap-2">
                    <Button variant="outline">Change Avatar</Button>
                    <Button variant="outline" className="text-red-500 bg-transparent">
                      Remove
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-6">Profile Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input
                      type="text"
                      defaultValue="Alex"
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input
                      type="text"
                      defaultValue="Johnson"
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue="alex@example.com"
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Location</label>
                    <input
                      type="text"
                      placeholder="City, Country"
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Timezone</label>
                    <select className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground">
                      <option>UTC-8 (Pacific Time)</option>
                      <option>UTC-5 (Eastern Time)</option>
                      <option>UTC+0 (GMT)</option>
                      <option>UTC+5:30 (IST)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Bio</label>
                    <textarea
                      placeholder="Tell us about yourself..."
                      rows={4}
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Website</label>
                    <input
                      type="url"
                      placeholder="https://example.com"
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground"
                    />
                  </div>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Save Changes</Button>
                </div>
              </Card>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === "notifications" && (
            <Card className="p-6 bg-card/50 border-border max-w-2xl">
              <h3 className="font-semibold mb-6">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { label: "Email Notifications", desc: "Receive email updates" },
                  { label: "Push Notifications", desc: "Receive browser notifications" },
                  { label: "Marketing Emails", desc: "Receive promotional content" },
                  { label: "Comments Notifications", desc: "Notify when someone comments" },
                  { label: "Likes Notifications", desc: "Notify when someone likes" },
                  { label: "New Followers", desc: "Notify when someone follows" },
                ].map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-center gap-3 cursor-pointer p-3 hover:bg-background rounded-lg transition"
                  >
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                    <div>
                      <p className="font-medium text-sm">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
              <Button className="mt-6 bg-accent hover:bg-accent/90 text-accent-foreground">Save Preferences</Button>
            </Card>
          )}

          {/* Privacy Tab */}
          {activeTab === "privacy" && (
            <div className="max-w-2xl space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-6">Privacy Settings</h3>
                <div className="space-y-4">
                  {[
                    { label: "Public Profile", desc: "Allow others to view your profile" },
                    { label: "Show Email", desc: "Display email on profile" },
                    { label: "Show Location", desc: "Display location on profile" },
                    { label: "Allow Messages", desc: "Allow others to message you" },
                  ].map((item, idx) => (
                    <label
                      key={idx}
                      className="flex items-center gap-3 cursor-pointer p-3 hover:bg-background rounded-lg transition"
                    >
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                      <div>
                        <p className="font-medium text-sm">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Data & Analytics</h3>
                <p className="text-sm text-muted-foreground mb-4">Download your personal data or analytics</p>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Download className="w-4 h-4" />
                  Download My Data
                </Button>
              </Card>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div className="max-w-2xl space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-6">Change Password</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Current Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground pr-10"
                      />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-muted-foreground"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">New Password</label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground pr-10"
                      />
                      <button
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-2.5 text-muted-foreground"
                      >
                        {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground"
                    />
                  </div>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Update Password</Button>
                </div>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-6">Two-Factor Authentication</h3>
                <p className="text-sm text-muted-foreground mb-4">Add an extra layer of security to your account</p>
                <Button variant="outline">Enable 2FA</Button>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Active Sessions</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-background rounded-lg border border-border flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">Current Session</p>
                      <p className="text-xs text-muted-foreground">Chrome on macOS</p>
                    </div>
                    <span className="inline-flex items-center px-2 py-1 bg-green-500/10 text-green-600 text-xs font-semibold rounded">
                      Active
                    </span>
                  </div>
                </div>
                <Button variant="outline" className="mt-4 w-full bg-transparent">
                  Sign Out All Other Sessions
                </Button>
              </Card>
            </div>
          )}

          {/* Billing Tab */}
          {activeTab === "billing" && (
            <div className="max-w-2xl space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Current Plan</h3>
                <div className="p-4 bg-background rounded-lg border border-border mb-4">
                  <p className="text-sm text-muted-foreground mb-1">Plan</p>
                  <p className="font-semibold mb-2">Creator Pro</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    Unlimited uploads, advanced analytics, priority support
                  </p>
                  <span className="inline-flex items-center px-2 py-1 bg-green-500/10 text-green-600 text-xs font-semibold rounded">
                    Active
                  </span>
                </div>
                <Button variant="outline">Change Plan</Button>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Payment Methods</h3>
                <div className="p-4 bg-background rounded-lg border border-border mb-4">
                  <p className="text-sm">Visa ending in ****1234</p>
                </div>
                <Button variant="outline">Add Payment Method</Button>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Billing History</h3>
                <div className="space-y-3">
                  {[
                    { date: "2024-01-15", amount: "$9.99", status: "Paid" },
                    { date: "2023-12-15", amount: "$9.99", status: "Paid" },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-background rounded-lg border border-border"
                    >
                      <div>
                        <p className="font-medium text-sm">{item.date}</p>
                        <p className="text-xs text-muted-foreground">{item.amount}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-green-600">{item.status}</span>
                        <Button size="sm" variant="ghost">
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {/* Account Tab */}
          {activeTab === "account" && (
            <div className="max-w-2xl space-y-6">
              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Account Status</h3>
                <div className="p-4 bg-background rounded-lg border border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Status</span>
                    <span className="inline-flex items-center px-2 py-1 bg-green-500/10 text-green-600 text-xs font-semibold rounded">
                      Active
                    </span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card/50 border-border">
                <h3 className="font-semibold mb-4">Export Data</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                    <Download className="w-4 h-4" />
                    Export All Content
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                    <Download className="w-4 h-4" />
                    Export Analytics Data
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                    <Download className="w-4 h-4" />
                    Export Account Information
                  </Button>
                </div>
              </Card>

              <Card className="p-6 bg-card/50 border-border border-red-500/20">
                <h3 className="font-semibold mb-4 text-red-500">Danger Zone</h3>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2 text-red-500 hover:text-red-600 bg-transparent"
                  >
                    <Lock className="w-4 h-4" />
                    Deactivate Account
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2 text-red-500 hover:text-red-600 bg-transparent"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Account
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
