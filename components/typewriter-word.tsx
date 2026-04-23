'use client'

import { useEffect, useState } from 'react'

const WORDS = ['Tickets', 'PRs']
const TYPE_MS = 90
const DELETE_MS = 55
const PAUSE_MS = 1800
const PAUSE_AFTER_DELETE_MS = 350

export function TypewriterWord() {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('Tickets')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = WORDS[index]

    if (!deleting && text === word) {
      const t = setTimeout(() => setDeleting(true), PAUSE_MS)
      return () => clearTimeout(t)
    }

    if (deleting && text === '') {
      const t = setTimeout(() => {
        setIndex((i) => (i + 1) % WORDS.length)
        setDeleting(false)
      }, PAUSE_AFTER_DELETE_MS)
      return () => clearTimeout(t)
    }

    const t = setTimeout(() => {
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, deleting ? DELETE_MS : TYPE_MS)

    return () => clearTimeout(t)
  }, [text, deleting, index])

  return (
    <span className="relative inline-block">
      {/* Invisible longest word reserves stable width — prevents heading reflow */}
      <span className="invisible select-none pointer-events-none" aria-hidden="true">
        Tickets
      </span>
      <span className="absolute inset-0 flex items-center">
        <span className="bg-gradient-to-r from-primary via-accent to-[#10B981] bg-clip-text text-transparent">
          {text}
        </span>
        <span className="animate-blink text-primary ml-0.5">|</span>
      </span>
    </span>
  )
}
