"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { AlertTriangle, TrendingDown, Clock, Mail, Eye, BookOpen, Target } from "lucide-react"

const atRiskStudents = [
  {
    id: 1,
    name: "John Davis",
    email: "j.davis@school.edu",
    school: "Lincoln High",
    teacher: "Dr. Smith",
    avgScore: 52,
    attendance: 65,
    lastActive: "5 days ago",
    riskLevel: "high",
    issues: ["Low quiz scores", "Poor attendance", "No recent activity"],
  },
  {
    id: 2,
    name: "Emily Brown",
    email: "e.brown@school.edu",
    school: "Westview Academy",
    teacher: "Prof. Anderson",
    avgScore: 58,
    attendance: 78,
    lastActive: "3 days ago",
    riskLevel: "high",
    issues: ["Declining performance", "Incomplete assignments"],
  },
  {
    id: 3,
    name: "Michael Lee",
    email: "m.lee@school.edu",
    school: "Central Middle",
    teacher: "Dr. Williams",
    avgScore: 62,
    attendance: 82,
    lastActive: "2 days ago",
    riskLevel: "medium",
    issues: ["Below average quiz scores"],
  },
  {
    id: 4,
    name: "Sarah Miller",
    email: "s.miller@school.edu",
    school: "Lincoln High",
    teacher: "Dr. Smith",
    avgScore: 65,
    attendance: 70,
    lastActive: "1 day ago",
    riskLevel: "medium",
    issues: ["Inconsistent attendance", "Missing quizzes"],
  },
  {
    id: 5,
    name: "David Wilson",
    email: "d.wilson@school.edu",
    school: "Riverside Elementary",
    teacher: "Prof. Davis",
    avgScore: 68,
    attendance: 75,
    lastActive: "4 days ago",
    riskLevel: "low",
    issues: ["Recent score drop"],
  },
]

export default function AtRiskPage() {
  const highRisk = atRiskStudents.filter(s => s.riskLevel === "high")
  const mediumRisk = atRiskStudents.filter(s => s.riskLevel === "medium")
  const lowRisk = atRiskStudents.filter(s => s.riskLevel === "low")

  const getRiskBadge = (level: string) => {
    switch (level) {
      case "high":
        return <Badge className="bg-destructive/20 text-destructive">High Risk</Badge>
      case "medium":
        return <Badge className="bg-secondary/20 text-secondary">Medium Risk</Badge>
      default:
        return <Badge className="bg-primary/20 text-primary">Low Risk</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">At-Risk Students</h1>
          <p className="text-muted-foreground">AI-identified students who may need additional support</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Mail className="mr-2 h-4 w-4" />
          Notify All Teachers
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/20">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total At-Risk</p>
              <p className="text-2xl font-bold text-card-foreground">{atRiskStudents.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/20">
              <TrendingDown className="h-6 w-6 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">High Risk</p>
              <p className="text-2xl font-bold text-destructive">{highRisk.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20">
              <Target className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Medium Risk</p>
              <p className="text-2xl font-bold text-secondary">{mediumRisk.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Low Risk</p>
              <p className="text-2xl font-bold text-primary">{lowRisk.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alert Banner */}
      <Card className="border-destructive/50 bg-destructive/10">
        <CardContent className="p-4 flex items-center gap-4">
          <AlertTriangle className="h-6 w-6 text-destructive" />
          <div className="flex-1">
            <p className="font-medium text-foreground">Immediate Attention Required</p>
            <p className="text-sm text-muted-foreground">
              {highRisk.length} students are flagged as high risk and require immediate intervention
            </p>
          </div>
          <Button className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            View High Risk
          </Button>
        </CardContent>
      </Card>

      {/* Student List */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">All At-Risk Students</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {atRiskStudents.map((student) => (
              <div
                key={student.id}
                className={`rounded-lg border p-4 ${
                  student.riskLevel === "high"
                    ? "border-destructive/50 bg-destructive/5"
                    : student.riskLevel === "medium"
                    ? "border-secondary/50 bg-secondary/5"
                    : "border-border bg-muted"
                }`}
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                  <div className="flex items-center gap-4 flex-1">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className={`font-medium ${
                        student.riskLevel === "high"
                          ? "bg-destructive/20 text-destructive"
                          : student.riskLevel === "medium"
                          ? "bg-secondary/20 text-secondary"
                          : "bg-primary/20 text-primary"
                      }`}>
                        {student.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-foreground">{student.name}</h3>
                        {getRiskBadge(student.riskLevel)}
                      </div>
                      <p className="text-sm text-muted-foreground">{student.email}</p>
                      <p className="text-xs text-muted-foreground">
                        {student.school} • Teacher: {student.teacher}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-6 text-sm">
                    <div className="text-center">
                      <p className={`font-medium ${student.avgScore < 60 ? "text-destructive" : "text-foreground"}`}>
                        {student.avgScore}%
                      </p>
                      <p className="text-muted-foreground">Avg Score</p>
                    </div>
                    <div className="text-center">
                      <p className={`font-medium ${student.attendance < 75 ? "text-destructive" : "text-foreground"}`}>
                        {student.attendance}%
                      </p>
                      <p className="text-muted-foreground">Attendance</p>
                    </div>
                    <div className="text-center">
                      <p className="text-muted-foreground flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {student.lastActive}
                      </p>
                      <p className="text-muted-foreground">Last Active</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="border-border text-foreground">
                      <Eye className="mr-1 h-4 w-4" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="border-border text-foreground">
                      <Mail className="mr-1 h-4 w-4" />
                      Contact
                    </Button>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-xs font-medium text-muted-foreground mb-2">Risk Factors:</p>
                  <div className="flex flex-wrap gap-2">
                    {student.issues.map((issue) => (
                      <Badge key={issue} variant="outline" className="border-border text-muted-foreground">
                        {issue}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
