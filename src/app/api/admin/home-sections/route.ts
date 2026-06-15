import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET: Fetch home page sections configuration
export async function GET() {
  try {
    const setting = await db.setting.findUnique({
      where: { key: 'home_page_sections' },
    })

    if (setting) {
      const sections = JSON.parse(setting.value)
      return NextResponse.json({ sections })
    }

    // Default sections configuration
    const defaultSections = [
      { id: 'hero', type: 'hero', title: 'Hero Slider', isActive: true, order: 0 },
      { id: 'stats', type: 'stats', title: 'Statistics', isActive: true, order: 1 },
      { id: 'about', type: 'about', title: 'About Us', isActive: true, order: 2 },
      { id: 'faculties', type: 'faculties', title: 'Faculties', isActive: true, order: 3 },
      { id: 'programs', type: 'programs', title: 'Programs', isActive: true, order: 4 },
      { id: 'news', type: 'news', title: 'Latest News', isActive: true, order: 5 },
      { id: 'events', type: 'events', title: 'Upcoming Events', isActive: true, order: 6 },
      { id: 'testimonials', type: 'testimonials', title: 'Testimonials', isActive: true, order: 7 },
      { id: 'partners', type: 'partners', title: 'Our Partners', isActive: true, order: 8 },
      { id: 'cta', type: 'cta', title: 'Call to Action', isActive: true, order: 9 },
    ]

    // Save default to database
    await db.setting.upsert({
      where: { key: 'home_page_sections' },
      update: {},
      create: {
        key: 'home_page_sections',
        value: JSON.stringify(defaultSections),
      },
    })

    return NextResponse.json({ sections: defaultSections })
  } catch (error) {
    console.error('Error fetching home page sections:', error)
    return NextResponse.json({ sections: [] }, { status: 500 })
  }
}

// PUT: Update home page sections configuration
export async function PUT(request: NextRequest) {
  try {
    const { sections } = await request.json()

    // Validate sections
    if (!Array.isArray(sections)) {
      return NextResponse.json({ error: 'Sections must be an array' }, { status: 400 })
    }

    // Reorder and save
    const orderedSections = sections.map((s: any, i: number) => ({
      ...s,
      order: i,
    }))

    await db.setting.upsert({
      where: { key: 'home_page_sections' },
      update: { value: JSON.stringify(orderedSections) },
      create: {
        key: 'home_page_sections',
        value: JSON.stringify(orderedSections),
      },
    })

    return NextResponse.json({ sections: orderedSections })
  } catch (error) {
    console.error('Error updating home page sections:', error)
    return NextResponse.json({ error: 'Failed to update sections' }, { status: 500 })
  }
}
