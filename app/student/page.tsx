"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Trophy, Target, Clock, ArrowRight, Play, MessageSquare, Star } from "lucide-react"

const stats = [
  { label: "Lessons Completed", value: "12", total: "18", icon: BookOpen },
  { label: "Quizzes Passed", value: "8", total: "10", icon: Target },
  { label: "Current Streak", value: "7", suffix: "days", icon: Trophy },
  { label: "Study Time", value: "24", suffix: "hrs", icon: Clock },
]

const currentLessons = [
  { id: 1, title: "Introduction to Calculus", subject: "Mathematics", progress: 75, teacher: "Dr. Smith" },
  { id: 2, title: "Chemical Bonding", subject: "Chemistry", progress: 45, teacher: "Prof. Anderson" },
  { id: 3, title: "World War II Overview", subject: "History", progress: 20, teacher: "Dr. Williams" },
]

const upcomingQuizzes = [
  { id: 1, title: "Calculus Fundamentals", dueDate: "Tomorrow", questions: 10, duration: "15 min" },
  { id: 2, title: "Chemical Bonds Assessment", dueDate: "In 3 days", questions: 12, duration: "18 min" },
]

const achievements = [
  { id: 1, title: "Quick Learner", description: "Complete 5 lessons in a week", earned: true },
  { id: 2, title: "Perfect Score", description: "Get 100% on a quiz", earned: true },
  { id: 3, title: "Dedicated Student", description: "7-day learning streak", earned: true },
  { id: 4, title: "Knowledge Master", description: "Complete all lessons", earned: false },
]

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">Welcome back, Alex!</h1>
          <p className="text-muted-foreground">Continue your learning journey. You are doing great!</p>
        </div>
        <Link href="/student/tutor">
          <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <MessageSquare className="mr-2 h-4 w-4" />
            Ask AI Tutor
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
                  <p className="text-2xl font-bold text-card-foreground">
                    {stat.value}
                    {stat.total && <span className="text-muted-foreground">/{stat.total}</span>}
                    {stat.suffix && <span className="text-lg ml-1">{stat.suffix}</span>}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                  <stat.icon className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Current Lessons */}
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-card-foreground">Continue Learning</CardTitle>
            <Link href="/student/lessons">
              <Button variant="ghost" size="sm" className="text-secondary">
                View All
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentLessons.map((lesson) => (
              <div key={lesson.id} className="rounded-lg bg-muted p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-foreground">{lesson.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {lesson.subject} • {lesson.teacher}
                    </p>
                  </div>
                  <Button size="sm" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                    <Play className="mr-1 h-3 w-3" />
                    Continue
                  </Button>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground font-medium">{lesson.progress}%</span>
                  </div>
                  <Progress value={lesson.progress} className="h-2" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Quizzes */}
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-card-foreground">Upcoming Quizzes</CardTitle>
            <Link href="/student/quizzes">
              <Button variant="ghost" size="sm" className="text-secondary">
                View All
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingQuizzes.map((quiz) => (
              <div key={quiz.id} className="flex items-center justify-between rounded-lg bg-muted p-4">
                <div>
                  <h3 className="font-medium text-foreground">{quiz.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {quiz.questions} questions • {quiz.duration}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-primary">{quiz.dueDate}</p>
                  <Button size="sm" variant="outline" className="mt-2 border-border text-foreground">
                    Start Quiz
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card className="border-border bg-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-card-foreground">Your Achievements</CardTitle>
          <Link href="/student/achievements">
            <Button variant="ghost" size="sm" className="text-secondary">
              View All
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`rounded-lg border p-4 text-center ${
                  achievement.earned
                    ? "border-primary bg-primary/10"
                    : "border-border bg-muted opacity-50"
                }`}
              >
                <div className={`mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full ${
                  achievement.earned ? "bg-primary" : "bg-muted-foreground/20"
                }`}>
                  <Star className={`h-6 w-6 ${achievement.earned ? "text-primary-foreground" : "text-muted-foreground"}`} />
                </div>
                <h4 className={`font-medium ${achievement.earned ? "text-foreground" : "text-muted-foreground"}`}>
                  {achievement.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1">{achievement.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Tutor Prompt */}
      <Card className="border-border bg-card overflow-hidden">
        <div className="h-1 bg-secondary" />
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center md:flex-row md:text-left gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20">
              <MessageSquare className="h-8 w-8 text-secondary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground">Need Help Understanding Something?</h3>
              <p className="text-muted-foreground mt-1">
                Our AI Tutor is available 24/7 to answer your questions about any lesson content.
              </p>
            </div>
            <Link href="/student/tutor">
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                Chat with AI Tutor
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
