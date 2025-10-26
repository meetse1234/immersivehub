"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { 
  Zap, 
  Search, 
  Menu, 
  X, 
  Home, 
  Upload, 
  BarChart3, 
  Settings, 
  LogOut, 
  User,
  Globe,
  Eye,
  Heart,
  Bell
} from "lucide-react"

interface NavigationProps {
  user?: {
    name: string
    email: string
    avatar?: string
  }
  showSearch?: boolean
  showUserMenu?: boolean
}

export function Navigation({ user, showSearch = true, showUserMenu = true }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const pathname = usePathname()

  const isAuthenticated = !!user

  const navigationItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Creators", href: "/creators", icon: User },
    { name: "Subscriptions", href: "/subscriptions", icon: Heart },
    { name: "Help", href: "/help", icon: Globe },
  ]

  const dashboardItems = [
    { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { name: "Upload", href: "/dashboard/upload", icon: Upload },
    { name: "Content", href: "/dashboard/content", icon: Eye },
    { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ]

  const currentItems = pathname.startsWith("/dashboard") ? dashboardItems : navigationItems

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ImmersiveHub
            </span>
          </Link>

          {/* Search Bar - Desktop */}
          {showSearch && (
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search creators, channels, content..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
          )}

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                {/* Navigation Links */}
                <div className="flex items-center gap-2">
                  {currentItems.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.href
                    return (
                      <Link key={item.name} href={item.href}>
                        <Button
                          variant={isActive ? "default" : "ghost"}
                          size="sm"
                          className={`${
                            isActive 
                              ? "bg-blue-500 hover:bg-blue-600 text-white" 
                              : "hover:bg-blue-50 hover:text-blue-600"
                          } transition-all`}
                        >
                          <Icon className="w-4 h-4 mr-2" />
                          {item.name}
                        </Button>
                      </Link>
                    )
                  })}
                </div>

                {/* User Menu */}
                {showUserMenu && (
                  <div className="relative">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="flex items-center gap-2 hover:bg-blue-50"
                    >
                      <img
                        src={user.avatar || "/placeholder.svg"}
                        alt={user.name}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="hidden lg:block">{user.name}</span>
                    </Button>

                    {/* User Dropdown */}
                    {isUserMenuOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-border py-2 z-50">
                        <div className="px-4 py-2 border-b border-border">
                          <p className="font-medium text-sm">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                        <Link href="/dashboard/profile" className="block px-4 py-2 text-sm hover:bg-blue-50">
                          Profile
                        </Link>
                        <Link href="/dashboard/settings" className="block px-4 py-2 text-sm hover:bg-blue-50">
                          Settings
                        </Link>
                        <Link href="/notifications" className="block px-4 py-2 text-sm hover:bg-blue-50">
                          Notifications
                        </Link>
                        <div className="border-t border-border mt-2 pt-2">
                          <Link href="/" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-red-50 text-red-600">
                            <LogOut className="w-4 h-4" />
                            Sign Out
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : (
              <>
                <Link href="/auth/signin">
                  <Button variant="ghost" size="sm" className="hover:bg-blue-50 hover:text-blue-600">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button size="sm" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
                    Create Account
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 hover:bg-blue-50 rounded-lg transition-colors" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-white">
            {/* Mobile Search */}
            {showSearch && (
              <div className="p-4 border-b border-border">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}

            {/* Mobile Navigation */}
            <div className="p-4 space-y-2">
              {currentItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link key={item.name} href={item.href} onClick={() => setIsMenuOpen(false)}>
                    <div
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                        isActive 
                          ? "bg-blue-50 text-blue-600" 
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.name}</span>
                    </div>
                  </Link>
                )
              })}

              {isAuthenticated ? (
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-3 px-3 py-2">
                    <img
                      src={user.avatar || "/placeholder.svg"}
                      alt={user.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="font-medium text-sm">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <Link href="/" className="flex items-center gap-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Sign Out</span>
                  </Link>
                </div>
              ) : (
                <div className="pt-4 border-t border-border space-y-2">
                  <Link href="/auth/signin" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="outline" className="w-full">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/auth/signup" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
                      Create Account
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
