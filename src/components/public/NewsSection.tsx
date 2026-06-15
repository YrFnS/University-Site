'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, ArrowRight, Tag, Eye } from 'lucide-react'
import { format } from 'date-fns'
import { News } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { useTranslation, TranslationKey } from '@/hooks/useTranslation'
import { NewsDetailDialog } from './NewsDetailDialog'

const categoryFilters = ['All', 'Academic', 'Research', 'Campus', 'Sports'] as const
type CategoryFilter = typeof categoryFilters[number]

const categoryColorMap: Record<string, string> = {
  Academic: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700/50',
  Research: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 border-amber-200 dark:border-amber-700/50',
  Campus: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300 border-sky-200 dark:border-sky-700/50',
  Sports: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300 border-orange-200 dark:border-orange-700/50',
}

const categoryDotMap: Record<string, string> = {
  Academic: 'bg-emerald-500',
  Research: 'bg-amber-500',
  Campus: 'bg-sky-500',
  Sports: 'bg-orange-500',
}

function mapCategoryToFilter(catName: string): CategoryFilter {
  const name = catName.toLowerCase()
  if (name.includes('academic') || name.includes('academ')) return 'Academic'
  if (name.includes('research') || name.includes('بحث')) return 'Research'
  if (name.includes('campus') || name.includes('حرم')) return 'Campus'
  if (name.includes('sport') || name.includes('رياض')) return 'Sports'
  return 'All'
}

function NewsSkeleton() {
  return (
    <section id="news" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Skeleton className="h-8 w-48 rounded-full mx-auto mb-4" />
          <Skeleton className="h-4 w-32 mx-auto mb-2" />
          <Skeleton className="h-1 w-20 mx-auto rounded-full" />
        </div>
        <div className="flex gap-2 justify-center mb-8">
          {[1, 2, 3, 4, 5].map(i => (
            <Skeleton key={i} className="h-9 w-24 rounded-lg" />
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <Skeleton className="h-[400px] rounded-2xl" />
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-48 rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function NewsSection() {
  const [news, setNews] = useState<News[]>([])
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All')
  const [selectedNews, setSelectedNews] = useState<News | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const { t } = useTranslation()

  const handleNewsClick = (article: News) => {
    setSelectedNews(article)
    setDialogOpen(true)
  }

  const categoryFilterLabels: Record<CategoryFilter, TranslationKey> = {
    All: 'all',
    Academic: 'categoryAcademic',
    Research: 'categoryResearch',
    Campus: 'categoryCampus',
    Sports: 'categorySports',
  }

  useEffect(() => {
    fetch('/api/public/news')
      .then((res) => res.json())
      .then((data) => { setNews(data.data || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return <NewsSkeleton />
  if (!news.length) return null

  const featured = news.find(n => n.isFeatured) || news[0]
  const filteredNews = activeFilter === 'All'
    ? news
    : news.filter(n => n.category ? mapCategoryToFilter(n.category.name) === activeFilter : false)
  const others = filteredNews.filter(n => n.id !== featured.id).slice(0, 3)
  const gridNews = filteredNews.filter(n => n.id !== featured.id).slice(3, 6)

  return (
    <section id="news" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-sm font-semibold rounded-full mb-4">
            {t('latestNews')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('latestNewsUpdates')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto rounded-full" />
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="flex flex-wrap gap-2 justify-center mb-10"
        >
          {categoryFilters.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-700/25'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600'
              }`}
            >
              {cat === 'All' && (
                <span className={`w-2 h-2 rounded-full ${activeFilter === cat ? 'bg-white' : 'bg-emerald-500'} mr-2 inline-block`} />
              )}
              {cat !== 'All' && (
                <span className={`w-2 h-2 rounded-full ${categoryDotMap[cat]} mr-2 inline-block`} />
              )}
              {t(categoryFilterLabels[cat])}
            </button>
          ))}
        </motion.div>

        {/* Featured + Others */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid lg:grid-cols-2 gap-6 mb-10">
              {/* Featured Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="group relative rounded-2xl overflow-hidden h-[400px] cursor-pointer"
              onClick={() => handleNewsClick(featured)}
              >
                <img
                  src={featured.coverImage || '/images/campus-life.png'}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent group-hover:from-black/90 transition-all duration-500" />
                {/* Featured badge */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-amber-500 text-white border-0 px-3 py-1 text-xs font-bold shadow-lg shadow-amber-500/30">
                    ⭐ {t('featured')}
                  </Badge>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  {featured.category && (
                    <Badge
                      className="mb-3 text-white border-0 text-xs font-medium"
                      style={{ backgroundColor: featured.category.color || '#065f46' }}
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {featured.category.name}
                    </Badge>
                  )}
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors duration-300">
                    {featured.title}
                  </h3>
                  {featured.excerpt && (
                    <p className="text-gray-300 text-sm line-clamp-2 mb-3">{featured.excerpt}</p>
                  )}
                  <div className="flex items-center gap-4 text-gray-400 text-xs">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      {featured.publishedAt && format(new Date(featured.publishedAt), 'MMM dd, yyyy')}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      {featured.views} {t('views')}
                    </div>
                  </div>
                  <motion.div
                    className="mt-4 flex items-center gap-2 text-amber-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    {t('readMore')} <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Other News Cards */}
              <div className="space-y-4">
                {others.map((article, i) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                    whileHover={{ x: 6, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                    className="group flex gap-4 bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 cursor-pointer transition-all duration-300"
                    onClick={() => handleNewsClick(article)}
                  >
                    <div className="relative overflow-hidden rounded-lg flex-shrink-0">
                      <img
                        src={article.coverImage || '/images/campus-life.png'}
                        alt={article.title}
                        className="w-24 h-24 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      {article.category && (
                        <Badge
                          variant="outline"
                          className={`text-xs font-medium mb-1.5 ${
                            categoryColorMap[mapCategoryToFilter(article.category.name)] || 'bg-emerald-50 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700/50'
                          }`}
                        >
                          {article.category.name}
                        </Badge>
                      )}
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2 mb-1.5 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        {article.title}
                      </h4>
                      <div className="flex items-center gap-3 text-gray-400 text-xs">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-amber-500" />
                          {article.publishedAt && format(new Date(article.publishedAt), 'MMM dd, yyyy')}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {article.views}
                        </div>
                      </div>
                      <motion.div
                        className="mt-2 flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-medium opacity-0 group-hover:opacity-100"
                        transition={{ duration: 0.2 }}
                      >
                        {t('readMore')} <ArrowRight className="w-3 h-3" />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Grid Cards (1/2/3 col) */}
            {gridNews.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {gridNews.map((article, i) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                    whileHover={{ y: -6, boxShadow: '0 20px 40px -12px rgba(0,0,0,0.15)' }}
                    className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 cursor-pointer transition-all duration-300"
                    onClick={() => handleNewsClick(article)}
                  >
                    <div className="relative overflow-hidden h-48">
                      <img
                        src={article.coverImage || '/images/campus-life.png'}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {article.category && (
                        <div className="absolute top-3 left-3">
                          <Badge
                            variant="outline"
                            className={`text-xs font-medium bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm ${
                              categoryColorMap[mapCategoryToFilter(article.category.name)] || 'text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700/50'
                            }`}
                          >
                            {article.category.name}
                          </Badge>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2 mb-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        {article.title}
                      </h4>
                      {article.excerpt && (
                        <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-2 mb-3">{article.excerpt}</p>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                          <Calendar className="w-3 h-3 text-amber-500" />
                          {article.publishedAt && format(new Date(article.publishedAt), 'MMM dd, yyyy')}
                        </div>
                        <motion.div
                          className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-medium opacity-0 group-hover:opacity-100"
                        >
                          {t('readMore')} <ArrowRight className="w-3 h-3" />
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {filteredNews.length <= 1 && (
              <div className="text-center py-10 text-gray-400 dark:text-gray-500">
                {t('noNewsFound')}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* News Detail Dialog */}
      <NewsDetailDialog
        news={selectedNews}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        allNews={news}
      />
    </section>
  )
}
