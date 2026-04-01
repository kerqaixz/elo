"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from "recharts"

const monthlyGrowth = [
  { month: "Jan", students: 1800, teachers: 150, lessons: 450 },
  { month: "Feb", students: 1950, teachers: 158, lessons: 520 },
  { month: "Mar", students: 2100, teachers: 165, lessons: 610 },
  { month: "Apr", students: 2250, teachers: 172, lessons: 720 },
  { month: "May", students: 2400, teachers: 180, lessons: 810 },
  { month: "Jun", students: 2547, teachers: 186, lessons: 892 },
]

const engagementByHour = [
  { hour: "6am", sessions: 120 },
  { hour: "8am", sessions: 450 },
  { hour: "10am", sessions: 680 },
  { hour: "12pm", sessions: 520 },
  { hour: "2pm", sessions: 720 },
  { hour: "4pm", sessions: 890 },
  { hour: "6pm", sessions: 650 },
  { hour: "8pm", sessions: 480 },
  { hour: "10pm", sessions: 220 },
]

const subjectPerformance = [
  { subject: "Mathematics", avgScore: 78, lessons: 180 },
  { subject: "Science", avgScore: 82, lessons: 156 },
  { subject: "History", avgScore: 75, lessons: 124 },
  { subject: "Literature", avgScore: 80, lessons: 98 },
  { subject: "Biology", avgScore: 77, lessons: 88 },
]

const deviceUsage = [
  { name: "Desktop", value: 45, color: "hsl(var(--primary))" },
  { name: "Mobile", value: 35, color: "hsl(var(--secondary))" },
  { name: "Tablet", value: 20, color: "hsl(var(--chart-3))" },
]

const schoolComparison = [
  { school: "Lincoln High", students: 450, avgScore: 88, completion: 92 },
  { school: "Westview Academy", students: 380, avgScore: 85, completion: 88 },
  { school: "Central Middle", students: 320, avgScore: 82, completion: 85 },
  { school: "Riverside Elementary", students: 280, avgScore: 79, completion: 78 },
  { school: "Valley High", students: 250, avgScore: 76, completion: 72 },
]

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Platform Analytics</h1>
        <p className="text-muted-foreground">Comprehensive overview of platform performance and usage</p>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Total Users</p>
            <p className="text-2xl font-bold text-card-foreground">2,733</p>
            <p className="text-xs text-primary">+15% this month</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Active Sessions</p>
            <p className="text-2xl font-bold text-card-foreground">1,284</p>
            <p className="text-xs text-primary">+8% today</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Quiz Attempts</p>
            <p className="text-2xl font-bold text-card-foreground">18,456</p>
            <p className="text-xs text-primary">+22% this week</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Avg. Session Time</p>
            <p className="text-2xl font-bold text-card-foreground">28 min</p>
            <p className="text-xs text-muted-foreground">Per user</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">AI Tutor Chats</p>
            <p className="text-2xl font-bold text-secondary">42,890</p>
            <p className="text-xs text-secondary">+35% this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground">Platform Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Area type="monotone" dataKey="students" stackId="1" stroke="hsl(var(--secondary))" fill="hsl(var(--secondary))" fillOpacity={0.3} />
                  <Area type="monotone" dataKey="lessons" stackId="2" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-secondary" />
                <span className="text-sm text-muted-foreground">Students</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary" />
                <span className="text-sm text-muted-foreground">Lessons</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground">Peak Usage Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={engagementByHour}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Bar dataKey="sessions" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border bg-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-card-foreground">Subject Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectPerformance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                  <YAxis dataKey="subject" type="category" stroke="hsl(var(--muted-foreground))" width={100} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Bar dataKey="avgScore" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground">Device Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceUsage}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {deviceUsage.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 space-y-2">
              {deviceUsage.map((device) => (
                <div key={device.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: device.color }} />
                    <span className="text-muted-foreground">{device.name}</span>
                  </div>
                  <span className="text-foreground font-medium">{device.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* School Comparison */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">School Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {schoolComparison.map((school, index) => (
              <div key={school.school} className="flex items-center gap-4 rounded-lg bg-muted p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{school.school}</p>
                  <p className="text-sm text-muted-foreground">{school.students} students</p>
                </div>
                <div className="flex gap-8 text-center">
                  <div>
                    <p className="font-medium text-primary">{school.avgScore}%</p>
                    <p className="text-xs text-muted-foreground">Avg Score</p>
                  </div>
                  <div>
                    <p className="font-medium text-secondary">{school.completion}%</p>
                    <p className="text-xs text-muted-foreground">Completion</p>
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
