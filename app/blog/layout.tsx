import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog - Yash Rana',
  description: 'Explore articles on Full Stack Development, Blockchain, Web3, and Tech Trends.',
  openGraph: {
    title: 'Blog - Yash Rana',
    description: 'Explore articles on Full Stack Development, Blockchain, Web3, and Tech Trends.',
    type: 'website',
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
