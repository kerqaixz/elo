"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, Plus, MoreVertical, Eye, Edit, Trash2, Users, BookOpen } from "lucide-react"
import Link from "next/link"

const lessons = [
  {
    id: 1,
    title: "Introduction to Calculus",
    subject: "Mathematics",
    grade: "High School",
    students: 45,
    quizzes: 3,
    status: "Published",
    lastUpdated: "2 days ago",
    completion: 78,
  },
  {
    id: 2,
    title: "World War II Overview",
    subject: "History",
    grade: "Middle School",
    students: 38,
    quizzes: 2,
    status: "Draft",
    lastUpdated: "1 week ago",
    completion: 0,
  },
  {
    id: 3,
    title: "Chemical Bonding",
    subject: "Chemistry",
    grade: "High School",
    students: 52,
    quizzes: 4,
    status: "Published",
    lastUpdated: "3 days ago",
    completion: 65,
  },
  {
    id: 4,
    title: "Shakespeare: Hamlet",
    subject: "Literature",
    grade: "High School",
    students: 31,
    quizzes: 2,
    status: "Published",
    lastUpdated: "5 days ago",
    completion: 92,
  },
  {
    id: 5,
    title: "Photosynthesis Process",
    subject: "Biology",
    grade: "Middle School",
    students: 48,
    quizzes: 3,
    status: "Published",
    lastUpdated: "1 day ago",
    completion: 54,
  },
  {
    id: 6,
    title: "Linear Algebra Basics",
    subject: "Mathematics",
    grade: "College",
    students: 28,
    quizzes: 5,
    status: "Draft",
    lastUpdated: "4 days ago",
    completion: 0,
  },
]

export default function LessonsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all")

  const filteredLessons = lessons.filter((lesson) => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.subject.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filter === "all" || lesson.status.toLowerCase() === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">My Lessons</h1>
          <p className="text-muted-foreground">Manage and organize your AI-generated lessons</p>
        </div>
        <Link href="/teacher/upload">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" />
            Create New Lesson
          </Button>
        </Link>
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
        <div className="flex gap-2">
          {(["all", "published", "draft"] as const).map((status) => (
            <Button
              key={status}
              variant={filter === status ? "default" : "outline"}
              onClick={() => setFilter(status)}
              className={filter === status 
                ? "bg-primary text-primary-foreground" 
                : "border-border text-foreground hover:bg-muted"
              }
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredLessons.map((lesson) => (
          <Card key={lesson.id} className="border-border bg-card overflow-hidden">
            <div className={`h-1 ${lesson.status === "Published" ? "bg-primary" : "bg-secondary"}`} />
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg text-card-foreground">{lesson.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{lesson.subject} • {lesson.grade}</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-muted-foreground">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {lesson.students}
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="h-4 w-4" />
                  {lesson.quizzes} quizzes
                </span>
              </div>
              
              {lesson.status === "Published" && (
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Completion</span>
                    <span className="text-foreground font-medium">{lesson.completion}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-primary transition-all"
                      style={{ width: `${lesson.completion}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <Badge
                  variant={lesson.status === "Published" ? "default" : "secondary"}
                  className={lesson.status === "Published" 
                    ? "bg-primary/20 text-primary hover:bg-primary/30" 
                    : "bg-secondary/20 text-secondary hover:bg-secondary/30"
                  }
                >
                  {lesson.status}
                </Badge>
                <span className="text-xs text-muted-foreground">{lesson.lastUpdated}</span>
              </div>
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
