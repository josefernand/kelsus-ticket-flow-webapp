'use client'

import { Button } from '@/components/ui/button'

export function SeeItInActionButton() {
  return (
    <Button
      size="lg"
      variant="outline"
      className="px-8 py-6 text-lg border-border dark:border-white/30 dark:text-white hover:bg-secondary"
      onClick={() => document.getElementById('video-slide')?.scrollIntoView({ behavior: 'smooth' })}
    >
      See it in action
    </Button>
  )
}
