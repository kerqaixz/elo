"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Settings, Bell, Shield, Database, Mail, Save } from "lucide-react"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    riskAlerts: true,
    weeklyReports: true,
    autoBackup: true,
    maintenanceMode: false,
    aiTutor: true,
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Settings</h1>
        <p className="text-muted-foreground">Configure platform settings and preferences</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* General Settings */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground flex items-center gap-2">
              <Settings className="h-5 w-5" />
              General Settings
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Configure basic platform settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="platformName" className="text-foreground">Platform Name</Label>
              <Input
                id="platformName"
                defaultValue="EduGen AI"
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="supportEmail" className="text-foreground">Support Email</Label>
              <Input
                id="supportEmail"
                type="email"
                defaultValue="support@edugen.ai"
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-foreground">Maintenance Mode</Label>
                <p className="text-sm text-muted-foreground">Disable platform access for maintenance</p>
              </div>
              <Switch
                checked={settings.maintenanceMode}
                onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Manage notification preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-foreground">Email Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive email updates</p>
              </div>
              <Switch
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-foreground">At-Risk Alerts</Label>
                <p className="text-sm text-muted-foreground">Get notified about at-risk students</p>
              </div>
              <Switch
                checked={settings.riskAlerts}
                onCheckedChange={(checked) => setSettings({ ...settings, riskAlerts: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-foreground">Weekly Reports</Label>
                <p className="text-sm text-muted-foreground">Receive weekly analytics digest</p>
              </div>
              <Switch
                checked={settings.weeklyReports}
                onCheckedChange={(checked) => setSettings({ ...settings, weeklyReports: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Security
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Security and access settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="sessionTimeout" className="text-foreground">Session Timeout (minutes)</Label>
              <Input
                id="sessionTimeout"
                type="number"
                defaultValue="60"
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxAttempts" className="text-foreground">Max Login Attempts</Label>
              <Input
                id="maxAttempts"
                type="number"
                defaultValue="5"
                className="bg-input border-border text-foreground"
              />
            </div>
            <Button variant="outline" className="w-full border-border text-foreground">
              View Security Logs
            </Button>
          </CardContent>
        </Card>

        {/* Data & AI */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground flex items-center gap-2">
              <Database className="h-5 w-5" />
              Data & AI
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Configure data and AI features
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-foreground">Auto Backup</Label>
                <p className="text-sm text-muted-foreground">Daily automatic backups</p>
              </div>
              <Switch
                checked={settings.autoBackup}
                onCheckedChange={(checked) => setSettings({ ...settings, autoBackup: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-foreground">AI Tutor</Label>
                <p className="text-sm text-muted-foreground">Enable AI tutoring for students</p>
              </div>
              <Switch
                checked={settings.aiTutor}
                onCheckedChange={(checked) => setSettings({ ...settings, aiTutor: checked })}
              />
            </div>
            <Button variant="outline" className="w-full border-border text-foreground">
              Export All Data
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Save className="mr-2 h-4 w-4" />
          Save All Settings
        </Button>
      </div>
    </div>
  )
}
