import { NextResponse } from "next/server"

export function ok(data: unknown, status = 200) {
  return NextResponse.json(data, { status })
}

export function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status })
}

// File: app/api/auth/register/route.ts
import { z } from "zod"
import { db } from "@/lib/db"
import { fail, ok } from "@/lib/api"
import { hashPassword, setAuthCookie, signToken } from "@/lib/auth"

const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["STUDENT", "TEACHER", "ADMIN"]).default("STUDENT"),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = registerSchema.safeParse(body)

    if (!parsed.success) {
      return fail(parsed.error.issues[0]?.message ?? "Invalid input", 422)
    }

    const { name, email, password, role } = parsed.data

    const existing = await db.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    if (existing) {
      return fail("Email already in use", 409)
    }

    const user = await db.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        passwordHash: await hashPassword(password),
        role,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    })

    const token = await signToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    })

    await setAuthCookie(token)

    return ok({ user }, 201)
  } catch {
    return fail("Failed to register", 500)
  }
}
