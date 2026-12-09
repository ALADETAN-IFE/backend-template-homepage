import type { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Community Discussions',
  description:
    'Join the @ifecodes/backend-template community discussions, ask questions, share feedback, and suggest new features.',
  alternates: {
    canonical: '/discussions',
  },
}

export default function DiscussionsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
