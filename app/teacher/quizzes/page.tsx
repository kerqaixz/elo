"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, FileQuestion, Users, Clock, BarChart3 } from "lucide-react"

const quizzes = [
  {
    id: 1,
    title: "Calculus Fundamentals Quiz",
    lesson: "Introduction to Calculus",
    questions: 10,
    attempts: 42,
    avgScore: 78,
    duration: "15 min",
    status: "Active",
  },
  {
    id: 2,
    title: "WWII Key Events",
    lesson: "World War II Overview",
    questions: 15,
    attempts: 35,
    avgScore: 82,
    duration: "20 min",
    status: "Active",
  },
  {
    id: 3,
    title: "Chemical Bonds Assessment",
    lesson: "Chemical Bonding",
    questions: 12,
    attempts: 48,
    avgScore: 71,
    duration: "18 min",
    status: "Active",
  },
  {
    id: 4,
    title: "Hamlet Character Analysis",
    lesson: "Shakespeare: Hamlet",
    questions: 8,
    attempts: 29,
    avgScore: 85,
    duration: "12 min",
    status: "Paused",
  },
  {
    id: 5,
    title: "Photosynthesis Process Quiz",
    lesson: "Photosynthesis Process",
    questions: 10,
    attempts: 51,
    avgScore: 76,
    duration: "15 min",
    status: "Active",
  },
]

export default function QuizzesPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredQuizzes = quizzes.filter((quiz) =>
    quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    quiz.lesson.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">Quizzes</h1>
          <p className="text-muted-foreground">Create and manage AI-generated quizzes</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Create New Quiz
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                <FileQuestion className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Quizzes</p>
                <p className="text-2xl font-bold text-card-foreground">{quizzes.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                <Users className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Attempts</p>
                <p className="text-2xl font-bold text-card-foreground">
                  {quizzes.reduce((acc, q) => acc + q.attempts, 0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg. Score</p>
                <p className="text-2xl font-bold text-card-foreground">
                  {Math.round(quizzes.reduce((acc, q) => acc + q.avgScore, 0) / quizzes.length)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                <Clock className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Questions</p>
                <p className="text-2xl font-bold text-card-foreground">
                  {quizzes.reduce((acc, q) => acc + q.questions, 0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search quizzes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-input border-border text-foreground pl-10"
        />
      </div>

      {/* Quiz List */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">All Quizzes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="flex flex-col gap-4 rounded-lg bg-muted p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-foreground">{quiz.title}</h3>
                    <Badge
                      variant={quiz.status === "Active" ? "default" : "secondary"}
                      className={quiz.status === "Active"
                        ? "bg-primary/20 text-primary"
                        : "bg-muted-foreground/20 text-muted-foreground"
                      }
                    >
                      {quiz.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{quiz.lesson}</p>
                </div>
                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <div className="text-center">
                    <p className="font-medium text-foreground">{quiz.questions}</p>
                    <p className="text-muted-foreground">Questions</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-foreground">{quiz.attempts}</p>
                    <p className="text-muted-foreground">Attempts</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-primary">{quiz.avgScore}%</p>
                    <p className="text-muted-foreground">Avg Score</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-foreground">{quiz.duration}</p>
                    <p className="text-muted-foreground">Duration</p>
                  </div>
                  <Button variant="outline" size="sm" className="border-border text-foreground">
                    View Results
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
