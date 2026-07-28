import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      theme: true,
      language: true,
      preferredResolution: true,
      country: { select: { code: true } },
      currencyId: true,
    },
  })

  return NextResponse.json({
    ...user,
    countryCode: user?.country?.code ?? null,
  })
}

export async function PATCH(req: Request) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { countryCode, ...data } = await req.json()

  let countryId: string | null = null
  if (countryCode) {
    let country = await prisma.country.findUnique({ where: { code: countryCode } })
    if (!country) {
      country = await prisma.country.create({
        data: { code: countryCode, name: countryCode },
      })
    }
    countryId = country.id
  }

  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: { ...data, countryId },
  })

  return NextResponse.json(user)
}
