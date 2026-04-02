import { z } from "zod"
import { db } from "@/lib/db"
import { fail, ok } from "@/lib/api"
import { getCurrentUserFromCookie } from "@/lib/auth"

const updateCourseSchema = z.object({
  title: z.string().min(3).max(200).optional(),
  description: z.string().max(2000).nullable().optional(),
})

type Params = {
  params: Promise<{ courseId: string }>
}

export async function GET(_: Request, { params }: Params) {
  const session = await getCurrentUserFromCookie()

  if (!session) {
    return fail("Unauthorized", 401)
  }

  const { courseId } = await params

  const course = await db.course.findUnique({
    where: { id: courseId },
    include: {
      teacher: {
        select: { id: true, name: true, email: true },
      },
      materials: true,
    },
  })

  if (!course) {
    return fail("Course not found", 404)
  }

  return ok({ course })
}

export async function PATCH(req: Request, { params }: Params) {
  const session = await getCurrentUserFromCookie()

  if (!session) {
    return fail("Unauthorized", 401)
  }

  const { courseId } = await params
  const course = await db.course.findUnique({ where: { id: courseId } })

  if (!course) {
    return fail("Course not found", 404)
  }

  if (session.role !== "ADMIN" && course.teacherId !== session.userId) {
    return fail("Forbidden", 403)
  }

  const body = await req.json()
  const parsed = updateCourseSchema.safeParse(body)

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid input", 422)
  }

  const updated = await db.course.update({
    where: { id: courseId },
    data: parsed.data,
  })

  return ok({ course: updated })
}

export async function DELETE(_: Request, { params }: Params) {
  const session = await getCurrentUserFromCookie()

  if (!session) {
    return fail("Unauthorized", 401)
  }

  const { courseId } = await params
  const course = await db.course.findUnique({ where: { id: courseId } })

  if (!course) {
    return fail("Course not found", 404)
  }

  if (session.role !== "ADMIN" && course.teacherId !== session.userId) {
    return fail("Forbidden", 403)
  }

  await db.course.delete({
    where: { id: courseId },
  })

  return ok({ success: true })
}