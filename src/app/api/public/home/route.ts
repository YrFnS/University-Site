import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    const [heroSlides, statistics, faculties, featuredNews, upcomingEvents, testimonials, partners, announcements, settings] = await Promise.all([
      db.heroSlide.findMany({ where: { isActive: true }, orderBy: { order: 'asc' } }),
      db.statistic.findMany({ where: { isActive: true }, orderBy: { order: 'asc' } }),
      db.faculty.findMany({ where: { isActive: true }, orderBy: { order: 'asc' }, include: { _count: { select: { departments: true, programs: true } } } }),
      db.news.findMany({ where: { isPublished: true }, orderBy: { publishedAt: 'desc' }, take: 4, include: { category: true } }),
      db.event.findMany({ where: { isPublished: true, startDate: { gte: new Date() } }, orderBy: { startDate: 'asc' }, take: 4, include: { location: true } }),
      db.testimonial.findMany({ where: { isActive: true }, orderBy: { order: 'asc' } }),
      db.partner.findMany({ where: { isActive: true }, orderBy: { order: 'asc' } }),
      db.announcement.findMany({ where: { isActive: true, startDate: { lte: new Date() }, OR: [{ endDate: null }, { endDate: { gte: new Date() } }] }, orderBy: { isPinned: 'desc' } }),
      db.setting.findMany(),
    ])

    const settingsMap: Record<string, string> = {}
    settings.forEach(s => { settingsMap[s.key] = s.value })

    return NextResponse.json({
      heroSlides,
      statistics,
      faculties,
      featuredNews,
      upcomingEvents,
      testimonials,
      partners,
      announcements,
      settings: settingsMap,
    })
  } catch (error) {
    console.error('Public home API error:', error)
    return NextResponse.json({ error: 'Failed to fetch homepage data' }, { status: 500 })
  }
}
