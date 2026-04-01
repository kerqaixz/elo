"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Trophy, Star, Target, Zap, BookOpen, Clock, Award, Medal } from "lucide-react"

const achievements = [
  { id: 1, title: "Quick Learner", description: "Complete 5 lessons in a week", icon: Zap, earned: true, date: "Mar 15, 2024", rarity: "Common" },
  { id: 2, title: "Perfect Score", description: "Get 100% on a quiz", icon: Star, earned: true, date: "Mar 18, 2024", rarity: "Rare" },
  { id: 3, title: "Dedicated Student", description: "Maintain a 7-day learning streak", icon: Trophy, earned: true, date: "Mar 20, 2024", rarity: "Common" },
  { id: 4, title: "Night Owl", description: "Study past 10 PM", icon: Clock, earned: true, date: "Mar 12, 2024", rarity: "Common" },
  { id: 5, title: "Bookworm", description: "Complete 10 lessons", icon: BookOpen, earned: true, date: "Mar 22, 2024", rarity: "Uncommon" },
  { id: 6, title: "Knowledge Master", description: "Complete all available lessons", icon: Award, earned: false, progress: 67, rarity: "Epic" },
  { id: 7, title: "Quiz Champion", description: "Score 90%+ on 10 quizzes", icon: Medal, earned: false, progress: 80, rarity: "Rare" },
  { id: 8, title: "Streak Master", description: "Maintain a 30-day learning streak", icon: Zap, earned: false, progress: 23, rarity: "Epic" },
  { id: 9, title: "Perfectionist", description: "Get 100% on 5 quizzes", icon: Target, earned: false, progress: 40, rarity: "Legendary" },
]

const stats = {
  totalAchievements: achievements.length,
  earned: achievements.filter(a => a.earned).length,
  points: 1250,
  rank: "Gold Scholar",
}

const getRarityColor = (rarity: string) => {
  switch (rarity) {
    case "Common": return "text-muted-foreground"
    case "Uncommon": return "text-primary"
    case "Rare": return "text-secondary"
    case "Epic": return "text-secondary"
    case "Legendary": return "text-primary"
    default: return "text-muted-foreground"
  }
}

export default function AchievementsPage() {
  const earnedAchievements = achievements.filter(a => a.earned)
  const inProgressAchievements = achievements.filter(a => !a.earned)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Achievements</h1>
        <p className="text-muted-foreground">Track your learning milestones and earn rewards</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="p-6 text-center">
            <Trophy className="mx-auto h-8 w-8 text-primary mb-2" />
            <p className="text-2xl font-bold text-card-foreground">
              {stats.earned}/{stats.totalAchievements}
            </p>
            <p className="text-sm text-muted-foreground">Achievements Earned</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 text-center">
            <Star className="mx-auto h-8 w-8 text-secondary mb-2" />
            <p className="text-2xl font-bold text-card-foreground">{stats.points}</p>
            <p className="text-sm text-muted-foreground">Total Points</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 text-center">
            <Award className="mx-auto h-8 w-8 text-primary mb-2" />
            <p className="text-2xl font-bold text-card-foreground">{stats.rank}</p>
            <p className="text-sm text-muted-foreground">Current Rank</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 text-center">
            <Target className="mx-auto h-8 w-8 text-secondary mb-2" />
            <p className="text-2xl font-bold text-card-foreground">
              {Math.round((stats.earned / stats.totalAchievements) * 100)}%
            </p>
            <p className="text-sm text-muted-foreground">Completion Rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Earned Achievements */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            Earned Achievements ({earnedAchievements.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {earnedAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className="rounded-lg border border-primary/50 bg-primary/10 p-4"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
                    <achievement.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-foreground">{achievement.title}</h3>
                      <span className={`text-xs font-medium ${getRarityColor(achievement.rarity)}`}>
                        {achievement.rarity}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{achievement.description}</p>
                    <p className="text-xs text-primary mt-2">Earned on {achievement.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* In Progress */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center gap-2">
            <Target className="h-5 w-5 text-secondary" />
            In Progress ({inProgressAchievements.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {inProgressAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className="rounded-lg border border-border bg-muted p-4"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted-foreground/20">
                    <achievement.icon className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-foreground">{achievement.title}</h3>
                      <span className={`text-xs font-medium ${getRarityColor(achievement.rarity)}`}>
                        {achievement.rarity}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{achievement.description}</p>
                    <div className="mt-3 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="text-foreground">{achievement.progress}%</span>
                      </div>
                      <Progress value={achievement.progress} className="h-2" />
                    </div>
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
