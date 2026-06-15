import { db } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const items = await db.faculty.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
      include: {
        departments: {
          where: { isActive: true },
          orderBy: { order: 'asc' },
        },
        programs: {
          where: { isActive: true },
          orderBy: { order: 'asc' },
          select: {
            id: true,
            name: true,
            slug: true,
            degreeType: true,
            duration: true,
          },
        },
      },
    })
    return NextResponse.json({ data: items })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch faculties' }, { status: 500 })
  }
}
