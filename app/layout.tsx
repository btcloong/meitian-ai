import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '每天AI - 每天学习AI的社区',
  description: '每天AI是一个专注于AI学习的社区，提供每日AI资讯、教程、实践项目，帮助你每天进步一点点。',
  keywords: 'AI, 人工智能, 学习, 社区, 每天AI, machine learning, deep learning',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  )
}