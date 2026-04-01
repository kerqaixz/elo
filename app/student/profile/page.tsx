"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { User, Mail, School, Calendar, Trophy, BookOpen, Target, Save } from "lucide-react"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: "Alex Johnson",
    email: "alex.j@school.edu",
    school: "Lincoln High School",
    grade: "11th Grade",
    joinDate: "September 2023",
  })

  const stats = {
    lessonsCompleted: 12,
    quizzesTaken: 18,
    avgScore: 85,
    studyHours: 48,
    achievements: 5,
    currentStreak: 7,
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">My Profile</h1>
        <p className="text-muted-foreground">Manage your account and view your learning statistics</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-card-foreground">Personal Information</CardTitle>
              <Button
                variant="outline"
                onClick={() => setIsEditing(!isEditing)}
                className="border-border text-foreground"
              >
                {isEditing ? "Cancel" : "Edit Profile"}
              </Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center gap-6 sm:flex-row">
                <Avatar className="h-24 w-24">
                  <AvatarFallback className="bg-secondary text-secondary-foreground text-2xl font-bold">
                    AJ
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-4 w-full">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        disabled={!isEditing}
                        className="bg-input border-border text-foreground disabled:opacity-70"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Email
                      </Label>
                      <Input
                        id="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        disabled={!isEditing}
                        className="bg-input border-border text-foreground disabled:opacity-70"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="school" className="text-foreground flex items-center gap-2">
                        <School className="h-4 w-4" />
                        School
                      </Label>
                      <Input
                        id="school"
                        value={profile.school}
                        disabled
                        className="bg-input border-border text-foreground disabled:opacity-70"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="grade" className="text-foreground flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Grade Level
                      </Label>
                      <Input
                        id="grade"
                        value={profile.grade}
                        disabled
                        className="bg-input border-border text-foreground disabled:opacity-70"
                      />
                    </div>
                  </div>
                  {isEditing && (
                    <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Learning Stats */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground">Learning Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-muted p-4 text-center">
                  <BookOpen className="mx-auto h-8 w-8 text-secondary mb-2" />
                  <p className="text-2xl font-bold text-foreground">{stats.lessonsCompleted}</p>
                  <p className="text-sm text-muted-foreground">Lessons Completed</p>
                </div>
                <div className="rounded-lg bg-muted p-4 text-center">
                  <Target className="mx-auto h-8 w-8 text-primary mb-2" />
                  <p className="text-2xl font-bold text-foreground">{stats.quizzesTaken}</p>
                  <p className="text-sm text-muted-foreground">Quizzes Taken</p>
                </div>
                <div className="rounded-lg bg-muted p-4 text-center">
                  <Trophy className="mx-auto h-8 w-8 text-secondary mb-2" />
                  <p className="text-2xl font-bold text-primary">{stats.avgScore}%</p>
                  <p className="text-sm text-muted-foreground">Average Score</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-card-foreground">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Study Hours</span>
                <span className="font-bold text-foreground">{stats.studyHours}h</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Achievements</span>
                <span className="font-bold text-foreground">{stats.achievements}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Current Streak</span>
                <span className="font-bold text-primary">{stats.currentStreak} days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Member Since</span>
                <span className="font-bold text-foreground">{profile.joinDate}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card overflow-hidden">
            <div className="h-1 bg-secondary" />
            <CardContent className="p-6 text-center">
              <Trophy className="mx-auto h-12 w-12 text-secondary mb-4" />
              <h3 className="font-semibold text-foreground">Gold Scholar</h3>
              <p className="text-sm text-muted-foreground mt-1">Current Rank</p>
              <p className="text-xs text-muted-foreground mt-4">
                250 more points to reach Platinum Scholar
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
