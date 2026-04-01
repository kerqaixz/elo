"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Search, Play, CheckCircle, Clock, BookOpen } from "lucide-react"

const lessons = [
  {
    id: 1,
    title: "Introduction to Calculus",
    subject: "Mathematics",
    teacher: "Dr. Smith",
    progress: 75,
    duration: "45 min",
    status: "in-progress",
    chapters: 8,
    completedChapters: 6,
  },
  {
    id: 2,
    title: "Chemical Bonding",
    subject: "Chemistry",
    teacher: "Prof. Anderson",
    progress: 45,
    duration: "60 min",
    status: "in-progress",
    chapters: 10,
    completedChapters: 4,
  },
  {
    id: 3,
    title: "World War II Overview",
    subject: "History",
    teacher: "Dr. Williams",
    progress: 20,
    duration: "55 min",
    status: "in-progress",
    chapters: 12,
    completedChapters: 2,
  },
  {
    id: 4,
    title: "Shakespeare: Hamlet",
    subject: "Literature",
    teacher: "Prof. Davis",
    progress: 100,
    duration: "40 min",
    status: "completed",
    chapters: 6,
    completedChapters: 6,
  },
  {
    id: 5,
    title: "Photosynthesis Process",
    subject: "Biology",
    teacher: "Dr. Martinez",
    progress: 100,
    duration: "35 min",
    status: "completed",
    chapters: 5,
    completedChapters: 5,
  },
  {
    id: 6,
    title: "Linear Algebra Basics",
    subject: "Mathematics",
    teacher: "Dr. Smith",
    progress: 0,
    duration: "50 min",
    status: "not-started",
    chapters: 7,
    completedChapters: 0,
  },
]

export default function StudentLessonsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState<"all" | "in-progress" | "completed" | "not-started">("all")

  const filteredLessons = lessons.filter((lesson) => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.subject.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filter === "all" || lesson.status === filter
    return matchesSearch && matchesFilter
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-primary/20 text-primary">Completed</Badge>
      case "in-progress":
        return <Badge className="bg-secondary/20 text-secondary">In Progress</Badge>
      default:
        return <Badge className="bg-muted text-muted-foreground">Not Started</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">My Lessons</h1>
        <p className="text-muted-foreground">Access and continue your assigned lessons</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
              <CheckCircle className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold text-card-foreground">
                {lessons.filter(l => l.status === "completed").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20">
              <Play className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">In Progress</p>
              <p className="text-2xl font-bold text-card-foreground">
                {lessons.filter(l => l.status === "in-progress").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <BookOpen className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Not Started</p>
              <p className="text-2xl font-bold text-card-foreground">
                {lessons.filter(l => l.status === "not-started").length}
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
            placeholder="Search lessons..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-input border-border text-foreground pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(["all", "in-progress", "completed", "not-started"] as const).map((status) => (
            <Button
              key={status}
              variant={filter === status ? "default" : "outline"}
              onClick={() => setFilter(status)}
              size="sm"
              className={filter === status 
                ? "bg-secondary text-secondary-foreground" 
                : "border-border text-foreground hover:bg-muted"
              }
            >
              {status.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
            </Button>
          ))}
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredLessons.map((lesson) => (
          <Card key={lesson.id} className="border-border bg-card">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg text-card-foreground">{lesson.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {lesson.subject} • {lesson.teacher}
                  </p>
                </div>
                {getStatusBadge(lesson.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {lesson.duration}
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="h-4 w-4" />
                  {lesson.completedChapters}/{lesson.chapters} chapters
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="text-foreground font-medium">{lesson.progress}%</span>
                </div>
                <Progress value={lesson.progress} className="h-2" />
              </div>

              <Button
                className={`w-full ${
                  lesson.status === "completed"
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                }`}
              >
                {lesson.status === "completed" ? (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Review Lesson
                  </>
                ) : lesson.status === "in-progress" ? (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    Continue Learning
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    Start Lesson
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredLessons.length === 0 && (
        <Card className="border-border bg-card">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold text-foreground">No lessons found</h3>
            <p className="mt-2 text-muted-foreground">Try adjusting your search or filter criteria</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
