"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, UserPlus, Mail, TrendingUp, TrendingDown, Minus } from "lucide-react"

const students = [
  { id: 1, name: "Alex Johnson", email: "alex.j@school.edu", lessons: 8, quizzes: 12, avgScore: 92, trend: "up", lastActive: "2 hours ago" },
  { id: 2, name: "Maria Garcia", email: "maria.g@school.edu", lessons: 7, quizzes: 10, avgScore: 88, trend: "up", lastActive: "1 hour ago" },
  { id: 3, name: "James Wilson", email: "james.w@school.edu", lessons: 6, quizzes: 8, avgScore: 75, trend: "down", lastActive: "3 hours ago" },
  { id: 4, name: "Sarah Chen", email: "sarah.c@school.edu", lessons: 8, quizzes: 14, avgScore: 95, trend: "up", lastActive: "30 mins ago" },
  { id: 5, name: "Michael Brown", email: "michael.b@school.edu", lessons: 5, quizzes: 6, avgScore: 68, trend: "down", lastActive: "1 day ago" },
  { id: 6, name: "Emily Davis", email: "emily.d@school.edu", lessons: 7, quizzes: 11, avgScore: 82, trend: "stable", lastActive: "4 hours ago" },
  { id: 7, name: "David Lee", email: "david.l@school.edu", lessons: 8, quizzes: 13, avgScore: 89, trend: "up", lastActive: "1 hour ago" },
  { id: 8, name: "Lisa Wang", email: "lisa.w@school.edu", lessons: 6, quizzes: 9, avgScore: 78, trend: "stable", lastActive: "5 hours ago" },
]

export default function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-primary" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-destructive" />
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-primary"
    if (score >= 70) return "text-foreground"
    return "text-destructive"
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">Students</h1>
          <p className="text-muted-foreground">Monitor student progress and engagement</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <UserPlus className="mr-2 h-4 w-4" />
          Invite Students
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Total Students</p>
            <p className="text-2xl font-bold text-card-foreground">{students.length}</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Active Today</p>
            <p className="text-2xl font-bold text-card-foreground">6</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Avg. Score</p>
            <p className="text-2xl font-bold text-primary">
              {Math.round(students.reduce((acc, s) => acc + s.avgScore, 0) / students.length)}%
            </p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">At Risk</p>
            <p className="text-2xl font-bold text-destructive">
              {students.filter((s) => s.avgScore < 70).length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search students..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-input border-border text-foreground pl-10"
        />
      </div>

      {/* Student List */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">All Students</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredStudents.map((student) => (
              <div
                key={student.id}
                className="flex flex-col gap-4 rounded-lg bg-muted p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4 flex-1">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/20 text-primary font-medium">
                      {student.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-foreground">{student.name}</h3>
                      {student.avgScore < 70 && (
                        <Badge className="bg-destructive/20 text-destructive">At Risk</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{student.email}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <div className="text-center">
                    <p className="font-medium text-foreground">{student.lessons}</p>
                    <p className="text-muted-foreground">Lessons</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-foreground">{student.quizzes}</p>
                    <p className="text-muted-foreground">Quizzes</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center gap-1">
                      <p className={`font-medium ${getScoreColor(student.avgScore)}`}>{student.avgScore}%</p>
                      {getTrendIcon(student.trend)}
                    </div>
                    <p className="text-muted-foreground">Avg Score</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">{student.lastActive}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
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
