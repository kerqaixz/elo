import { z } from "zod"
import { db } from "@/lib/db"
import { fail, ok } from "@/lib/api"
import { setAuthCookie, signToken, verifyPassword } from "@/lib/auth"

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = loginSchema.safeParse(body)

    if (!parsed.success) {
      return fail(parsed.error.issues[0]?.message ?? "Invalid input", 422)
    }

    const { email, password } = parsed.data

    const user = await db.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    if (!user) {
      return fail("Invalid credentials", 401)
    }

    const valid = await verifyPassword(password, user.passwordHash)

    if (!valid) {
      return fail("Invalid credentials", 401)
    }

    const token = await signToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    })

    await setAuthCookie(token)

    return ok({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    })
  } catch {
    return fail("Failed to login", 500)
  }
}