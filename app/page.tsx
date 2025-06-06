"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import {
  Menu,
  X,
  Calendar,
  Users,
  Award,
  Code,
  Lightbulb,
  ChevronRight,
  ExternalLink,
  Clock,
  Mail,
  Instagram,
  Twitter,
  Linkedin,
  Github,
  Settings,
  Palette,
  CheckCircle,
  Presentation,
  Globe,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"

// Binary Rain Component
const BinaryRain = () => {
  const [binaryDigits, setBinaryDigits] = useState<
    Array<{ id: number; x: number; y: number; digit: string; size: number }>
  >([])

  useEffect(() => {
    // Create more binary digits initially
    const initialDigits = Array.from({ length: 50 }, () => ({
      id: Math.random(),
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      digit: Math.random() > 0.5 ? "1" : "0",
      size: Math.random() * 10 + 12, // Random size between 12px and 22px
    }))

    setBinaryDigits(initialDigits)

    const createBinaryDigit = () => {
      const newDigit = {
        id: Math.random(),
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        digit: Math.random() > 0.5 ? "1" : "0",
        size: Math.random() * 10 + 12, // Random size between 12px and 22px
      }
      setBinaryDigits((prev) => [...prev.slice(-80), newDigit]) // Keep more digits visible at once
    }

    // Create new digits more frequently
    const interval = setInterval(createBinaryDigit, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      <AnimatePresence>
        {binaryDigits.map((digit) => (
          <motion.div
            key={digit.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.2, scale: 1 }} // Increased opacity for better visibility
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 3 }} // Longer duration for more visibility
            className="absolute text-white font-mono"
            style={{
              left: digit.x,
              top: digit.y,
              fontSize: `${digit.size}px`,
              textShadow: "0 0 5px rgba(255,255,255,0.3)", // Add subtle glow
            }}
          >
            {digit.digit}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default function HackathonPage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [currentClubIndex, setCurrentClubIndex] = useState(0)

  // Set the hackathon date to June 25, 2025
  const hackathonDate = new Date("2025-06-28T08:00:00")

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)

    // Countdown timer
    const interval = setInterval(() => {
      const now = new Date()
      const difference = hackathonDate.getTime() - now.getTime()

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)

        setCountdown({ days, hours, minutes, seconds })
      }
    }, 1000)

    // Club carousel auto-scroll
    const clubInterval = setInterval(() => {
      setCurrentClubIndex((prev) => (prev + 1) % Math.ceil(clubs.length / 3))
    }, 4000)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearInterval(interval)
      clearInterval(clubInterval)
    }
  }, [hackathonDate])

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  const sponsors = [
    { name: "Sponsor 1", logo: "/placeholder.svg?height=80&width=180" },
    { name: "Sponsor 2", logo: "/placeholder.svg?height=80&width=180" },
    { name: "Sponsor 3", logo: "/placeholder.svg?height=80&width=180" },
    { name: "Sponsor 4", logo: "/placeholder.svg?height=80&width=180" },
  ]

  const clubs = [
    { name: "Robotics Club", logo: "/placeholder.svg?height=80&width=80", members: "45+" },
    { name: "Computer Science Society", logo: "/placeholder.svg?height=80&width=80", members: "120+" },
    { name: "Math Honor Society", logo: "/placeholder.svg?height=80&width=80", members: "67+" },
    { name: "Engineering Club", logo: "/placeholder.svg?height=80&width=80", members: "38+" },
    { name: "Science Olympiad", logo: "/placeholder.svg?height=80&width=80", members: "52+" },
    { name: "Debate Team", logo: "/placeholder.svg?height=80&width=80", members: "29+" },
    { name: "Chess Club", logo: "/placeholder.svg?height=80&width=80", members: "34+" },
    { name: "Digital Art Society", logo: "/placeholder.svg?height=80&width=80", members: "41+" },
    { name: "Drama Club", logo: "/placeholder.svg?height=80&width=80", members: "56+" },
    { name: "Music Production Club", logo: "/placeholder.svg?height=80&width=80", members: "33+" },
    { name: "Photography Club", logo: "/placeholder.svg?height=80&width=80", members: "48+" },
    { name: "Environmental Action", logo: "/placeholder.svg?height=80&width=80", members: "62+" },
  ]

  const criteria = [
    {
      title: "Innovation & Creativity",
      description:
        "How unique and original is your project? We're looking for fresh ideas that haven't been done before.",
      percentage: "25%",
      icon: <Lightbulb className="size-6" />,
      color: "from-yellow-500 to-orange-500",
    },
    {
      title: "Technical Implementation",
      description: "Show us your coding skills! How well did you execute your idea from a technical standpoint?",
      percentage: "25%",
      icon: <Settings className="size-6" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Design & User Experience",
      description: "Is your project easy to use and visually appealing? Great design makes all the difference.",
      percentage: "20%",
      icon: <Palette className="size-6" />,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Real-World Impact",
      description: "Does your project solve an actual problem? We love solutions that can make a difference.",
      percentage: "15%",
      icon: <CheckCircle className="size-6" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Presentation Skills",
      description: "Can you pitch your idea effectively? Communication is key to bringing your vision to life.",
      percentage: "10%",
      icon: <Presentation className="size-6" />,
      color: "from-red-500 to-rose-500",
    },
  ]

  const schedule = [
    { time: "8:00 AM", name: "Venue Check-in", description: "Arrive at Cal High and get your badge!" },
    { time: "8:00 AM - 8:30 AM", name: "Opening Ceremony", description: "Welcome presentation and theme reveal" },
    { time: "8:30 AM", name: "Hackathon Begins!", description: "Start building your amazing projects" },
    { time: "12:30 PM", name: "Lunch Break", description: "Grab some food and recharge" },
    { time: "1:30 PM", name: "Hacking Continues", description: "Back to building awesome projects" },
    { time: "5:00 PM - 6:00 PM", name: "Dinner Break", description: "Final meal before submissions" },
    { time: "6:00 PM", name: "Project Submissions Due", description: "Upload your projects and demos on DevPost" },
    { time: "6:30 PM", name: "Project Showcase", description: "Present to our panel of judges" },
    { time: "8:00 PM", name: "Awards Ceremony", description: "Celebrate our winners!" },
  ]

  const organizers = [
    {
      name: "Shreyan Mitra",
      role: "Lead Director",
      image: "/placeholder.svg?height=200&width=200",
      bio: "Overseeing all aspects of Grizzly Hacks",
    },
  ]

  const mainTeam = [
    {
      name: "Jordan Martinez",
      role: "Tech Lead",
      image: "/placeholder.svg?height=200&width=200",
      bio: "Full-stack developer and CS enthusiast",
    },
    {
      name: "Sam Rodriguez",
      role: "Partnerships & Sponsorships",
      image: "/placeholder.svg?height=200&width=200",
      bio: "Connects with sponsors and partners",
    },
    {
      name: "Casey Kim",
      role: "Operations",
      image: "/placeholder.svg?height=200&width=200",
      bio: "Makes sure everything runs smoothly",
    },
  ]

  const volunteers = [
    {
      name: "Alex Chen",
      role: "Volunteer",
      image: "/placeholder.svg?height=200&width=200",
      bio: "Helps with event logistics",
    },
    {
      name: "Taylor Park",
      role: "Volunteer",
      image: "/placeholder.svg?height=200&width=200",
      bio: "Assists with participant support",
    },
    {
      name: "Morgan Lee",
      role: "Volunteer",
      image: "/placeholder.svg?height=200&width=200",
      bio: "Manages registration and check-in",
    },
  ]

  const faqs = [
    {
      question: "What exactly is a hackathon?",
      answer:
        "Think of it as a 12-hour coding marathon where you team up with friends to build something awesome! You don't need to be a coding expert - we welcome everyone from beginners to advanced programmers. IMPORTANT: Make sure to register on DevPost AND complete our Google Form to secure your spot!",
    },
    {
      question: "Who can join Grizzly Hacks?",
      answer:
        "Any high school student can participate! Whether you're a freshman just starting out or a senior with years of experience, there's a place for you here.",
    },
    {
      question: "I've never coded before. Can I still participate?",
      answer:
        "We have workshops specifically for beginners, and you can always team up with more experienced coders. Plus, hackathons aren't just about coding - we need designers, idea people, and presenters too!",
    },
    {
      question: "How much does it cost to participate?",
      answer:
        "Grizzly Hacks is completely free! We've got amazing sponsors who help us provide everything you need for an incredible experience.",
    },
    {
      question: "What do I need for the in-person hackathon?",
      answer:
        "Just your computer, enthusiasm, and a signed parent consent form! We'll provide access to all the tools and platforms you'll need.",
    },
    {
      question: "How do teams work?",
      answer:
        "Teams can have up to 4 people. You can come with friends or meet new teammates during our team formation session. Flying solo? That's totally fine too!",
    },
  ]

  const nextClub = () => {
    setCurrentClubIndex((prev) => (prev + 1) % Math.ceil(clubs.length / 3))
  }

  const prevClub = () => {
    setCurrentClubIndex((prev) => (prev - 1 + Math.ceil(clubs.length / 3)) % Math.ceil(clubs.length / 3))
  }

  return (
    <div className="flex min-h-[100dvh] flex-col bg-black text-white relative">
      {/* Binary Rain effect - now with higher z-index and more visible */}
      <BinaryRain />

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? "bg-black/80 backdrop-blur-lg shadow-md" : "bg-transparent"}`}
      >
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-bold">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Black%20And%20White%20Aesthetic%20Minimalist%20Modern%20Simple%20Typography%20Coconut%20Cosmetics%20Logo%20%282%29-YZNKDntF4snkGauU13tQE9wC286ZWj.png"
              alt="Grizzly Hacks Logo"
              width={50}
              height={50}
              className="h-10 w-auto"
            />
            <span className="text-xl">Grizzly Hacks</span>
          </div>
          <nav className="hidden md:flex gap-8">
            <Link href="#about" className="text-sm font-medium text-gray-300 transition-colors hover:text-orange-500">
              About
            </Link>
            <Link
              href="#criteria"
              className="text-sm font-medium text-gray-300 transition-colors hover:text-orange-500"
            >
              Judging
            </Link>
            <Link
              href="#schedule"
              className="text-sm font-medium text-gray-300 transition-colors hover:text-orange-500"
            >
              Schedule
            </Link>
            <Link
              href="#sponsors"
              className="text-sm font-medium text-gray-300 transition-colors hover:text-orange-500"
            >
              Sponsors
            </Link>
            <Link href="#faq" className="text-sm font-medium text-gray-300 transition-colors hover:text-orange-500">
              FAQ
            </Link>
          </nav>
          <div className="hidden md:flex gap-4 items-center">
            <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white rounded-full">
              <Link
                href="https://docs.google.com/forms/d/e/1FAIpQLSfYxFkzgT0vioSxhNzP_5fNhm_yQ6HskwjX3heFwdFW310Ohw/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
              >
                Register
              </Link>
            </Button>
          </div>
          <div className="flex items-center gap-4 md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-16 inset-x-0 bg-black/95 backdrop-blur-lg border-b border-gray-800"
          >
            <div className="container py-4 flex flex-col gap-4">
              <Link
                href="#about"
                className="py-2 text-sm font-medium text-gray-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="#criteria"
                className="py-2 text-sm font-medium text-gray-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                Judging
              </Link>
              <Link
                href="#schedule"
                className="py-2 text-sm font-medium text-gray-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                Schedule
              </Link>
              <Link
                href="#sponsors"
                className="py-2 text-sm font-medium text-gray-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sponsors
              </Link>
              <Link
                href="#faq"
                className="py-2 text-sm font-medium text-gray-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                FAQ
              </Link>
              <div className="pt-2 border-t border-gray-800">
                <Button asChild className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-full">
                  <Link
                    href="https://docs.google.com/forms/d/e/1FAIpQLSfYxFkzgT0vioSxhNzP_5fNhm_yQ6HskwjX3heFwdFW310Ohw/viewform?usp=header"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Register
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </header>
      <main className="flex-1 relative z-20">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32 lg:py-40 relative overflow-hidden">
          <div className="absolute inset-0 -z-10 h-full w-full bg-black bg-[linear-gradient(to_right,#111111_1px,transparent_1px),linear-gradient(to_bottom,#111111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
          <div className="absolute top-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-3xl"></div>

          <div className="container px-4 md:px-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <Badge className="mb-4 rounded-full px-4 py-1.5 text-sm font-medium bg-orange-500/20 text-orange-500 border-orange-500/30">
                June 28, 2025 • In-Person at Cal High
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                <span className="bg-gradient-to-r from-white via-orange-500 to-white bg-clip-text text-transparent">
                  Grizzly Hacks 2025
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Ready to code something incredible? Join us for 12 hours of building, learning, and connecting with
                fellow high school innovators at Cal High!
              </p>
              <div className="bg-gradient-to-r from-orange-500/20 to-yellow-500/20 border border-orange-500/50 rounded-xl p-6 mb-8 max-w-2xl mx-auto">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <ExternalLink className="size-5 text-orange-500" />
                  <h3 className="text-xl font-bold text-orange-500">REGISTRATION DEADLINE: JUNE 25TH</h3>
                </div>
                <p className="text-white font-medium text-center mb-4">You MUST complete both steps to participate:</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white rounded-full">
                    <Link href="https://grizzly-hacks.devpost.com/" target="_blank" rel="noopener noreferrer">
                      Sign up on DevPost
                      <ExternalLink className="ml-2 size-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-orange-500 text-orange-500 hover:bg-orange-500/10 rounded-full"
                  >
                    <Link
                      href="https://docs.google.com/forms/d/e/1FAIpQLSfYxFkzgT0vioSxhNzP_5fNhm_yQ6HskwjX3heFwdFW310Ohw/viewform?usp=header"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Fill Google Form
                      <ExternalLink className="ml-2 size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="flex justify-center">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full h-12 px-8 text-base border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  Become a Sponsor
                </Button>
              </div>
              <div className="flex items-center justify-center gap-4 mt-8 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <Calendar className="size-4 text-orange-500" />
                  <span>June 28, 2025</span>
                </div>
                <div className="flex items-center gap-1">
                  <Globe className="size-4 text-orange-500" />
                  <span>Cal High School</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="size-4 text-orange-500" />
                  <span>300+ Hackers</span>
                </div>
              </div>
            </motion.div>

            {/* Countdown Timer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-4xl mx-auto mb-16"
            >
              <div className="grid grid-cols-4 gap-4 text-center">
                <motion.div
                  className="bg-gray-900/80 backdrop-blur-sm p-6 rounded-xl border border-gray-800 hover:border-orange-500/30 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">{countdown.days}</div>
                  <div className="text-sm md:text-base text-gray-400">Days</div>
                </motion.div>
                <motion.div
                  className="bg-gray-900/80 backdrop-blur-sm p-6 rounded-xl border border-gray-800 hover:border-orange-500/30 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">{countdown.hours}</div>
                  <div className="text-sm md:text-base text-gray-400">Hours</div>
                </motion.div>
                <motion.div
                  className="bg-gray-900/80 backdrop-blur-sm p-6 rounded-xl border border-gray-800 hover:border-orange-500/30 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">{countdown.minutes}</div>
                  <div className="text-sm md:text-base text-gray-400">Minutes</div>
                </motion.div>
                <motion.div
                  className="bg-gray-900/80 backdrop-blur-sm p-6 rounded-xl border border-gray-800 hover:border-orange-500/30 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">{countdown.seconds}</div>
                  <div className="text-sm md:text-base text-gray-400">Seconds</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Club Partners Carousel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="max-w-6xl mx-auto"
            >
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
                    Partnered Clubs
                  </h3>
                </div>
                <p className="text-gray-400 text-lg">Amazing clubs from our school community are backing this event!</p>
              </div>
              <div className="relative">
                <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-800/80 border border-gray-700/50 p-8 backdrop-blur-sm">
                  <div className="grid grid-cols-2 gap-8">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="group relative"
                    >
                      <div className="flex flex-col items-center text-center p-6 rounded-xl bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-gray-600/30 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10">
                        <div className="relative mb-4">
                          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
                          <Image
                            src={"/placeholder.svg"}
                            alt={"Python Club"}
                            width={80}
                            height={80}
                            className="relative rounded-full border-2 border-orange-500/30 group-hover:border-orange-500/60 transition-colors"
                          />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
                          Python Club
                        </h4>
                        <div className="flex items-center gap-1 text-orange-500">
                          <Users className="size-4" />
                          <span className="text-sm font-medium">125+ members</span>
                        </div>
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="group relative"
                    >
                      <div className="flex flex-col items-center text-center p-6 rounded-xl bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-gray-600/30 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10">
                        <div className="relative mb-4">
                          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
                          <Image
                            src={"/placeholder.svg"}
                            alt={"Cal High Arduino Club"}
                            width={80}
                            height={80}
                            className="relative rounded-full border-2 border-orange-500/30 group-hover:border-orange-500/60 transition-colors"
                          />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
                          Cal High Arduino Club
                        </h4>
                        <div className="flex items-center gap-1 text-orange-500">
                          <Users className="size-4" />
                          <span className="text-sm font-medium">125+ members</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Rest of the sections remain unchanged */}
        {/* About Section */}
        <section id="about" className="w-full py-20 md:py-32 relative">
          <div className="absolute left-0 -z-10 h-[300px] w-[300px] rounded-full bg-orange-500/10 blur-3xl"></div>
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center space-y-4 text-center mb-12"
            >
              <Badge className="rounded-full px-4 py-1.5 text-sm font-medium bg-orange-500/20 text-orange-500 border-orange-500/30">
                About the Event
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">What's Grizzly Hacks All About?</h2>
              <p className="max-w-[800px] text-gray-300 md:text-lg">
                Grizzly Hacks is where high school students come together in-person for 12 hours of pure creativity and
                coding magic. Whether you're a complete beginner or already building the next big app, this event is
                your chance to learn, create, and connect with amazing people.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 md:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col items-center text-center space-y-4"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/20 text-orange-500">
                  <Code className="size-8" />
                </div>
                <h3 className="text-xl font-bold">Learn & Build</h3>
                <p className="text-gray-300">
                  Join workshops led by industry pros and get hands-on experience building real projects. Never coded
                  before? Perfect - we'll teach you everything you need to know!
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col items-center text-center space-y-4"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/20 text-orange-500">
                  <Users className="size-8" />
                </div>
                <h3 className="text-xl font-bold">Connect & Collaborate</h3>
                <p className="text-gray-300">
                  Meet like-minded students from all over, form teams, and work together to solve real problems. Some of
                  our participants have become lifelong friends!
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col items-center text-center space-y-4"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/20 text-orange-500">
                  <Award className="size-8" />
                </div>
                <h3 className="text-xl font-bold">Win Amazing Prizes</h3>
                <p className="text-gray-300">
                  Show off your project to our panel of judges and compete for some seriously cool prizes. But honestly,
                  the experience and skills you'll gain are the real rewards.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Criteria Section */}
        <section id="criteria" className="w-full py-20 md:py-32 bg-gray-950 relative">
          <div className="absolute right-0 bottom-0 -z-10 h-[300px] w-[300px] rounded-full bg-orange-500/10 blur-3xl"></div>
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center space-y-4 text-center mb-12"
            >
              <Badge className="rounded-full px-4 py-1.5 text-sm font-medium bg-orange-500/20 text-orange-500 border-orange-500/30">
                Judging Criteria
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">How We'll Judge Your Projects</h2>
              <p className="max-w-[800px] text-gray-300 md:text-lg">
                Our awesome panel of judges will look at these five key areas when evaluating your projects. Don't
                stress too much - we're looking for effort and creativity more than perfection!
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto space-y-6">
              {criteria.map((criterion, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-gray-900/80 backdrop-blur-sm p-6 rounded-xl border border-gray-800 hover:border-orange-500/30 transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${criterion.color} text-white`}>
                        {criterion.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{criterion.title}</h3>
                        <p className="text-gray-400 mt-1">{criterion.description}</p>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-orange-500">{criterion.percentage}</div>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full bg-gradient-to-r ${criterion.color}`}
                      style={{ width: criterion.percentage }}
                    ></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Schedule Section */}
        <section id="schedule" className="w-full py-20 md:py-32 relative">
          <div className="absolute inset-0 -z-10 h-full w-full bg-black bg-[linear-gradient(to_right,#111111_1px,transparent_1px),linear-gradient(to_bottom,#111111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_40%,transparent_100%)]"></div>
          <div className="container px-4 md:px-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center space-y-4 text-center mb-12"
            >
              <Badge className="rounded-full px-4 py-1.5 text-sm font-medium bg-orange-500/20 text-orange-500 border-orange-500/30">
                Event Schedule
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Your 12-Hour Adventure</h2>
              <p className="max-w-[800px] text-gray-300 md:text-lg">
                Here's what we have planned for our epic 12-hour in-person hackathon. All times are in PST, and don't
                worry - we'll send reminders!
              </p>
            </motion.div>

            <div className="mx-auto max-w-4xl">
              <div className="space-y-4">
                {schedule.map((event, eventIndex) => (
                  <motion.div
                    key={eventIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: eventIndex * 0.03 }}
                    className="flex items-start p-6 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-orange-500/30 transition-all duration-300 hover:bg-gray-900/70"
                  >
                    <div className="flex items-center justify-center size-12 rounded-full bg-orange-500/20 text-orange-500 mr-6 shrink-0">
                      <Clock className="size-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-white mb-1">{event.name}</h4>
                      <p className="text-orange-500 font-medium mb-2">{event.time}</p>
                      <p className="text-gray-400 text-sm">{event.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sponsors Section */}
        <section id="sponsors" className="w-full py-20 md:py-32 bg-gray-950">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center space-y-4 text-center mb-12"
            >
              <Badge className="rounded-full px-4 py-1.5 text-sm font-medium bg-orange-500/20 text-orange-500 border-orange-500/30">
                Our Sponsors
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Amazing Companies Supporting Us</h2>
              <p className="max-w-[800px] text-gray-300 md:text-lg">
                Grizzly Hacks wouldn't be possible without these incredible sponsors who believe in empowering the next
                generation of innovators.
              </p>
            </motion.div>

            <div className="space-y-12">
              <div>
                <h3 className="text-xl font-bold text-center mb-8">Gold Sponsors</h3>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-8 items-center justify-items-center">
                  {sponsors.slice(0, 2).map((sponsor, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="bg-gray-900/50 p-8 rounded-lg border border-gray-800 w-full max-w-xs flex items-center justify-center h-32"
                    >
                      <Image
                        src={sponsor.logo || "/placeholder.svg"}
                        alt={sponsor.name}
                        width={180}
                        height={80}
                        className="max-h-16 w-auto opacity-80 hover:opacity-100 transition-opacity"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-center mb-8">Silver Sponsors</h3>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-8 items-center justify-items-center">
                  {sponsors.slice(2, 4).map((sponsor, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 w-full max-w-xs flex items-center justify-center h-24"
                    >
                      <Image
                        src={sponsor.logo || "/placeholder.svg"}
                        alt={sponsor.name}
                        width={150}
                        height={60}
                        className="max-h-12 w-auto opacity-70 hover:opacity-100 transition-opacity"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <Button className="rounded-full bg-orange-500 hover:bg-orange-600 text-white">
                  Sponsor Our Event
                  <ExternalLink className="ml-2 size-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="w-full py-20 md:py-32 relative">
          <div className="absolute left-0 top-0 -z-10 h-[300px] w-[300px] rounded-full bg-orange-500/10 blur-3xl"></div>
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center space-y-4 text-center mb-12"
            >
              <Badge className="rounded-full px-4 py-1.5 text-sm font-medium bg-orange-500/20 text-orange-500 border-orange-500/30">
                Our Team
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Meet the Organizers</h2>
              <p className="max-w-[800px] text-gray-300 md:text-lg">
                We're just a group of passionate Cal High students who wanted to create something awesome for our
                community. Here are the people working behind the scenes to make this event incredible!
              </p>
            </motion.div>

            <div className="space-y-12">
              {/* Lead Director */}
              <div className="flex justify-center">
                {organizers.map((member, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="mb-4 rounded-full overflow-hidden border-2 border-orange-500/50 p-1">
                      <Image
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        width={150}
                        height={150}
                        className="rounded-full size-32 object-cover"
                      />
                    </div>
                    <h3 className="font-bold text-lg">{member.name}</h3>
                    <p className="text-sm text-orange-500 mb-2">{member.role}</p>
                    <p className="text-xs text-gray-400">{member.bio}</p>
                  </motion.div>
                ))}
              </div>

              {/* Main Team */}
              <div>
                <h3 className="text-xl font-bold text-center mb-8">Core Team</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                  {mainTeam.map((member, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="flex flex-col items-center text-center"
                    >
                      <div className="mb-4 rounded-full overflow-hidden border-2 border-orange-500/50 p-1">
                        <Image
                          src={member.image || "/placeholder.svg"}
                          alt={member.name}
                          width={150}
                          height={150}
                          className="rounded-full size-32 object-cover"
                        />
                      </div>
                      <h3 className="font-bold">{member.name}</h3>
                      <p className="text-sm text-orange-500 mb-2">{member.role}</p>
                      <p className="text-xs text-gray-400">{member.bio}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Volunteers */}
              <div>
                <h3 className="text-lg font-semibold text-center mb-8 text-gray-300">Volunteering Team</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                  {volunteers.map((member, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="flex flex-col items-center text-center"
                    >
                      <div className="mb-4 rounded-full overflow-hidden border-2 border-gray-600/50 p-1">
                        <Image
                          src={member.image || "/placeholder.svg"}
                          alt={member.name}
                          width={120}
                          height={120}
                          className="rounded-full size-24 object-cover"
                        />
                      </div>
                      <h3 className="font-medium text-sm">{member.name}</h3>
                      <p className="text-xs text-gray-500 mb-1">{member.role}</p>
                      <p className="text-xs text-gray-600">{member.bio}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Judges Section */}
        <section className="w-full py-20 md:py-32 bg-gray-950 relative">
          <div className="absolute right-0 top-0 -z-10 h-[300px] w-[300px] rounded-full bg-orange-500/10 blur-3xl"></div>
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center space-y-4 text-center mb-12"
            >
              <Badge className="rounded-full px-4 py-1.5 text-sm font-medium bg-orange-500/20 text-orange-500 border-orange-500/30">
                Our Judges
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Meet Our Expert Panel</h2>
              <p className="max-w-[800px] text-gray-300 md:text-lg">
                Our distinguished judges bring years of industry experience and will evaluate your projects based on
                innovation, technical implementation, and real-world impact.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  name: "Dr. Sarah Chen",
                  role: "Senior Software Engineer",
                  company: "Google",
                  image: "/placeholder.svg?height=200&width=200",
                  bio: "10+ years in AI and machine learning",
                },
                {
                  name: "Marcus Rodriguez",
                  role: "Product Manager",
                  company: "Meta",
                  image: "/placeholder.svg?height=200&width=200",
                  bio: "Expert in product development and UX",
                },
                {
                  name: "Emily Johnson",
                  role: "Startup Founder",
                  company: "TechVentures",
                  image: "/placeholder.svg?height=200&width=200",
                  bio: "Serial entrepreneur and investor",
                },
              ].map((judge, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col items-center text-center bg-gray-900/50 p-6 rounded-xl border border-gray-800 hover:border-orange-500/30 transition-colors"
                >
                  <div className="mb-4 rounded-full overflow-hidden border-2 border-orange-500/50 p-1">
                    <Image
                      src={judge.image || "/placeholder.svg"}
                      alt={judge.name}
                      width={150}
                      height={150}
                      className="rounded-full size-32 object-cover"
                    />
                  </div>
                  <h3 className="font-bold text-lg">{judge.name}</h3>
                  <p className="text-sm text-orange-500 mb-1">{judge.role}</p>
                  <p className="text-sm text-gray-400 mb-2">{judge.company}</p>
                  <p className="text-xs text-gray-500">{judge.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="w-full py-20 md:py-32 bg-gray-950 relative">
          <div className="absolute right-0 bottom-0 -z-10 h-[300px] w-[300px] rounded-full bg-orange-500/10 blur-3xl"></div>
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center space-y-4 text-center mb-12"
            >
              <Badge className="rounded-full px-4 py-1.5 text-sm font-medium bg-orange-500/20 text-orange-500 border-orange-500/30">
                Got Questions?
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">We've Got Answers</h2>
              <p className="max-w-[800px] text-gray-300 md:text-lg">
                Here are the most common questions we get about Grizzly Hacks. Don't see your question? Just shoot us a
                message!
              </p>
            </motion.div>

            <div className="mx-auto max-w-3xl">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <AccordionItem value={`item-${i}`} className="border-b border-gray-800 py-2">
                      <AccordionTrigger className="text-left font-medium hover:no-underline hover:text-orange-500">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-400">{faq.answer}</AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-20 md:py-32 bg-gradient-to-br from-orange-500 to-orange-600 text-white relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

          <div className="container px-4 md:px-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center space-y-6 text-center"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">Ready to Code Your Dreams?</h2>
              <p className="mx-auto max-w-[700px] text-white/80 md:text-xl">
                Join us for an unforgettable day of coding, learning, and making new friends. Register now and let's
                build something amazing together!
              </p>
              <div className="bg-white/10 border border-white/30 rounded-xl p-4 mb-6 max-w-lg mx-auto">
                <p className="text-white font-bold text-center">🔥 DEADLINE: Complete both forms by June 25th! 🔥</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="rounded-full h-12 px-8 text-base bg-white text-orange-600 hover:bg-white/90"
                >
                  <Link
                    href="https://docs.google.com/forms/d/e/1FAIpQLSfYxFkzgT0vioSxhNzP_5fNhm_yQ6HskwjX3heFwdFW310Ohw/viewform?usp=header"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Register
                    <ChevronRight className="ml-2 size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full h-12 px-8 text-base bg-transparent border-white text-white hover:bg-white/10"
                >
                  <Link href="mailto:grizzlyhacksteam@gmail.com">Have Questions?</Link>
                </Button>
              </div>
              <p className="text-sm text-white/80 mt-4">
                Registration closes June 20, 2025. Spots are filling up fast!
              </p>
            </motion.div>
          </div>
        </section>
      </main>
      <footer className="w-full border-t border-gray-800 bg-black">
        <div className="container flex flex-col gap-8 px-4 py-10 md:px-6 lg:py-16">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div className="space-y-4 max-w-sm">
              <div className="flex items-center gap-2 font-bold">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Black%20And%20White%20Aesthetic%20Minimalist%20Modern%20Simple%20Typography%20Coconut%20Cosmetics%20Logo%20%282%29-YZNKDntF4snkGauU13tQE9wC286ZWj.png"
                  alt="Grizzly Hacks Logo"
                  width={40}
                  height={40}
                  className="h-8 w-auto"
                />
                <span>Grizzly Hacks</span>
              </div>
              <p className="text-sm text-gray-400">
                A 12-hour in-person hackathon where high school students collaborate, learn, and build incredible
                projects at Cal High.
              </p>
              <p className="text-xs text-gray-500">501(c)(3) approved by TLEEM</p>
              <div className="flex gap-4">
                <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <Instagram className="size-5" />
                  <span className="sr-only">Instagram</span>
                </Link>
                <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <Twitter className="size-5" />
                  <span className="sr-only">Twitter</span>
                </Link>
                <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <Linkedin className="size-5" />
                  <span className="sr-only">LinkedIn</span>
                </Link>
                <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <Github className="size-5" />
                  <span className="sr-only">GitHub</span>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h4 className="text-sm font-bold">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="#about" className="text-gray-400 hover:text-orange-500 transition-colors">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="#criteria" className="text-gray-400 hover:text-orange-500 transition-colors">
                      Judging
                    </Link>
                  </li>
                  <li>
                    <Link href="#schedule" className="text-gray-400 hover:text-orange-500 transition-colors">
                      Schedule
                    </Link>
                  </li>
                  <li>
                    <Link href="#sponsors" className="text-gray-400 hover:text-orange-500 transition-colors">
                      Sponsors
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-bold">Resources</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link
                      href="https://grizzly-hacks.devpost.com/"
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                    >
                      Participant Guide
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                      Code of Conduct
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                      Sponsor Info
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-bold">Contact</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Mail className="size-4 text-orange-500" />
                    <Link
                      href="mailto:grizzlyhacksteam@gmail.com"
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                    >
                      grizzlyhacksteam@gmail.com
                    </Link>
                  </li>
                  <li className="flex items-center gap-2">
                    <Globe className="size-4 text-orange-500" />
                    <span className="text-gray-400">Cal High School</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row justify-between items-center border-t border-gray-800 pt-8">
            <p className="text-xs text-gray-400">
              &copy; {new Date().getFullYear()} Grizzly Hacks. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-xs text-gray-400 hover:text-orange-500 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-xs text-gray-400 hover:text-orange-500 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
