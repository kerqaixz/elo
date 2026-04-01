"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, FileText, FileImage, Presentation, Sparkles, Check, Loader2 } from "lucide-react"

type UploadStep = "upload" | "processing" | "configure" | "complete"

export default function UploadPage() {
  const [step, setStep] = useState<UploadStep>("upload")
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [lessonConfig, setLessonConfig] = useState({
    title: "",
    subject: "",
    gradeLevel: "",
    description: "",
  })

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleFile = (uploadedFile: File) => {
    setFile(uploadedFile)
    setStep("processing")
    // Simulate AI processing
    setTimeout(() => {
      setLessonConfig({
        ...lessonConfig,
        title: uploadedFile.name.replace(/\.[^/.]+$/, "").replace(/_/g, " "),
      })
      setStep("configure")
    }, 2500)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleGenerate = () => {
    setStep("processing")
    setTimeout(() => {
      setStep("complete")
    }, 3000)
  }

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split(".").pop()?.toLowerCase()
    switch (ext) {
      case "pdf":
        return <FileText className="h-8 w-8 text-primary" />
      case "ppt":
      case "pptx":
        return <Presentation className="h-8 w-8 text-secondary" />
      default:
        return <FileImage className="h-8 w-8 text-primary" />
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Upload Content</h1>
        <p className="text-muted-foreground">Upload your teaching materials and let AI generate interactive lessons</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-4">
        {["Upload", "Processing", "Configure", "Complete"].map((label, index) => {
          const steps: UploadStep[] = ["upload", "processing", "configure", "complete"]
          const currentIndex = steps.indexOf(step)
          const isActive = index === currentIndex
          const isComplete = index < currentIndex

          return (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                  isComplete
                    ? "bg-primary text-primary-foreground"
                    : isActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {isComplete ? <Check className="h-4 w-4" /> : index + 1}
              </div>
              <span className={`hidden text-sm sm:block ${isActive ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                {label}
              </span>
              {index < 3 && <div className="h-px w-8 bg-border" />}
            </div>
          )
        })}
      </div>

      {/* Upload Step */}
      {step === "upload" && (
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground">Upload Your Materials</CardTitle>
            <CardDescription className="text-muted-foreground">
              Supported formats: PDF, DOCX, PPT, PPTX
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className={`relative rounded-lg border-2 border-dashed p-12 text-center transition-colors ${
                dragActive ? "border-primary bg-primary/5" : "border-border"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                accept=".pdf,.doc,.docx,.ppt,.pptx"
                onChange={handleFileInput}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-lg font-medium text-foreground">
                Drag and drop your file here
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                or click to browse from your computer
              </p>
              <Button className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
                Select File
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Processing Step */}
      {step === "processing" && (
        <Card className="border-border bg-card">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="relative">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
              <Sparkles className="absolute -right-2 -top-2 h-6 w-6 text-secondary" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-foreground">AI is Processing Your Content</h3>
            <p className="mt-2 text-center text-muted-foreground">
              Analyzing structure, extracting key concepts, and preparing lesson generation...
            </p>
            {file && (
              <div className="mt-6 flex items-center gap-3 rounded-lg bg-muted px-4 py-3">
                {getFileIcon(file.name)}
                <div>
                  <p className="font-medium text-foreground">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Configure Step */}
      {step === "configure" && (
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground">Configure Your Lesson</CardTitle>
            <CardDescription className="text-muted-foreground">
              Review and customize the AI-generated lesson details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {file && (
              <div className="flex items-center gap-3 rounded-lg bg-muted px-4 py-3">
                {getFileIcon(file.name)}
                <div>
                  <p className="font-medium text-foreground">{file.name}</p>
                  <p className="text-sm text-muted-foreground">Successfully processed</p>
                </div>
                <Check className="ml-auto h-5 w-5 text-primary" />
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-foreground">Lesson Title</Label>
                <Input
                  id="title"
                  value={lessonConfig.title}
                  onChange={(e) => setLessonConfig({ ...lessonConfig, title: e.target.value })}
                  className="bg-input border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-foreground">Subject</Label>
                <Select
                  value={lessonConfig.subject}
                  onValueChange={(value) => setLessonConfig({ ...lessonConfig, subject: value })}
                >
                  <SelectTrigger className="bg-input border-border text-foreground">
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mathematics">Mathematics</SelectItem>
                    <SelectItem value="science">Science</SelectItem>
                    <SelectItem value="history">History</SelectItem>
                    <SelectItem value="literature">Literature</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="grade" className="text-foreground">Grade Level</Label>
                <Select
                  value={lessonConfig.gradeLevel}
                  onValueChange={(value) => setLessonConfig({ ...lessonConfig, gradeLevel: value })}
                >
                  <SelectTrigger className="bg-input border-border text-foreground">
                    <SelectValue placeholder="Select grade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="elementary">Elementary (K-5)</SelectItem>
                    <SelectItem value="middle">Middle School (6-8)</SelectItem>
                    <SelectItem value="high">High School (9-12)</SelectItem>
                    <SelectItem value="college">College</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-foreground">Description</Label>
              <Textarea
                id="description"
                placeholder="Add a brief description of this lesson..."
                value={lessonConfig.description}
                onChange={(e) => setLessonConfig({ ...lessonConfig, description: e.target.value })}
                className="bg-input border-border text-foreground min-h-[100px]"
              />
            </div>

            <div className="rounded-lg border border-border p-4">
              <h4 className="font-medium text-foreground mb-2">AI will generate:</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Structured lesson content with key concepts
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Interactive quiz with 10 questions
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Summary and learning objectives
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  AI tutor context for student questions
                </li>
              </ul>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep("upload")} className="border-border text-foreground">
                Upload Different File
              </Button>
              <Button onClick={handleGenerate} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Lesson
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Complete Step */}
      {step === "complete" && (
        <Card className="border-border bg-card">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary">
              <Check className="h-8 w-8 text-primary-foreground" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-foreground">Lesson Generated Successfully!</h3>
            <p className="mt-2 text-center text-muted-foreground">
              Your AI-generated lesson is ready. Students can now access it.
            </p>
            <div className="mt-8 flex gap-4">
              <Button variant="outline" onClick={() => setStep("upload")} className="border-border text-foreground">
                Upload Another
              </Button>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                View Lesson
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
