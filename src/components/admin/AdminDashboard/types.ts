export interface DashboardData {
  stats: {
    news: number
    allNews: number
    events: number
    allEvents: number
    faculties: number
    departments: number
    programs: number
    staff: number
    contactSubmissions: number
    unreadContacts: number
    testimonials: number
    partners: number
    heroSlides: number
    announcements: number
    pages: number
    research: number
    careers: number
    forms: number
    publications: number
  }
  recentNews: Array<{ id: string; title: string; createdAt: string; isPublished: boolean; category: { name: string } | null }>
  recentContacts: Array<{ id: string; name: string; email: string; subject: string | null; isRead: boolean; createdAt: string }>
  upcomingEvents: Array<{ id: string; title: string; startDate: string; location?: string; isFeatured: boolean }>
  pinnedAnnouncements: Array<{ id: string; title: string; type: string }>
}
