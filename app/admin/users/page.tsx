"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, UserPlus, MoreVertical, Mail, Trash2, Edit, Users, GraduationCap, Shield } from "lucide-react"

const users = [
  { id: 1, name: "Alex Johnson", email: "alex.j@school.edu", role: "student", school: "Lincoln High", status: "active", lastActive: "2 hours ago" },
  { id: 2, name: "Dr. Sarah Smith", email: "s.smith@school.edu", role: "teacher", school: "Lincoln High", status: "active", lastActive: "1 hour ago" },
  { id: 3, name: "Maria Garcia", email: "m.garcia@school.edu", role: "student", school: "Westview Academy", status: "active", lastActive: "30 mins ago" },
  { id: 4, name: "Prof. Anderson", email: "anderson@school.edu", role: "teacher", school: "Central Middle", status: "active", lastActive: "3 hours ago" },
  { id: 5, name: "John Davis", email: "j.davis@school.edu", role: "student", school: "Lincoln High", status: "inactive", lastActive: "5 days ago" },
  { id: 6, name: "Admin User", email: "admin@edugen.ai", role: "admin", school: "System", status: "active", lastActive: "Just now" },
  { id: 7, name: "Lisa Wang", email: "l.wang@school.edu", role: "student", school: "Riverside Elementary", status: "active", lastActive: "4 hours ago" },
  { id: 8, name: "Dr. Williams", email: "d.williams@school.edu", role: "teacher", school: "Westview Academy", status: "active", lastActive: "2 hours ago" },
]

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState<"all" | "student" | "teacher" | "admin">("all")

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = roleFilter === "all" || user.role === roleFilter
    return matchesSearch && matchesRole
  })

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return <Badge className="bg-primary/20 text-primary">Admin</Badge>
      case "teacher":
        return <Badge className="bg-secondary/20 text-secondary">Teacher</Badge>
      default:
        return <Badge className="bg-muted text-muted-foreground">Student</Badge>
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Shield className="h-4 w-4" />
      case "teacher":
        return <GraduationCap className="h-4 w-4" />
      default:
        return <Users className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">User Management</h1>
          <p className="text-muted-foreground">Manage all platform users</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <UserPlus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <Users className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Users</p>
              <p className="text-2xl font-bold text-card-foreground">{users.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <Users className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Students</p>
              <p className="text-2xl font-bold text-card-foreground">
                {users.filter(u => u.role === "student").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Teachers</p>
              <p className="text-2xl font-bold text-card-foreground">
                {users.filter(u => u.role === "teacher").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Admins</p>
              <p className="text-2xl font-bold text-card-foreground">
                {users.filter(u => u.role === "admin").length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-input border-border text-foreground pl-10"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "student", "teacher", "admin"] as const).map((role) => (
            <Button
              key={role}
              variant={roleFilter === role ? "default" : "outline"}
              onClick={() => setRoleFilter(role)}
              className={roleFilter === role 
                ? "bg-primary text-primary-foreground" 
                : "border-border text-foreground hover:bg-muted"
              }
            >
              {role.charAt(0).toUpperCase() + role.slice(1)}s
            </Button>
          ))}
        </div>
      </div>

      {/* User List */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">All Users ({filteredUsers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="flex flex-col gap-4 rounded-lg bg-muted p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4 flex-1">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/20 text-primary font-medium">
                      {user.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-foreground">{user.name}</h3>
                      {getRoleBadge(user.role)}
                      {user.status === "inactive" && (
                        <Badge className="bg-muted-foreground/20 text-muted-foreground">Inactive</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <p className="text-xs text-muted-foreground">{user.school}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Last active</p>
                    <p className="text-sm text-foreground">{user.lastActive}</p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="text-muted-foreground">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Mail className="mr-2 h-4 w-4" />
                        Send Email
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
