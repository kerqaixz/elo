"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileQuestion, Clock, CheckCircle, AlertCircle, Trophy, Play } from "lucide-react"

const quizzes = [
  {
    id: 1,
    title: "Calculus Fundamentals Quiz",
    lesson: "Introduction to Calculus",
    questions: 10,
    duration: "15 min",
    dueDate: "Tomorrow",
    status: "pending",
    score: null,
  },
  {
    id: 2,
    title: "Chemical Bonds Assessment",
    lesson: "Chemical Bonding",
    questions: 12,
    duration: "18 min",
    dueDate: "In 3 days",
    status: "pending",
    score: null,
  },
  {
    id: 3,
    title: "WWII Key Events",
    lesson: "World War II Overview",
    questions: 15,
    duration: "20 min",
    dueDate: "In 5 days",
    status: "pending",
    score: null,
  },
  {
    id: 4,
    title: "Hamlet Character Analysis",
    lesson: "Shakespeare: Hamlet",
    questions: 8,
    duration: "12 min",
    dueDate: "Completed",
    status: "completed",
    score: 92,
  },
  {
    id: 5,
    title: "Photosynthesis Quiz",
    lesson: "Photosynthesis Process",
    questions: 10,
    duration: "15 min",
    dueDate: "Completed",
    status: "completed",
    score: 78,
  },
  {
    id: 6,
    title: "Cell Structure Test",
    lesson: "Biology Basics",
    questions: 12,
    duration: "18 min",
    dueDate: "Completed",
    status: "completed",
    score: 85,
  },
]

export default function StudentQuizzesPage() {
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all")

  const filteredQuizzes = quizzes.filter((quiz) => {
    return filter === "all" || quiz.status === filter
  })

  const pendingQuizzes = quizzes.filter(q => q.status === "pending")
  const completedQuizzes = quizzes.filter(q => q.status === "completed")
  const avgScore = completedQuizzes.length > 0
    ? Math.round(completedQuizzes.reduce((acc, q) => acc + (q.score || 0), 0) / completedQuizzes.length)
    : 0

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-primary"
    if (score >= 70) return "text-secondary"
    return "text-destructive"
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Quizzes</h1>
        <p className="text-muted-foreground">Test your knowledge and track your progress</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20">
              <AlertCircle className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold text-card-foreground">{pendingQuizzes.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
              <CheckCircle className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold text-card-foreground">{completedQuizzes.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
              <Trophy className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg. Score</p>
              <p className="text-2xl font-bold text-primary">{avgScore}%</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <FileQuestion className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Questions</p>
              <p className="text-2xl font-bold text-card-foreground">
                {quizzes.reduce((acc, q) => acc + q.questions, 0)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {(["all", "pending", "completed"] as const).map((status) => (
          <Button
            key={status}
            variant={filter === status ? "default" : "outline"}
            onClick={() => setFilter(status)}
            className={filter === status 
              ? "bg-secondary text-secondary-foreground" 
              : "border-border text-foreground hover:bg-muted"
            }
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
            {status === "pending" && ` (${pendingQuizzes.length})`}
            {status === "completed" && ` (${completedQuizzes.length})`}
          </Button>
        ))}
      </div>

      {/* Quizzes List */}
      <div className="space-y-4">
        {filteredQuizzes.map((quiz) => (
          <Card key={quiz.id} className="border-border bg-card">
            <CardContent className="p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                    quiz.status === "completed" ? "bg-primary/20" : "bg-secondary/20"
                  }`}>
                    <FileQuestion className={`h-6 w-6 ${
                      quiz.status === "completed" ? "text-primary" : "text-secondary"
                    }`} />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{quiz.title}</h3>
                    <p className="text-sm text-muted-foreground">{quiz.lesson}</p>
                    <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <FileQuestion className="h-4 w-4" />
                        {quiz.questions} questions
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {quiz.duration}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {quiz.status === "completed" ? (
                    <>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Your Score</p>
                        <p className={`text-2xl font-bold ${getScoreColor(quiz.score!)}`}>
                          {quiz.score}%
                        </p>
                      </div>
                      <Button variant="outline" className="border-border text-foreground">
                        Review Answers
                      </Button>
                    </>
                  ) : (
                    <>
                      <div className="text-right">
                        <Badge className="bg-secondary/20 text-secondary">{quiz.dueDate}</Badge>
                      </div>
                      <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                        <Play className="mr-2 h-4 w-4" />
                        Start Quiz
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredQuizzes.length === 0 && (
        <Card className="border-border bg-card">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileQuestion className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold text-foreground">No quizzes found</h3>
            <p className="mt-2 text-muted-foreground">Check back later for new quizzes</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
