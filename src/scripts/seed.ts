import { db } from '@/lib/db'
import bcrypt from 'bcryptjs'

async function seed() {
  console.log('🌱 Seeding database...')

  // Clean existing data
  await db.auditLog.deleteMany()
  await db.formSubmission.deleteMany()
  await db.contactSubmission.deleteMany()
  await db.mediaFile.deleteMany()
  await db.mediaFolder.deleteMany()
  await db.menuItem.deleteMany()
  await db.menu.deleteMany()
  await db.pageSection.deleteMany()
  await db.page.deleteMany()
  await db.sEO.deleteMany()
  await db.admissionForm.deleteMany()
  await db.admissionInfo.deleteMany()
  await db.publication.deleteMany()
  await db.researchCenter.deleteMany()
  await db.career.deleteMany()
  await db.partner.deleteMany()
  await db.testimonial.deleteMany()
  await db.announcement.deleteMany()
  await db.news.deleteMany()
  await db.newsCategory.deleteMany()
  await db.event.deleteMany()
  await db.eventLocation.deleteMany()
  await db.staffMember.deleteMany()
  await db.program.deleteMany()
  await db.department.deleteMany()
  await db.faculty.deleteMany()
  await db.form.deleteMany()
  await db.statistic.deleteMany()
  await db.heroSlide.deleteMany()
  await db.campusLocation.deleteMany()
  await db.user.deleteMany()
  await db.role.deleteMany()
  await db.setting.deleteMany()

  // === ROLES ===
  console.log('Creating roles...')
  await db.role.createMany({
    data: [
      { id: 'super-admin', name: 'Super Admin', description: 'Full system access', permissions: JSON.stringify(['*']) },
      { id: 'content-manager', name: 'Content Manager', description: 'Manage website content', permissions: JSON.stringify(['pages', 'hero', 'statistics', 'announcements', 'menus', 'media']) },
      { id: 'news-editor', name: 'News Editor', description: 'Manage news only', permissions: JSON.stringify(['news']) },
      { id: 'event-manager', name: 'Event Manager', description: 'Manage events only', permissions: JSON.stringify(['events']) },
      { id: 'admission-manager', name: 'Admission Manager', description: 'Manage admissions pages', permissions: JSON.stringify(['admissions']) },
      { id: 'media-manager', name: 'Media Manager', description: 'Manage files and galleries', permissions: JSON.stringify(['media']) },
    ]
  })

  // === ADMIN USER ===
  console.log('Creating admin user...')
  const adminPasswordHash = await bcrypt.hash('admin123', 10)
  await db.user.create({
    data: {
      email: 'admin@university.edu',
      name: 'System Administrator',
      password: adminPasswordHash,
      roleId: 'super-admin',
      isActive: true,
    }
  })

  // === SETTINGS ===
  console.log('Creating settings...')
  await db.setting.createMany({
    data: [
      { key: 'university_name', value: JSON.stringify({ en: 'Al-Noor University', ar: 'جامعة النور' }) },
      { key: 'university_tagline', value: JSON.stringify({ en: 'Excellence in Education, Innovation in Research', ar: 'التميز في التعليم، الابتكار في البحث' }) },
      { key: 'university_logo', value: '/logo.svg' },
      { key: 'university_favicon', value: '/logo.svg' },
      { key: 'contact_email', value: 'info@alnoor-university.edu' },
      { key: 'contact_phone', value: '+964 770 123 4567' },
      { key: 'contact_address', value: JSON.stringify({ en: 'Baghdad, Iraq', ar: 'بغداد، العراق' }) },
      { key: 'social_facebook', value: 'https://facebook.com/alnooruniversity' },
      { key: 'social_twitter', value: 'https://twitter.com/alnooruniversity' },
      { key: 'social_instagram', value: 'https://instagram.com/alnooruniversity' },
      { key: 'social_youtube', value: 'https://youtube.com/alnooruniversity' },
      { key: 'social_linkedin', value: 'https://linkedin.com/school/alnooruniversity' },
    ]
  })

  // === HERO SLIDES ===
  console.log('Creating hero slides...')
  await db.heroSlide.createMany({
    data: [
      {
        title: 'Welcome to Al-Noor University',
        subtitle: 'Where Futures Are Built',
        description: 'Join a community of 25,000+ students pursuing excellence in education and research across 200+ programs.',
        backgroundImage: '/images/hero-1.png',
        ctaText: 'Explore Programs',
        ctaUrl: '#programs',
        order: 0,
        isActive: true,
      },
      {
        title: 'World-Class Research',
        subtitle: 'Innovation That Matters',
        description: 'Our researchers are making breakthroughs in engineering, medicine, and technology that shape the future.',
        backgroundImage: '/images/research.png',
        ctaText: 'Discover Research',
        ctaUrl: '#research',
        order: 1,
        isActive: true,
      },
      {
        title: 'Your Journey Starts Here',
        subtitle: 'Admissions Open 2025',
        description: 'Apply now for undergraduate and graduate programs. Scholarships available for outstanding students.',
        backgroundImage: '/images/graduation.png',
        ctaText: 'Apply Now',
        ctaUrl: '#admissions',
        order: 2,
        isActive: true,
      },
    ]
  })

  // === STATISTICS ===
  console.log('Creating statistics...')
  await db.statistic.createMany({
    data: [
      { label: 'Students', value: '25000+', icon: 'GraduationCap', order: 0, isActive: true },
      { label: 'Faculty Members', value: '1500+', icon: 'Users', order: 1, isActive: true },
      { label: 'Academic Programs', value: '200+', icon: 'BookOpen', order: 2, isActive: true },
      { label: 'Research Papers', value: '5000+', icon: 'FileText', order: 3, isActive: true },
    ]
  })

  // === FACULTIES ===
  console.log('Creating faculties...')
  const engineering = await db.faculty.create({
    data: {
      name: 'Faculty of Engineering',
      slug: 'engineering',
      coverImage: '/images/engineering.png',
      description: 'The Faculty of Engineering is a premier institution offering cutting-edge programs in various engineering disciplines. With state-of-the-art laboratories and world-class faculty, we prepare students for the challenges of tomorrow.',
      deanName: 'Prof. Dr. Ahmed Al-Rashid',
      contactEmail: 'engineering@alnoor.edu',
      contactPhone: '+964 770 111 2233',
      order: 0,
      isActive: true,
    }
  })

  const medicine = await db.faculty.create({
    data: {
      name: 'Faculty of Medicine',
      slug: 'medicine',
      coverImage: '/images/campus-life.png',
      description: 'The Faculty of Medicine trains the next generation of healthcare professionals through rigorous academic programs, clinical rotations, and groundbreaking research in medical sciences.',
      deanName: 'Prof. Dr. Fatima Al-Hassan',
      contactEmail: 'medicine@alnoor.edu',
      contactPhone: '+964 770 111 2244',
      order: 1,
      isActive: true,
    }
  })

  const business = await db.faculty.create({
    data: {
      name: 'Faculty of Business & Economics',
      slug: 'business',
      coverImage: '/images/business.png',
      description: 'The Faculty of Business & Economics develops future leaders and entrepreneurs through innovative programs that blend theory with real-world practice and global perspectives.',
      deanName: 'Prof. Dr. Omar Al-Khalidi',
      contactEmail: 'business@alnoor.edu',
      contactPhone: '+964 770 111 2255',
      order: 2,
      isActive: true,
    }
  })

  const law = await db.faculty.create({
    data: {
      name: 'Faculty of Law',
      slug: 'law',
      coverImage: '/images/law.png',
      description: 'The Faculty of Law provides comprehensive legal education combining traditional jurisprudence with modern legal practice, preparing students for careers in law, governance, and justice.',
      deanName: 'Prof. Dr. Hassan Al-Mansouri',
      contactEmail: 'law@alnoor.edu',
      contactPhone: '+964 770 111 2266',
      order: 3,
      isActive: true,
    }
  })

  // === DEPARTMENTS ===
  console.log('Creating departments...')
  const csDept = await db.department.create({
    data: {
      name: 'Computer Science & Engineering',
      slug: 'computer-science',
      description: 'Leading department in AI, software engineering, and cybersecurity research and education.',
      headName: 'Dr. Layla Al-Jabri',
      contactEmail: 'cs@alnoor.edu',
      facultyId: engineering.id,
      order: 0,
      isActive: true,
    }
  })

  const civilDept = await db.department.create({
    data: {
      name: 'Civil Engineering',
      slug: 'civil-engineering',
      description: 'Specializing in structural engineering, environmental engineering, and urban planning.',
      headName: 'Dr. Youssef Al-Tamimi',
      contactEmail: 'civil@alnoor.edu',
      facultyId: engineering.id,
      order: 1,
      isActive: true,
    }
  })

  const electricalDept = await db.department.create({
    data: {
      name: 'Electrical Engineering',
      slug: 'electrical-engineering',
      description: 'Focusing on power systems, telecommunications, and electronic design.',
      headName: 'Dr. Nadia Al-Saidi',
      contactEmail: 'ee@alnoor.edu',
      facultyId: engineering.id,
      order: 2,
      isActive: true,
    }
  })

  const surgeryDept = await db.department.create({
    data: {
      name: 'Surgery',
      slug: 'surgery',
      description: 'Training skilled surgeons through advanced clinical programs and research.',
      headName: 'Dr. Kareem Al-Nouri',
      contactEmail: 'surgery@alnoor.edu',
      facultyId: medicine.id,
      order: 0,
      isActive: true,
    }
  })

  const pediatricsDept = await db.department.create({
    data: {
      name: 'Pediatrics',
      slug: 'pediatrics',
      description: 'Dedicated to child health through clinical excellence and research.',
      headName: 'Dr. Amira Al-Kubaisi',
      contactEmail: 'pediatrics@alnoor.edu',
      facultyId: medicine.id,
      order: 1,
      isActive: true,
    }
  })

  const financeDept = await db.department.create({
    data: {
      name: 'Finance & Banking',
      slug: 'finance-banking',
      description: 'Preparing financial professionals for global markets and institutions.',
      headName: 'Dr. Rami Al-Dulaimi',
      contactEmail: 'finance@alnoor.edu',
      facultyId: business.id,
      order: 0,
      isActive: true,
    }
  })

  const managementDept = await db.department.create({
    data: {
      name: 'Management & Marketing',
      slug: 'management-marketing',
      description: 'Developing business leaders and marketing strategists for the digital age.',
      headName: 'Dr. Sara Al-Hashimi',
      contactEmail: 'mgmt@alnoor.edu',
      facultyId: business.id,
      order: 1,
      isActive: true,
    }
  })

  const intlLawDept = await db.department.create({
    data: {
      name: 'International Law',
      slug: 'international-law',
      description: 'Exploring global legal frameworks and international dispute resolution.',
      headName: 'Dr. Zainab Al-Moussawi',
      contactEmail: 'intllaw@alnoor.edu',
      facultyId: law.id,
      order: 0,
      isActive: true,
    }
  })

  // === PROGRAMS ===
  console.log('Creating programs...')
  await db.program.createMany({
    data: [
      { name: 'BSc Computer Science', slug: 'bsc-cs', degreeType: 'Bachelor', duration: '4 Years', fees: '$5,000/year', description: 'Comprehensive program covering algorithms, software development, AI, and data science.', facultyId: engineering.id, departmentId: csDept.id, order: 0, isActive: true },
      { name: 'MSc Artificial Intelligence', slug: 'msc-ai', degreeType: 'Master', duration: '2 Years', fees: '$7,000/year', description: 'Advanced study in machine learning, deep learning, and AI applications.', facultyId: engineering.id, departmentId: csDept.id, order: 1, isActive: true },
      { name: 'PhD Computer Engineering', slug: 'phd-ce', degreeType: 'PhD', duration: '3-5 Years', fees: '$9,000/year', description: 'Doctoral research in cutting-edge computing technologies.', facultyId: engineering.id, departmentId: csDept.id, order: 2, isActive: true },
      { name: 'BSc Civil Engineering', slug: 'bsc-civil', degreeType: 'Bachelor', duration: '4 Years', fees: '$5,000/year', description: 'Design and construction of infrastructure, buildings, and transportation systems.', facultyId: engineering.id, departmentId: civilDept.id, order: 3, isActive: true },
      { name: 'BSc Electrical Engineering', slug: 'bsc-ee', degreeType: 'Bachelor', duration: '4 Years', fees: '$5,000/year', description: 'Power systems, telecommunications, and electronic design.', facultyId: engineering.id, departmentId: electricalDept.id, order: 4, isActive: true },
      { name: 'MBBS Medicine', slug: 'mbbs', degreeType: 'Bachelor', duration: '6 Years', fees: '$8,000/year', description: 'Comprehensive medical education with clinical rotations and hands-on training.', facultyId: medicine.id, departmentId: surgeryDept.id, order: 5, isActive: true },
      { name: 'MSc Pediatrics', slug: 'msc-pediatrics', degreeType: 'Master', duration: '3 Years', fees: '$7,500/year', description: 'Specialized training in child health and development.', facultyId: medicine.id, departmentId: pediatricsDept.id, order: 6, isActive: true },
      { name: 'BBA Business Administration', slug: 'bba', degreeType: 'Bachelor', duration: '4 Years', fees: '$4,500/year', description: 'Comprehensive business education covering management, finance, and marketing.', facultyId: business.id, departmentId: managementDept.id, order: 7, isActive: true },
      { name: 'MBA Master of Business', slug: 'mba', degreeType: 'Master', duration: '2 Years', fees: '$8,000/year', description: 'Advanced business leadership and strategic management program.', facultyId: business.id, departmentId: managementDept.id, order: 8, isActive: true },
      { name: 'LLB Law', slug: 'llb', degreeType: 'Bachelor', duration: '4 Years', fees: '$4,000/year', description: 'Comprehensive legal education in national and international law.', facultyId: law.id, departmentId: intlLawDept.id, order: 9, isActive: true },
      { name: 'LLM International Law', slug: 'llm', degreeType: 'Master', duration: '2 Years', fees: '$6,500/year', description: 'Advanced study of international legal frameworks and diplomacy.', facultyId: law.id, departmentId: intlLawDept.id, order: 10, isActive: true },
    ]
  })

  // === STAFF ===
  console.log('Creating staff members...')
  await db.staffMember.createMany({
    data: [
      { name: 'Prof. Dr. Ahmed Al-Rashid', position: 'Dean of Engineering', type: 'professor', biography: 'Leading researcher in AI and machine learning with over 100 publications.', email: 'ahmed.rashid@alnoor.edu', facultyId: engineering.id, departmentId: csDept.id, order: 0, isActive: true },
      { name: 'Prof. Dr. Fatima Al-Hassan', position: 'Dean of Medicine', type: 'professor', biography: 'Renowned cardiologist and medical educator with 30+ years experience.', email: 'fatima.hassan@alnoor.edu', facultyId: medicine.id, departmentId: surgeryDept.id, order: 1, isActive: true },
      { name: 'Dr. Layla Al-Jabri', position: 'Head of Computer Science', type: 'professor', biography: 'Expert in cybersecurity and network systems.', email: 'layla.jabri@alnoor.edu', facultyId: engineering.id, departmentId: csDept.id, order: 2, isActive: true },
      { name: 'Dr. Omar Al-Khalidi', position: 'Dean of Business', type: 'professor', biography: 'International business consultant and academic leader.', email: 'omar.khalidi@alnoor.edu', facultyId: business.id, departmentId: financeDept.id, order: 3, isActive: true },
      { name: 'Dr. Nadia Al-Saidi', position: 'Associate Professor', type: 'professor', biography: 'Specialist in renewable energy systems and smart grids.', email: 'nadia.saidi@alnoor.edu', facultyId: engineering.id, departmentId: electricalDept.id, order: 4, isActive: true },
      { name: 'Dr. Kareem Al-Nouri', position: 'Professor of Surgery', type: 'professor', biography: 'Pioneer in minimally invasive surgical techniques.', email: 'kareem.nouri@alnoor.edu', facultyId: medicine.id, departmentId: surgeryDept.id, order: 5, isActive: true },
      { name: 'Dr. Sara Al-Hashimi', position: 'Head of Management', type: 'lecturer', biography: 'Expert in digital marketing and consumer behavior.', email: 'sara.hashimi@alnoor.edu', facultyId: business.id, departmentId: managementDept.id, order: 6, isActive: true },
      { name: 'Dr. Hassan Al-Mansouri', position: 'Dean of Law', type: 'professor', biography: 'International law expert and former diplomatic advisor.', email: 'hassan.mansouri@alnoor.edu', facultyId: law.id, departmentId: intlLawDept.id, order: 7, isActive: true },
    ]
  })

  // === NEWS CATEGORIES ===
  console.log('Creating news categories...')
  const acadCat = await db.newsCategory.create({ data: { name: 'Academic', slug: 'academic', color: '#065f46' } })
  const researchCat = await db.newsCategory.create({ data: { name: 'Research', slug: 'research', color: '#d97706' } })
  const campusCat = await db.newsCategory.create({ data: { name: 'Campus Life', slug: 'campus-life', color: '#0891b2' } })
  const sportsCat = await db.newsCategory.create({ data: { name: 'Sports', slug: 'sports', color: '#dc2626' } })

  // === NEWS ===
  console.log('Creating news articles...')
  await db.news.createMany({
    data: [
      { title: 'Al-Noor University Ranks Among Top 50 in Region', slug: 'university-ranks-top-50', excerpt: 'Our university has achieved a significant milestone by ranking among the top 50 universities in the Middle East.', content: 'Al-Noor University has achieved a significant milestone by ranking among the top 50 universities in the Middle East, according to the latest QS Rankings. This achievement reflects our commitment to academic excellence, research innovation, and student success. The ranking considers factors including academic reputation, employer reputation, faculty-student ratio, and research impact.', coverImage: '/images/hero-1.png', isFeatured: true, isPublished: true, publishedAt: new Date('2025-01-15'), categoryId: acadCat.id, tags: JSON.stringify(['ranking', 'achievement', 'QS']), views: 1250 },
      { title: 'New AI Research Center Opens', slug: 'ai-research-center-opens', excerpt: 'A state-of-the-art AI research center has been inaugurated at the Faculty of Engineering.', content: 'The new AI Research Center at the Faculty of Engineering features cutting-edge computing infrastructure, including GPU clusters, robotics labs, and collaboration spaces. The center will focus on applied AI research in healthcare, agriculture, and smart cities. Initial funding of $5M has been secured from government and industry partners.', coverImage: '/images/research.png', isFeatured: true, isPublished: true, publishedAt: new Date('2025-02-01'), categoryId: researchCat.id, tags: JSON.stringify(['AI', 'research', 'engineering']), views: 890 },
      { title: 'Annual Sports Day Celebrations', slug: 'annual-sports-day', excerpt: 'Students and faculty come together for the annual sports day celebrations.', content: 'The annual sports day brought together over 3,000 participants across 20 sporting events. Highlights included the marathon, basketball tournament, and swimming competitions. The Faculty of Engineering won the overall championship trophy for the third consecutive year.', coverImage: '/images/campus-life.png', isFeatured: false, isPublished: true, publishedAt: new Date('2025-03-10'), categoryId: sportsCat.id, tags: JSON.stringify(['sports', 'campus', 'students']), views: 567 },
      { title: 'International Conference on Sustainable Development', slug: 'sustainable-development-conference', excerpt: 'University hosts major international conference on sustainable development goals.', content: 'The three-day conference attracted over 500 participants from 30 countries, featuring keynote speeches from leading sustainability experts. Research papers presented covered topics from renewable energy to social equity, reinforcing the university\'s commitment to the UN Sustainable Development Goals.', coverImage: '/images/library.png', isFeatured: false, isPublished: true, publishedAt: new Date('2025-03-20'), categoryId: acadCat.id, tags: JSON.stringify(['conference', 'sustainability', 'international']), views: 432 },
      { title: 'Scholarship Program for Outstanding Students', slug: 'scholarship-program-2025', excerpt: 'New scholarship program announced for the 2025-2026 academic year.', content: 'Al-Noor University has announced a comprehensive scholarship program for the 2025-2026 academic year, offering full and partial scholarships to outstanding students. The program covers tuition, accommodation, and living expenses for qualifying students across all faculties. Applications open from April 1st.', coverImage: '/images/graduation.png', isFeatured: true, isPublished: true, publishedAt: new Date('2025-03-25'), categoryId: acadCat.id, tags: JSON.stringify(['scholarship', 'students', 'admissions']), views: 2100 },
    ]
  })

  // === EVENT LOCATIONS ===
  console.log('Creating event locations...')
  const mainHall = await db.eventLocation.create({ data: { name: 'Main Conference Hall', address: 'Building A, Ground Floor, Al-Noor University', mapUrl: '' } })
  const sportsCenter = await db.eventLocation.create({ data: { name: 'University Sports Center', address: 'Sports Complex, East Campus', mapUrl: '' } })

  // === EVENTS ===
  console.log('Creating events...')
  await db.event.createMany({
    data: [
      { title: 'Open Day 2025', slug: 'open-day-2025', description: 'Explore our campus, meet faculty, and learn about our programs. Tours available for all faculties and departments.', coverImage: '/images/hero-1.png', startDate: new Date('2025-04-15T09:00:00'), endDate: new Date('2025-04-15T17:00:00'), locationId: mainHall.id, registrationUrl: '#', isFeatured: true, isPublished: true },
      { title: 'International Research Symposium', slug: 'research-symposium-2025', description: 'Annual research symposium featuring presentations from international scholars and our own faculty members.', coverImage: '/images/research.png', startDate: new Date('2025-05-20T08:00:00'), endDate: new Date('2025-05-22T18:00:00'), locationId: mainHall.id, registrationUrl: '#', isFeatured: true, isPublished: true },
      { title: 'Career Fair 2025', slug: 'career-fair-2025', description: 'Connect with top employers and explore career opportunities. Over 100 companies will be participating.', coverImage: '/images/business.png', startDate: new Date('2025-06-10T10:00:00'), endDate: new Date('2025-06-10T16:00:00'), locationId: sportsCenter.id, registrationUrl: '#', isFeatured: false, isPublished: true },
      { title: 'Graduation Ceremony', slug: 'graduation-2025', description: 'Celebrating the achievements of our graduating class of 2025. Family and friends welcome.', coverImage: '/images/graduation.png', startDate: new Date('2025-07-01T09:00:00'), endDate: new Date('2025-07-01T14:00:00'), locationId: mainHall.id, isFeatured: true, isPublished: true },
    ]
  })

  // === TESTIMONIALS ===
  console.log('Creating testimonials...')
  await db.testimonial.createMany({
    data: [
      { name: 'Dr. Sarah Mitchell', position: 'Alumni, Class of 2015', content: 'Al-Noor University gave me the foundation to build a successful career in biomedical engineering. The hands-on experience and mentorship I received were invaluable.', rating: 5, order: 0, isActive: true },
      { name: 'Ali Al-Saadi', position: 'Current Student, MBA', content: 'The MBA program exceeded my expectations. The professors bring real-world experience into the classroom, and the networking opportunities are exceptional.', rating: 5, order: 1, isActive: true },
      { name: 'Prof. James Williams', position: 'Visiting Professor', content: 'I have visited many universities worldwide, and Al-Noor stands out for its commitment to innovation and student-centered learning.', rating: 5, order: 2, isActive: true },
      { name: 'Noor Al-Din', position: 'Alumni, Class of 2020', content: 'The research facilities and support from faculty helped me publish my first paper as an undergraduate. This university truly invests in its students\' futures.', rating: 4, order: 3, isActive: true },
    ]
  })

  // === PARTNERS ===
  console.log('Creating partners...')
  await db.partner.createMany({
    data: [
      { name: 'UNESCO', logo: '/images/partner-1.svg', website: 'https://unesco.org', order: 0, isActive: true },
      { name: 'World Bank', logo: '/images/partner-2.svg', website: 'https://worldbank.org', order: 1, isActive: true },
      { name: 'British Council', logo: '/images/partner-3.svg', website: 'https://britishcouncil.org', order: 2, isActive: true },
      { name: 'DAAD', logo: '/images/partner-4.svg', website: 'https://daad.de', order: 3, isActive: true },
      { name: 'Erasmus+', logo: '/images/partner-5.svg', website: 'https://erasmusplus.org', order: 4, isActive: true },
      { name: 'WHO', logo: '/images/partner-6.svg', website: 'https://who.int', order: 5, isActive: true },
    ]
  })

  // === ANNOUNCEMENTS ===
  console.log('Creating announcements...')
  await db.announcement.createMany({
    data: [
      { title: 'Spring Semester Registration Open', content: 'Registration for Spring 2025 semester is now open. Please visit the student portal to register for courses before the deadline on March 15.', type: 'info', isPinned: true, startDate: new Date('2025-02-01'), endDate: new Date('2025-03-15'), isActive: true },
      { title: 'Campus Maintenance Notice', content: 'The main library will be closed for maintenance from March 5-7. Alternative study spaces are available in Building C.', type: 'warning', isPinned: false, startDate: new Date('2025-03-01'), endDate: new Date('2025-03-07'), isActive: true },
      { title: 'Emergency Protocol Update', content: 'Updated emergency evacuation procedures are now in effect. All students and staff must review the new protocols on the safety portal.', type: 'urgent', isPinned: true, startDate: new Date('2025-01-15'), isActive: true },
    ]
  })

  // === CAMPUS LOCATIONS ===
  console.log('Creating campus locations...')
  await db.campusLocation.createMany({
    data: [
      { name: 'Main Campus', address: 'Al-Noor University, Al-Jadriya, Baghdad, Iraq', phone: '+964 770 123 4567', email: 'info@alnoor.edu', order: 0, isActive: true },
      { name: 'Medical Campus', address: 'Al-Noor Medical Complex, Karada, Baghdad, Iraq', phone: '+964 770 123 4568', email: 'medical@alnoor.edu', order: 1, isActive: true },
    ]
  })

  // === RESEARCH CENTERS ===
  console.log('Creating research centers...')
  const aiCenter = await db.researchCenter.create({
    data: { name: 'AI & Data Science Center', slug: 'ai-data-science', description: 'Advancing artificial intelligence research for societal benefit.', directorName: 'Prof. Dr. Ahmed Al-Rashid', contactEmail: 'ai.center@alnoor.edu', isActive: true }
  })
  const bioCenter = await db.researchCenter.create({
    data: { name: 'Biomedical Research Center', slug: 'biomedical-research', description: 'Pioneering medical research for better health outcomes.', directorName: 'Prof. Dr. Fatima Al-Hassan', contactEmail: 'biomed.center@alnoor.edu', isActive: true }
  })

  // === PUBLICATIONS ===
  await db.publication.createMany({
    data: [
      { title: 'Deep Learning Approaches for Medical Image Analysis', authors: JSON.stringify(['Ahmed Al-Rashid', 'Layla Al-Jabri']), abstract: 'This paper presents novel deep learning architectures for automated medical image diagnosis.', type: 'journal', journal: 'Nature Machine Intelligence', year: 2025, doi: '10.1038/s42256-025-001', researchCenterId: aiCenter.id },
      { title: 'Sustainable Urban Planning: A Machine Learning Perspective', authors: JSON.stringify(['Nadia Al-Saidi', 'Youssef Al-Tamimi']), abstract: 'Applying ML techniques to optimize urban infrastructure and sustainability.', type: 'conference', journal: 'IEEE International Conference on Smart Cities', year: 2024, doi: '10.1109/ICSC.2024.001', researchCenterId: aiCenter.id },
      { title: 'Novel Biomarkers for Early Cancer Detection', authors: JSON.stringify(['Fatima Al-Hassan', 'Kareem Al-Nouri']), abstract: 'Identification of novel biomarkers for early-stage cancer detection using proteomics.', type: 'journal', journal: 'The Lancet Oncology', year: 2025, doi: '10.1016/S1470-2045(25)001', researchCenterId: bioCenter.id },
    ]
  })

  // === CAREERS ===
  console.log('Creating careers...')
  await db.career.createMany({
    data: [
      { title: 'Assistant Professor - Computer Science', slug: 'asst-prof-cs', description: 'We are seeking an Assistant Professor in Computer Science with expertise in AI/ML.', requirements: 'PhD in Computer Science or related field. Strong publication record.', location: 'Main Campus, Baghdad', type: 'full-time', department: 'Computer Science & Engineering', deadline: new Date('2025-05-01'), isPublished: true },
      { title: 'Research Fellow - Biomedical Engineering', slug: 'research-fellow-biomed', description: 'Post-doctoral research fellow position in biomedical engineering.', requirements: 'PhD in Biomedical Engineering. Experience in medical device development.', location: 'Medical Campus, Baghdad', type: 'full-time', department: 'Biomedical Research', deadline: new Date('2025-04-15'), isPublished: true },
      { title: 'Lab Technician - Chemistry', slug: 'lab-tech-chemistry', description: 'Laboratory technician position in the Chemistry department.', requirements: 'BSc in Chemistry or related field. 2+ years experience.', location: 'Main Campus, Baghdad', type: 'full-time', department: 'Chemistry', deadline: new Date('2025-04-30'), isPublished: true },
    ]
  })

  // === FORMS ===
  console.log('Creating forms...')
  await db.form.create({
    data: {
      title: 'Contact Form',
      slug: 'contact-form',
      description: 'General contact form for inquiries',
      fields: JSON.stringify([
        { id: 'name', type: 'text', label: 'Full Name', required: true, placeholder: 'Enter your name' },
        { id: 'email', type: 'email', label: 'Email Address', required: true, placeholder: 'Enter your email' },
        { id: 'phone', type: 'phone', label: 'Phone Number', required: false, placeholder: 'Enter your phone' },
        { id: 'subject', type: 'select', label: 'Subject', required: true, options: ['General Inquiry', 'Admissions', 'Academic', 'Research', 'Other'] },
        { id: 'message', type: 'textarea', label: 'Message', required: true, placeholder: 'Type your message...' },
      ]),
      successMessage: 'Thank you for your message. We will get back to you soon!',
      submitButtonText: 'Send Message',
      isActive: true,
    }
  })

  // === MENUS ===
  console.log('Creating menus...')
  const navbarMenu = await db.menu.create({
    data: { name: 'Main Navigation', location: 'navbar' }
  })

  await db.menuItem.createMany({
    data: [
      { menuId: navbarMenu.id, label: 'Home', url: '#home', order: 0, isActive: true },
      { menuId: navbarMenu.id, label: 'About', url: '#about', order: 1, isActive: true },
      { menuId: navbarMenu.id, label: 'Faculties', url: '#faculties', order: 2, isActive: true },
      { menuId: navbarMenu.id, label: 'Programs', url: '#programs', order: 3, isActive: true },
      { menuId: navbarMenu.id, label: 'News', url: '#news', order: 4, isActive: true },
      { menuId: navbarMenu.id, label: 'Events', url: '#events', order: 5, isActive: true },
      { menuId: navbarMenu.id, label: 'Research', url: '#research', order: 6, isActive: true },
      { menuId: navbarMenu.id, label: 'Contact', url: '#contact', order: 7, isActive: true },
    ]
  })

  const footerMenu = await db.menu.create({
    data: { name: 'Footer Links', location: 'footer' }
  })

  await db.menuItem.createMany({
    data: [
      { menuId: footerMenu.id, label: 'Privacy Policy', url: '#', order: 0, isActive: true },
      { menuId: footerMenu.id, label: 'Terms of Use', url: '#', order: 1, isActive: true },
      { menuId: footerMenu.id, label: 'Accessibility', url: '#', order: 2, isActive: true },
      { menuId: footerMenu.id, label: 'Sitemap', url: '#', order: 3, isActive: true },
    ]
  })

  console.log('✅ Seeding completed successfully!')
}

seed().catch((e) => {
  console.error('❌ Seeding failed:', e)
  process.exit(1)
})
