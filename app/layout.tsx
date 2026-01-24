import type { Metadata } from 'next'
import './globals.css'

// メタデータ（SEO設定）
export const metadata: Metadata = {
  title: '献立アシスタント',
  description: '毎日の献立を簡単に管理',
}

// ルートレイアウト（全ページ共通の枠組み）
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className="bg-white min-h-screen">
        {children}
      </body>
    </html>
  )
}
