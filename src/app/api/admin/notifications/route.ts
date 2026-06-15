import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    // Fetch unread contact submissions count
    const unreadContacts = await db.contactSubmission.count({
      where: { isRead: false },
    })

    // Fetch recent unread contact submissions for notification details
    const recentUnread = await db.contactSubmission.findMany({
      where: { isRead: false },
      orderBy: { createdAt: 'desc' },
      take: 5,
      select: {
        id: true,
        name: true,
        subject: true,
        createdAt: true,
      },
    })

    // Fetch total counts for other notification indicators
    const totalContacts = await db.contactSubmission.count()
    const totalNews = await db.news.count()
    const totalEvents = await db.event.count()

    return NextResponse.json({
      unreadContacts,
      recentUnread,
      summary: {
        totalContacts,
        totalNews,
        totalEvents,
      },
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch notifications' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, contactIds } = body

    if (action === 'mark-contacts-read' && Array.isArray(contactIds)) {
      await db.contactSubmission.updateMany({
        where: { id: { in: contactIds } },
        data: { isRead: true },
      })
      return NextResponse.json({ success: true, marked: contactIds.length })
    }

    if (action === 'mark-all-contacts-read') {
      const result = await db.contactSubmission.updateMany({
        where: { isRead: false },
        data: { isRead: true },
      })
      return NextResponse.json({ success: true, marked: result.count })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process notification action' },
      { status: 500 }
    )
  }
}
