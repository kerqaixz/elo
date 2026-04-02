import { z } from "zod"
import { db } from "@/lib/db"
import { fail, ok } from "@/lib/api"
import { getCurrentUserFromCookie } from "@/lib/auth"

const createCourseSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().max(2000).optional(),
})

export async function GET() {
  const session = await getCurrentUserFromCookie()

  if (!session) {
    return fail("Unauthorized", 401)
  }

  if (session.role === "TEACHER" || session.role === "ADMIN") {
    const courses = await db.course.findMany({
      where: session.role === "TEACHER" ? { teacherId: session.userId } : undefined,
      include: {
        teacher: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return ok({ courses })
  }

  return ok({ courses: [] })
}

export async function POST(req: Request) {
  const session = await getCurrentUserFromCookie()

  if (!session) {
    return fail("Unauthorized", 401)
  }

  if (!["TEACHER", "ADMIN"].includes(session.role)) {
    return fail("Forbidden", 403)
  }

  try {
    const body = await req.json()
    const parsed = createCourseSchema.safeParse(body)

    if (!parsed.success) {
      return fail(parsed.error.issues[0]?.message ?? "Invalid input", 422)
    }

    const course = await db.course.create({
      data: {
        title: parsed.data.title,
        description: parsed.data.description,
        teacherId: session.userId,
      },
    })

    return ok({ course }, 201)
  } catch {
    return fail("Failed to create course", 500)
  }
}