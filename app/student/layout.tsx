"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { LayoutDashboard, BookOpen, FileQuestion, MessageSquare, Trophy, User } from "lucide-react"

const studentNavItems = [
  { label: "Dashboard", href: "/student", icon: LayoutDashboard },
  { label: "My Lessons", href: "/student/lessons", icon: BookOpen },
  { label: "Quizzes", href: "/student/quizzes", icon: FileQuestion },
  { label: "AI Tutor", href: "/student/tutor", icon: MessageSquare },
  { label: "Achievements", href: "/student/achievements", icon: Trophy },
  { label: "Profile", href: "/student/profile", icon: User },
]

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={studentNavItems} role="student" userName="Alex Johnson">
      {children}
    </DashboardLayout>
  )
}
