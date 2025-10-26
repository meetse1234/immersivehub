"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Search,
  HelpCircle,
  MessageCircle,
  Mail,
  Phone,
  FileText,
  Video,
  Users,
  ExternalLink,
  Send,
  Clock,
  CheckCircle,
  AlertCircle,
  Book,
  Headphones,
  Zap,
} from "lucide-react"

const faqData = [
  {
    category: "Getting Started",
    questions: [
      {
        question: "How do I upload my first 360° video?",
        answer:
          "To upload your first 360° video, go to the Dashboard > Upload page. Click 'Choose File' and select your 360° video file. Make sure it's in a supported format (MP4, MOV, AVI). Add a title, description, and tags, then click 'Upload'. The system will automatically process and stitch your 360° content.",
      },
      {
        question: "What file formats are supported?",
        answer:
          "We support MP4, MOV, AVI, and MKV formats for 360° videos. For images, we accept JPG, PNG, and TIFF. Maximum file size is 5GB for videos and 100MB for images. We recommend H.264 encoding for best compatibility.",
      },
      {
        question: "How long does processing take?",
        answer:
          "Processing time depends on file size and quality. Typically, a 1GB 360° video takes 10-15 minutes to process. You'll receive an email notification when processing is complete, and the content will appear in your dashboard.",
      },
    ],
  },
  {
    category: "360° Content Creation",
    questions: [
      {
        question: "What cameras work best with your platform?",
        answer:
          "We support content from all major 360° cameras including Insta360 Pro 2, GoPro MAX, Ricoh Theta Z1, Samsung Gear 360, and custom multi-camera rigs. Our platform automatically detects camera metadata for optimal processing.",
      },
      {
        question: "How do I improve video quality?",
        answer:
          "For best quality: shoot in 4K or higher, use proper lighting, keep the camera stable, avoid rapid movements, and ensure good audio quality. Our platform includes automatic stabilization and color correction tools.",
      },
      {
        question: "Can I edit 360° content on your platform?",
        answer:
          "Yes! Our built-in editor allows you to trim videos, adjust colors, add titles, insert hotspots, and apply filters. You can also add spatial audio and create interactive elements for enhanced viewer engagement.",
      },
    ],
  },
  {
    category: "Monetization",
    questions: [
      {
        question: "How do I start earning money from my content?",
        answer:
          "Enable monetization in Settings > Monetization. You can earn through premium subscriptions (₹829/month), donations from viewers, and ad revenue. Premium content gets higher revenue share and exclusive features.",
      },
      {
        question: "When do I get paid?",
        answer:
          "Payments are processed monthly on the last day of each month. Minimum payout is ₹8,300. You can track earnings in real-time through the Revenue dashboard and set up automatic payouts to your bank account.",
      },
      {
        question: "What's the revenue share?",
        answer:
          "We take a 15% platform fee from all earnings. Premium creators get reduced fees (10%) and additional monetization tools. Donations have no platform fee - you keep 100% minus payment processing costs.",
      },
    ],
  },
  {
    category: "Technical Issues",
    questions: [
      {
        question: "Why won't my 360° video play properly?",
        answer:
          "Common issues include: unsupported format, corrupted file, or missing 360° metadata. Try re-exporting from your camera software, ensure the file isn't corrupted, and check that 360° metadata is embedded. Contact support if issues persist.",
      },
      {
        question: "The viewer is showing a black screen",
        answer:
          "This usually indicates a loading or compatibility issue. Try refreshing the page, clearing browser cache, updating your browser, or trying a different browser. For VR headsets, ensure WebXR is enabled.",
      },
      {
        question: "How do I enable VR mode?",
        answer:
          "VR mode is automatically available for compatible headsets. Look for the VR icon in the viewer controls. Supported headsets include Oculus Quest, HTC Vive, PlayStation VR, and mobile VR with compatible phones.",
      },
    ],
  },
]

const supportTickets = [
  {
    id: "TK-001",
    subject: "Upload processing stuck",
    status: "open",
    priority: "high",
    created: "2024-01-20T10:30:00Z",
    lastUpdate: "2024-01-20T14:15:00Z",
  },
  {
    id: "TK-002",
    subject: "Payment not received",
    status: "in-progress",
    priority: "medium",
    created: "2024-01-19T09:20:00Z",
    lastUpdate: "2024-01-19T16:45:00Z",
  },
  {
    id: "TK-003",
    subject: "VR mode not working",
    status: "resolved",
    priority: "low",
    created: "2024-01-18T15:10:00Z",
    lastUpdate: "2024-01-18T17:30:00Z",
  },
]

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [ticketSubject, setTicketSubject] = useState("")
  const [ticketDescription, setTicketDescription] = useState("")
  const [ticketPriority, setTicketPriority] = useState("medium")

  const filteredFAQ = faqData.filter((category) => {
    if (selectedCategory !== "all" && category.category !== selectedCategory) return false
    if (!searchTerm) return true

    return category.questions.some(
      (q) =>
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-red-100 text-red-800"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold">Help & Support</h1>
        <p className="text-muted-foreground mt-2">Get help with your 360° content creation and platform features</p>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="text-center">
          <CardContent className="pt-6">
            <Book className="h-8 w-8 mx-auto mb-3 text-blue-600" />
            <h3 className="font-medium mb-2">Documentation</h3>
            <p className="text-sm text-muted-foreground mb-3">Comprehensive guides and tutorials</p>
            <Button variant="outline" size="sm">
              <ExternalLink className="mr-2 h-4 w-4" />
              View Docs
            </Button>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardContent className="pt-6">
            <Video className="h-8 w-8 mx-auto mb-3 text-green-600" />
            <h3 className="font-medium mb-2">Video Tutorials</h3>
            <p className="text-sm text-muted-foreground mb-3">Step-by-step video guides</p>
            <Button variant="outline" size="sm">
              <ExternalLink className="mr-2 h-4 w-4" />
              Watch Now
            </Button>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardContent className="pt-6">
            <Users className="h-8 w-8 mx-auto mb-3 text-purple-600" />
            <h3 className="font-medium mb-2">Community</h3>
            <p className="text-sm text-muted-foreground mb-3">Connect with other creators</p>
            <Button variant="outline" size="sm">
              <ExternalLink className="mr-2 h-4 w-4" />
              Join Discord
            </Button>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardContent className="pt-6">
            <Headphones className="h-8 w-8 mx-auto mb-3 text-orange-600" />
            <h3 className="font-medium mb-2">Live Chat</h3>
            <p className="text-sm text-muted-foreground mb-3">Get instant help from our team</p>
            <Button variant="outline" size="sm">
              <MessageCircle className="mr-2 h-4 w-4" />
              Start Chat
            </Button>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="faq" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="faq">FAQ</TabsTrigger>
          <TabsTrigger value="guides">Guides</TabsTrigger>
          <TabsTrigger value="support">Support Tickets</TabsTrigger>
          <TabsTrigger value="contact">Contact Us</TabsTrigger>
        </TabsList>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="space-y-6">
          {/* Search and Filter */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search frequently asked questions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Getting Started">Getting Started</SelectItem>
                    <SelectItem value="360° Content Creation">Content Creation</SelectItem>
                    <SelectItem value="Monetization">Monetization</SelectItem>
                    <SelectItem value="Technical Issues">Technical Issues</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* FAQ Content */}
          <div className="space-y-6">
            {filteredFAQ.map((category) => (
              <Card key={category.category}>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <HelpCircle className="mr-2 h-5 w-5" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((qa, index) => (
                      <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-left">{qa.question}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">{qa.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Guides Tab */}
        <TabsContent value="guides" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Getting Started Guide</CardTitle>
                <CardDescription>Complete beginner's guide to 360° content creation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                      1
                    </div>
                    <span className="text-sm">Setting up your 360° camera</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                      2
                    </div>
                    <span className="text-sm">Recording your first 360° video</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                      3
                    </div>
                    <span className="text-sm">Uploading and processing content</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                      4
                    </div>
                    <span className="text-sm">Publishing and sharing</span>
                  </div>
                </div>
                <Button className="w-full">
                  <FileText className="mr-2 h-4 w-4" />
                  Read Full Guide
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monetization Guide</CardTitle>
                <CardDescription>Learn how to earn money from your 360° content</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      1
                    </div>
                    <span className="text-sm">Setting up premium subscriptions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      2
                    </div>
                    <span className="text-sm">Enabling donations and tips</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      3
                    </div>
                    <span className="text-sm">Optimizing for ad revenue</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      4
                    </div>
                    <span className="text-sm">Tracking and withdrawing earnings</span>
                  </div>
                </div>
                <Button className="w-full bg-transparent" variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Read Full Guide
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>VR Optimization</CardTitle>
                <CardDescription>Optimize your content for VR headsets</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      1
                    </div>
                    <span className="text-sm">VR-friendly recording techniques</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      2
                    </div>
                    <span className="text-sm">Spatial audio setup</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      3
                    </div>
                    <span className="text-sm">Comfort and motion sickness prevention</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      4
                    </div>
                    <span className="text-sm">Testing across different headsets</span>
                  </div>
                </div>
                <Button className="w-full bg-transparent" variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Read Full Guide
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Advanced Features</CardTitle>
                <CardDescription>Master advanced platform features</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      1
                    </div>
                    <span className="text-sm">Interactive hotspots and annotations</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      2
                    </div>
                    <span className="text-sm">Live streaming 360° content</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      3
                    </div>
                    <span className="text-sm">Analytics and audience insights</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      4
                    </div>
                    <span className="text-sm">API integration and automation</span>
                  </div>
                </div>
                <Button className="w-full bg-transparent" variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Read Full Guide
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Support Tickets Tab */}
        <TabsContent value="support" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Create New Ticket */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Create Support Ticket</CardTitle>
                  <CardDescription>Describe your issue and we'll help you resolve it</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      placeholder="Brief description of your issue"
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={ticketPriority} onValueChange={setTicketPriority}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low - General question</SelectItem>
                        <SelectItem value="medium">Medium - Feature issue</SelectItem>
                        <SelectItem value="high">High - Cannot use platform</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Please provide detailed information about your issue, including steps to reproduce if applicable..."
                      value={ticketDescription}
                      onChange={(e) => setTicketDescription(e.target.value)}
                      className="min-h-[120px]"
                    />
                  </div>
                  <Button className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                    Submit Ticket
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Support Stats */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Support Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Average Response Time</span>
                    <span className="font-medium">2.4 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Resolution Rate</span>
                    <span className="font-medium">94%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Customer Satisfaction</span>
                    <span className="font-medium">4.8/5</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Emergency Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    For urgent issues affecting your ability to use the platform
                  </p>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Zap className="mr-2 h-4 w-4" />
                    Emergency Support
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Existing Tickets */}
          <Card>
            <CardHeader>
              <CardTitle>Your Support Tickets</CardTitle>
              <CardDescription>Track the status of your support requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {supportTickets.map((ticket) => (
                  <div key={ticket.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="font-medium">{ticket.id}</span>
                        <Badge className={getStatusColor(ticket.status)}>
                          {ticket.status === "open" && <AlertCircle className="h-3 w-3 mr-1" />}
                          {ticket.status === "in-progress" && <Clock className="h-3 w-3 mr-1" />}
                          {ticket.status === "resolved" && <CheckCircle className="h-3 w-3 mr-1" />}
                          {ticket.status}
                        </Badge>
                        <Badge variant="outline" className={getPriorityColor(ticket.priority)}>
                          {ticket.priority}
                        </Badge>
                      </div>
                      <h4 className="font-medium mb-1">{ticket.subject}</h4>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>Created: {formatDate(ticket.created)}</span>
                        <span>Last update: {formatDate(ticket.lastUpdate)}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contact Us Tab */}
        <TabsContent value="contact" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>Multiple ways to reach our support team</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Email Support</h4>
                    <p className="text-sm text-muted-foreground">support@360platform.com</p>
                    <p className="text-xs text-muted-foreground">Response within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <MessageCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Live Chat</h4>
                    <p className="text-sm text-muted-foreground">Available 24/7</p>
                    <p className="text-xs text-muted-foreground">Average response: 2 minutes</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <Phone className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Phone Support</h4>
                    <p className="text-sm text-muted-foreground">+91 1800-123-4567</p>
                    <p className="text-xs text-muted-foreground">Mon-Fri, 9 AM - 6 PM IST</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-orange-100 rounded-lg">
                    <Users className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Community Forum</h4>
                    <p className="text-sm text-muted-foreground">community.360platform.com</p>
                    <p className="text-xs text-muted-foreground">Get help from other creators</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Business Hours</CardTitle>
                <CardDescription>When our support team is available</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Monday - Friday</span>
                    <span className="text-sm font-medium">9:00 AM - 6:00 PM IST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Saturday</span>
                    <span className="text-sm font-medium">10:00 AM - 4:00 PM IST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Sunday</span>
                    <span className="text-sm font-medium">Emergency only</span>
                  </div>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Current Status</h4>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm text-green-600">All systems operational</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Last updated: 2 minutes ago</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium">Follow Us</h4>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Twitter
                    </Button>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Discord
                    </Button>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      YouTube
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
