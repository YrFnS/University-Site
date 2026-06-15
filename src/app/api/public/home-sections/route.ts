import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET: Fetch active home page sections for public display
export async function GET() {
  try {
    const setting = await db.setting.findUnique({
      where: { key: 'home_page_sections' },
    })

    if (setting) {
      const allSections = JSON.parse(setting.value)
      const activeSections = allSections
        .filter((s: any) => s.isActive)
        .sort((a: any, b: any) => a.order - b.order)
      return NextResponse.json({ sections: activeSections })
    }

    // Default active sections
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

    return NextResponse.json({ sections: defaultSections })
  } catch (error) {
    console.error('Error fetching home sections:', error)
    return NextResponse.json({ sections: [] }, { status: 500 })
  }
}
