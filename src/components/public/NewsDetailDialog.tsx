'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Share2, Copy, Calendar, Eye, Tag, ExternalLink, ArrowRight } from 'lucide-react'
import { format } from 'date-fns'
import { News } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog'
import { useTranslation } from '@/hooks/useTranslation'
import { toast } from 'sonner'

const categoryColorMap: Record<string, string> = {
  Academic: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Research: 'bg-amber-100 text-amber-800 border-amber-200',
  Campus: 'bg-sky-100 text-sky-800 border-sky-200',
  Sports: 'bg-orange-100 text-orange-800 border-orange-200',
}

function mapCategoryToFilter(catName: string): string {
  const name = catName.toLowerCase()
  if (name.includes('academic') || name.includes('academ')) return 'Academic'
  if (name.includes('research') || name.includes('بحث')) return 'Research'
  if (name.includes('campus') || name.includes('حرم')) return 'Campus'
  if (name.includes('sport') || name.includes('رياض')) return 'Sports'
  return 'Other'
}

interface NewsDetailDialogProps {
  news: News | null
  open: boolean
  onOpenChange: (open: boolean) => void
  allNews: News[]
}

export function NewsDetailDialog({ news, open, onOpenChange, allNews }: NewsDetailDialogProps) {
  const { t, isRtl } = useTranslation()
  const [copied, setCopied] = useState(false)

  const handleCopyLink = useCallback(() => {
    if (!news) return
    const url = `${window.location.origin}/#news-${news.slug}`
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      toast.success(t('linkCopied'))
      setTimeout(() => setCopied(false), 2000)
    })
  }, [news, t])

  const handleShareTwitter = useCallback(() => {
    if (!news) return
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(news.title)}&url=${encodeURIComponent(window.location.origin + '/#news-' + news.slug)}`
    window.open(url, '_blank')
  }, [news])

  const handleShareFacebook = useCallback(() => {
    if (!news) return
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin + '/#news-' + news.slug)}`
    window.open(url, '_blank')
  }, [news])

  if (!news) return null

  const relatedArticles = allNews.filter(
    (n) => n.id !== news.id && n.categoryId && n.categoryId === news.categoryId
  ).slice(0, 3)

  const parsedTags = news.tags ? (typeof news.tags === 'string' ? JSON.parse(news.tags as string) : news.tags) : []

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-w-4xl w-[95vw] max-h-[90vh] p-0 overflow-hidden rounded-2xl border-0 shadow-2xl"
      >
        <DialogTitle className="sr-only">{news.title}</DialogTitle>
        <div className="overflow-y-auto max-h-[90vh]">
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              >
                {/* Cover Image */}
                <div className="relative h-56 sm:h-72 md:h-80 overflow-hidden">
                  <img
                    src={news.coverImage || '/images/campus-life.png'}
                    alt={news.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Close button */}
                  <button
                    onClick={() => onOpenChange(false)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors z-10"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Category badge on image */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    {news.category && (
                      <Badge className="text-white border-0 text-sm font-medium px-3 py-1" style={{ backgroundColor: news.category.color || '#065f46' }}>
                        <Tag className="w-3.5 h-3.5 mr-1" />
                        {news.category.name}
                      </Badge>
                    )}
                    {news.isFeatured && (
                      <Badge className="bg-amber-500 text-white border-0 text-sm font-bold px-3 py-1 shadow-lg shadow-amber-500/30">
                        ⭐ {t('featured')}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  {/* Title */}
                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                    className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight"
                  >
                    {news.title}
                  </motion.h2>

                  {/* Meta info */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                    className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6"
                  >
                    {news.publishedAt && (
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-amber-500" />
                        <span>{t('publishedOn')} {format(new Date(news.publishedAt), 'MMMM dd, yyyy')}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-emerald-600" />
                      <span>{news.views} {t('views')}</span>
                    </div>
                  </motion.div>

                  <Separator className="mb-6" />

                  {/* Full content */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.3 }}
                    className="prose prose-lg max-w-none text-gray-700 mb-8 leading-relaxed"
                  >
                    {news.excerpt && (
                      <p className="text-lg font-medium text-gray-800 mb-4 italic border-l-4 border-emerald-500 pl-4">
                        {news.excerpt}
                      </p>
                    )}
                    <div className="whitespace-pre-wrap">{news.content}</div>
                  </motion.div>

                  {/* Tags */}
                  {parsedTags.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.35, duration: 0.3 }}
                      className="mb-6"
                    >
                      <h4 className="text-sm font-semibold text-gray-500 mb-2 flex items-center gap-1.5">
                        <Tag className="w-4 h-4 text-emerald-600" />
                        {t('tags')}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {parsedTags.map((tag: string, i: number) => (
                          <Badge key={i} variant="outline" className="text-xs font-medium text-emerald-700 border-emerald-200 bg-emerald-50">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  <Separator className="mb-6" />

                  {/* Share Section */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.3 }}
                    className="mb-8"
                  >
                    <h4 className="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-1.5">
                      <Share2 className="w-4 h-4 text-amber-500" />
                      {t('shareThis')}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopyLink}
                        className="gap-1.5 text-emerald-700 border-emerald-200 hover:bg-emerald-50"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        {copied ? t('linkCopied') : t('copyLink')}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleShareTwitter}
                        className="gap-1.5 text-sky-700 border-sky-200 hover:bg-sky-50"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        Twitter
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleShareFacebook}
                        className="gap-1.5 text-blue-700 border-blue-200 hover:bg-blue-50"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                        Facebook
                      </Button>
                    </div>
                  </motion.div>

                  {/* Related News */}
                  {relatedArticles.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.3 }}
                    >
                      <Separator className="mb-6" />
                      <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <span className="w-1 h-6 bg-gradient-to-b from-emerald-600 to-amber-500 rounded-full" />
                        {t('relatedNews')}
                      </h4>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {relatedArticles.map((article) => (
                          <div
                            key={article.id}
                            className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-100 hover:shadow-md hover:border-emerald-200 transition-all duration-300 cursor-pointer"
                          >
                            <div className="relative h-32 overflow-hidden">
                              <img
                                src={article.coverImage || '/images/campus-life.png'}
                                alt={article.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                            <div className="p-3">
                              {article.category && (
                                <Badge
                                  variant="outline"
                                  className={`text-[10px] font-medium mb-1.5 ${
                                    categoryColorMap[mapCategoryToFilter(article.category.name)] || 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  }`}
                                >
                                  {article.category.name}
                                </Badge>
                              )}
                              <h5 className="font-semibold text-gray-800 text-xs line-clamp-2 group-hover:text-emerald-700 transition-colors">
                                {article.title}
                              </h5>
                              <div className="flex items-center gap-1.5 text-gray-400 text-[10px] mt-1.5">
                                <Calendar className="w-3 h-3 text-amber-500" />
                                {article.publishedAt && format(new Date(article.publishedAt), 'MMM dd, yyyy')}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  )
}
