"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { LayoutDashboard, Upload, BookOpen, FileQuestion, Users, BarChart3 } from "lucide-react"

const teacherNavItems = [
  { label: "Dashboard", href: "/teacher", icon: LayoutDashboard },
  { label: "Upload Content", href: "/teacher/upload", icon: Upload },
  { label: "My Lessons", href: "/teacher/lessons", icon: BookOpen },
  { label: "Quizzes", href: "/teacher/quizzes", icon: FileQuestion },
  { label: "Students", href: "/teacher/students", icon: Users },
  { label: "Analytics", href: "/teacher/analytics", icon: BarChart3 },
]

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={teacherNavItems} role="teacher" userName="Dr. Smith">
      {children}
    </DashboardLayout>
  )
}
