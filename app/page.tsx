import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  BookOpen,
  Brain,
  Users,
  Upload,
  BarChart3,
  MessageSquare,
  Sparkles,
  GraduationCap,
  Shield,
  ArrowRight,
} from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">EduGen AI</span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </Link>
            <Link href="#roles" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              For Educators
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-foreground">
                Sign In
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary/20 via-background to-background" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">AI-Powered Education Platform</span>
            </div>
            <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight text-foreground md:text-7xl">
              Transform Teaching with{" "}
              <span className="text-primary">Intelligent AI</span>
            </h1>
            <p className="mb-10 text-pretty text-lg text-muted-foreground md:text-xl">
              Upload your materials. Generate interactive lessons instantly. Track student progress with adaptive learning. EduGen AI empowers educators to create personalized experiences at scale.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/register">
                <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto">
                  Start Teaching Smarter
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button size="lg" variant="outline" className="w-full border-border text-foreground hover:bg-muted sm:w-auto">
                  See How It Works
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { value: "10k+", label: "Active Teachers" },
              { value: "500k+", label: "Lessons Generated" },
              { value: "2M+", label: "Students Engaged" },
              { value: "98%", label: "Satisfaction Rate" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary md:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Everything You Need to Teach Better
            </h2>
            <p className="text-muted-foreground">
              Powerful AI tools designed specifically for modern education
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Upload,
                title: "Smart Content Upload",
                description: "Upload PDFs, DOCX, or PPT files. Our AI extracts and organizes content automatically.",
                color: "text-primary",
              },
              {
                icon: Sparkles,
                title: "AI Lesson Generation",
                description: "Transform raw materials into structured, interactive lessons with just one click.",
                color: "text-secondary",
              },
              {
                icon: BookOpen,
                title: "Adaptive Quizzes",
                description: "Auto-generate quizzes that adapt difficulty based on student performance.",
                color: "text-primary",
              },
              {
                icon: MessageSquare,
                title: "AI Tutor Chat",
                description: "24/7 intelligent tutoring that answers questions based on your course content.",
                color: "text-secondary",
              },
              {
                icon: BarChart3,
                title: "Progress Analytics",
                description: "Real-time insights into student engagement, performance, and learning gaps.",
                color: "text-primary",
              },
              {
                icon: Users,
                title: "Class Management",
                description: "Easily organize students, assign content, and track completion rates.",
                color: "text-secondary",
              },
            ].map((feature) => (
              <Card key={feature.title} className="border-border bg-card transition-all hover:border-primary/50">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-card-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              How EduGen AI Works
            </h2>
            <p className="text-muted-foreground">
              From upload to insight in four simple steps
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-4">
            {[
              {
                step: "01",
                title: "Upload Content",
                description: "Teachers upload course materials in any format",
              },
              {
                step: "02",
                title: "AI Processes",
                description: "Our engine analyzes and structures your content",
              },
              {
                step: "03",
                title: "Students Learn",
                description: "Interactive lessons adapt to each learner",
              },
              {
                step: "04",
                title: "Track Progress",
                description: "Get real-time analytics and recommendations",
              },
            ].map((item, index) => (
              <div key={item.step} className="relative">
                <div className="mb-4 text-5xl font-bold text-primary/20">{item.step}</div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
                {index < 3 && (
                  <div className="absolute right-0 top-8 hidden h-px w-8 bg-border md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section id="roles" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Built for Every Role
            </h2>
            <p className="text-muted-foreground">
              Tailored dashboards for teachers, students, and administrators
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: GraduationCap,
                role: "Teachers",
                description: "Upload materials, generate lessons, create quizzes, and monitor student progress all in one place.",
                features: ["Content Upload", "Lesson Generator", "Quiz Builder", "Progress Reports"],
                color: "bg-primary",
                link: "/teacher",
              },
              {
                icon: BookOpen,
                role: "Students",
                description: "Access personalized lessons, take adaptive quizzes, and get instant help from the AI tutor.",
                features: ["Interactive Lessons", "Adaptive Quizzes", "AI Tutor Chat", "Progress Tracking"],
                color: "bg-secondary",
                link: "/student",
              },
              {
                icon: Shield,
                role: "Administrators",
                description: "Manage users, view school-wide analytics, and identify at-risk students early.",
                features: ["User Management", "School Analytics", "Risk Detection", "System Settings"],
                color: "bg-primary",
                link: "/admin",
              },
            ].map((role) => (
              <Card key={role.role} className="border-border bg-card overflow-hidden">
                <div className={`h-2 ${role.color}`} />
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                    <role.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-card-foreground">{role.role}</h3>
                  <p className="mb-4 text-sm text-muted-foreground">{role.description}</p>
                  <ul className="mb-6 space-y-2">
                    {role.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={role.link}>
                    <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                      Explore {role.role} Dashboard
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-2xl bg-card border border-border p-12 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
            <div className="relative">
              <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
                Ready to Transform Your Teaching?
              </h2>
              <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
                Join thousands of educators already using EduGen AI to create engaging, personalized learning experiences.
              </p>
              <Link href="/register">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Brain className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground">EduGen AI</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Contact</Link>
            </div>
            <p className="text-sm text-muted-foreground">
              2024 EduGen AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
