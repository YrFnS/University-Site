import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    const [
      newsCount,
      allNewsCount,
      eventsCount,
      allEventsCount,
      facultiesCount,
      departmentsCount,
      programsCount,
      staffCount,
      contactSubmissionsCount,
      testimonialsCount,
      partnersCount,
      heroSlidesCount,
      announcementsCount,
      pagesCount,
      researchCount,
      careersCount,
      formsCount,
      announcements,
      recentNews,
      recentContacts,
      upcomingEvents,
      publicationsCount,
    ] = await Promise.all([
      db.news.count({ where: { isPublished: true } }),
      db.news.count(),
      db.event.count({ where: { isPublished: true } }),
      db.event.count(),
      db.faculty.count({ where: { isActive: true } }),
      db.department.count({ where: { isActive: true } }),
      db.program.count({ where: { isActive: true } }),
      db.staffMember.count({ where: { isActive: true } }),
      db.contactSubmission.count(),
      db.testimonial.count({ where: { isActive: true } }),
      db.partner.count({ where: { isActive: true } }),
      db.heroSlide.count({ where: { isActive: true } }),
      db.announcement.count({ where: { isActive: true } }),
      db.page.count(),
      db.researchCenter.count({ where: { isActive: true } }),
      db.career.count({ where: { isPublished: true } }),
      db.form.count({ where: { isActive: true } }),
      db.announcement.findMany({ where: { isActive: true, isPinned: true }, take: 3 }),
      db.news.findMany({ where: { isPublished: true }, orderBy: { createdAt: 'desc' }, take: 5, include: { category: true } }),
      db.contactSubmission.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
      db.event.findMany({
        where: { startDate: { gte: new Date() }, isPublished: true },
        orderBy: { startDate: 'asc' },
        take: 5,
      }),
      db.publication.count(),
    ])

    const unreadContacts = await db.contactSubmission.count({ where: { isRead: false } })

    return NextResponse.json({
      stats: {
        news: newsCount,
        allNews: allNewsCount,
        events: eventsCount,
        allEvents: allEventsCount,
        faculties: facultiesCount,
        departments: departmentsCount,
        programs: programsCount,
        staff: staffCount,
        contactSubmissions: contactSubmissionsCount,
        unreadContacts,
        testimonials: testimonialsCount,
        partners: partnersCount,
        heroSlides: heroSlidesCount,
        announcements: announcementsCount,
        pages: pagesCount,
        research: researchCount,
        careers: careersCount,
        forms: formsCount,
        publications: publicationsCount,
      },
      pinnedAnnouncements: announcements,
      recentNews,
      recentContacts,
      upcomingEvents,
    })
  } catch (error) {
    console.error('Dashboard API error:', error)
    return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 })
  }
}
