'use client'

import { HeroSection } from './HeroSection'
import { StatsSection } from './StatsSection'
import { AboutSection } from './AboutSection'
import { FacultiesSection } from './FacultiesSection'
import { StaffSection } from './StaffSection'
import { ProgramsSection } from './ProgramsSection'
import { AdmissionsSection } from './AdmissionsSection'
import { NewsSection } from './NewsSection'
import { EventsSection } from './EventsSection'
import { ResearchSection } from './ResearchSection'
import { TestimonialsSection } from './TestimonialsSection'
import { PartnersSection } from './PartnersSection'
import { NewsletterSection } from './NewsletterSection'
import { CareersSection } from './CareersSection'
import { ContactSection } from './ContactSection'
import { HeroSlide, Statistic } from '@/lib/types'

interface PublicWebsiteProps {
  heroSlides?: HeroSlide[]
  statistics?: Statistic[]
}

export function PublicWebsite({ heroSlides = [], statistics = [] }: PublicWebsiteProps) {
  return (
    <>
      <HeroSection slides={heroSlides} />
      <StatsSection statistics={statistics} />
      <AboutSection />
      <FacultiesSection />
      <StaffSection />
      <ProgramsSection />
      <AdmissionsSection />
      <NewsSection />
      <EventsSection />
      <ResearchSection />
      <TestimonialsSection />
      <PartnersSection />
      <NewsletterSection />
      <CareersSection />
      <ContactSection />
    </>
  )
}
