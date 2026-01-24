import { ReactNode } from 'react'

// カードコンポーネントのProps
interface CardProps {
  children: ReactNode        // カード内のコンテンツ
  title?: string             // カードのタイトル（オプション）
  className?: string         // 追加のクラス名（オプション）
}

// カードコンポーネント
// 情報をグループ化して表示するための基本部品
export default function Card({ children, title, className = '' }: CardProps) {
  return (
    <div 
      className={`
        bg-white 
        rounded-2xl 
        border border-gray-100
        shadow-sm
        p-4
        ${className}
      `}
    >
      {/* タイトルがある場合は表示 */}
      {title && (
        <h2 className="text-sm font-medium text-gray-500 mb-3">
          {title}
        </h2>
      )}
      {children}
    </div>
  )
}

// カード内の行コンポーネント（リスト表示用）
interface CardRowProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function CardRow({ children, className = '', onClick }: CardRowProps) {
  const Component = onClick ? 'button' : 'div'
  
  return (
    <Component
      onClick={onClick}
      className={`
        w-full
        flex items-center justify-between
        py-3
        border-b border-gray-50 last:border-b-0
        ${onClick ? 'hover:bg-gray-50 transition-colors cursor-pointer text-left' : ''}
        ${className}
      `}
    >
      {children}
    </Component>
  )
}
