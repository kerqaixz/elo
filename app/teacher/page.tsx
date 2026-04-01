"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, BookOpen, Users, TrendingUp, FileQuestion, Clock, ArrowRight } from "lucide-react"

const stats = [
  { label: "Total Lessons", value: "24", icon: BookOpen, change: "+3 this week" },
  { label: "Active Students", value: "156", icon: Users, change: "+12 this month" },
  { label: "Quizzes Created", value: "48", icon: FileQuestion, change: "+5 this week" },
  { label: "Avg. Completion", value: "87%", icon: TrendingUp, change: "+2% this month" },
]

const recentLessons = [
  { id: 1, title: "Introduction to Calculus", subject: "Mathematics", students: 45, status: "Published" },
  { id: 2, title: "World War II Overview", subject: "History", students: 38, status: "Draft" },
  { id: 3, title: "Chemical Bonding", subject: "Chemistry", students: 52, status: "Published" },
  { id: 4, title: "Shakespeare: Hamlet", subject: "Literature", students: 31, status: "Published" },
]

const recentActivity = [
  { id: 1, action: "Quiz completed", student: "Alex Johnson", lesson: "Introduction to Calculus", time: "5 mins ago", score: "92%" },
  { id: 2, action: "Lesson viewed", student: "Maria Garcia", lesson: "Chemical Bonding", time: "12 mins ago" },
  { id: 3, action: "Question asked", student: "James Wilson", lesson: "World War II Overview", time: "25 mins ago" },
  { id: 4, action: "Quiz completed", student: "Sarah Chen", lesson: "Shakespeare: Hamlet", time: "1 hour ago", score: "78%" },
]

export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">Teacher Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Dr. Smith. Here is what is happening today.</p>
        </div>
        <Link href="/teacher/upload">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Upload className="mr-2 h-4 w-4" />
            Upload New Content
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-border bg-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                  <p className="text-xs text-primary">{stat.change}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Lessons */}
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-card-foreground">Recent Lessons</CardTitle>
            <Link href="/teacher/lessons">
              <Button variant="ghost" size="sm" className="text-primary">
                View All
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentLessons.map((lesson) => (
                <div key={lesson.id} className="flex items-center justify-between rounded-lg bg-muted p-4">
                  <div>
                    <p className="font-medium text-foreground">{lesson.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {lesson.subject} • {lesson.students} students
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-medium ${
                      lesson.status === "Published"
                        ? "bg-primary/20 text-primary"
                        : "bg-secondary/20 text-secondary"
                    }`}
                  >
                    {lesson.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-card-foreground">Recent Activity</CardTitle>
            <Link href="/teacher/analytics">
              <Button variant="ghost" size="sm" className="text-primary">
                View Analytics
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-medium text-foreground">
                    {activity.student.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">
                      <span className="font-medium">{activity.student}</span>{" "}
                      <span className="text-muted-foreground">{activity.action}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">{activity.lesson}</p>
                    <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {activity.time}
                      {activity.score && (
                        <span className="ml-2 rounded bg-primary/20 px-1.5 py-0.5 text-primary">
                          Score: {activity.score}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/teacher/upload">
              <Button variant="outline" className="h-auto w-full flex-col gap-2 py-6 border-border text-foreground hover:bg-muted">
                <Upload className="h-6 w-6 text-primary" />
                <span>Upload Content</span>
              </Button>
            </Link>
            <Link href="/teacher/lessons">
              <Button variant="outline" className="h-auto w-full flex-col gap-2 py-6 border-border text-foreground hover:bg-muted">
                <BookOpen className="h-6 w-6 text-secondary" />
                <span>Manage Lessons</span>
              </Button>
            </Link>
            <Link href="/teacher/quizzes">
              <Button variant="outline" className="h-auto w-full flex-col gap-2 py-6 border-border text-foreground hover:bg-muted">
                <FileQuestion className="h-6 w-6 text-primary" />
                <span>Create Quiz</span>
              </Button>
            </Link>
            <Link href="/teacher/students">
              <Button variant="outline" className="h-auto w-full flex-col gap-2 py-6 border-border text-foreground hover:bg-muted">
                <Users className="h-6 w-6 text-secondary" />
                <span>View Students</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
