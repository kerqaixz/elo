import { db } from "@/lib/db"
import { fail, ok } from "@/lib/api"
import { getCurrentUserFromCookie } from "@/lib/auth"

export async function GET() {
  const session = await getCurrentUserFromCookie()

  if (!session) {
    return fail("Unauthorized", 401)
  }

  const user = await db.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  })

  if (!user) {
    return fail("User not found", 404)
  }

  return ok({ user })
}