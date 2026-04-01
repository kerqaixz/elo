"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, UserPlus, GraduationCap, BookOpen, Users, TrendingUp, Mail, Eye } from "lucide-react"

const teachers = [
  { id: 1, name: "Dr. Sarah Smith", email: "s.smith@school.edu", school: "Lincoln High", lessons: 24, students: 156, avgScore: 82, status: "active" },
  { id: 2, name: "Prof. Anderson", email: "anderson@school.edu", school: "Central Middle", lessons: 18, students: 98, avgScore: 78, status: "active" },
  { id: 3, name: "Dr. Williams", email: "d.williams@school.edu", school: "Westview Academy", lessons: 21, students: 124, avgScore: 85, status: "active" },
  { id: 4, name: "Prof. Davis", email: "p.davis@school.edu", school: "Riverside Elementary", lessons: 15, students: 86, avgScore: 79, status: "active" },
  { id: 5, name: "Dr. Martinez", email: "d.martinez@school.edu", school: "Lincoln High", lessons: 28, students: 178, avgScore: 88, status: "active" },
  { id: 6, name: "Prof. Thompson", email: "p.thompson@school.edu", school: "Central Middle", lessons: 12, students: 72, avgScore: 75, status: "inactive" },
]

export default function TeachersPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredTeachers = teachers.filter((teacher) =>
    teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.school.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">Teachers</h1>
          <p className="text-muted-foreground">Manage and monitor teacher performance</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <UserPlus className="mr-2 h-4 w-4" />
          Invite Teacher
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Teachers</p>
              <p className="text-2xl font-bold text-card-foreground">{teachers.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20">
              <BookOpen className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Lessons</p>
              <p className="text-2xl font-bold text-card-foreground">
                {teachers.reduce((acc, t) => acc + t.lessons, 0)}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20">
              <Users className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Students</p>
              <p className="text-2xl font-bold text-card-foreground">
                {teachers.reduce((acc, t) => acc + t.students, 0)}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg. Score</p>
              <p className="text-2xl font-bold text-primary">
                {Math.round(teachers.reduce((acc, t) => acc + t.avgScore, 0) / teachers.length)}%
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search teachers..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-input border-border text-foreground pl-10"
        />
      </div>

      {/* Teacher List */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">All Teachers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredTeachers.map((teacher) => (
              <div
                key={teacher.id}
                className="flex flex-col gap-4 rounded-lg bg-muted p-4 lg:flex-row lg:items-center"
              >
                <div className="flex items-center gap-4 flex-1">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/20 text-primary font-medium">
                      {teacher.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-foreground">{teacher.name}</h3>
                      {teacher.status === "inactive" && (
                        <Badge className="bg-muted-foreground/20 text-muted-foreground">Inactive</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{teacher.email}</p>
                    <p className="text-xs text-muted-foreground">{teacher.school}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-6 text-sm">
                  <div className="text-center">
                    <p className="font-medium text-foreground">{teacher.lessons}</p>
                    <p className="text-muted-foreground">Lessons</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-foreground">{teacher.students}</p>
                    <p className="text-muted-foreground">Students</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-primary">{teacher.avgScore}%</p>
                    <p className="text-muted-foreground">Avg Score</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-border text-foreground">
                    <Eye className="mr-1 h-4 w-4" />
                    View
                  </Button>
                  <Button variant="ghost" size="icon" className="text-muted-foreground">
                    <Mail className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
