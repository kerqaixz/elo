"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { LayoutDashboard, Users, GraduationCap, BarChart3, AlertTriangle, Settings } from "lucide-react"

const adminNavItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Teachers", href: "/admin/teachers", icon: GraduationCap },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "At-Risk Students", href: "/admin/at-risk", icon: AlertTriangle },
  { label: "Settings", href: "/admin/settings", icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={adminNavItems} role="admin" userName="Admin User">
      {children}
    </DashboardLayout>
  )
}
