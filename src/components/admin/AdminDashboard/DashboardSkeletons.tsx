'use client'

import React from 'react'

export function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 animate-pulse">
      <div className="flex items-center justify-between">
        <div>
          <div className="h-3 w-16 bg-gray-200 rounded mb-2" />
          <div className="h-8 w-12 bg-gray-200 rounded" />
        </div>
        <div className="h-12 w-12 bg-gray-200 rounded-xl" />
      </div>
      <div className="h-3 w-24 bg-gray-200 rounded mt-3" />
    </div>
  )
}

export function SkeletonWidget() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 animate-pulse">
      <div className="h-5 w-32 bg-gray-200 rounded mb-4" />
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="h-2 w-2 bg-gray-200 rounded-full" />
            <div className="flex-1">
              <div className="h-3 w-3/4 bg-gray-200 rounded mb-1" />
              <div className="h-2 w-1/2 bg-gray-200 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
