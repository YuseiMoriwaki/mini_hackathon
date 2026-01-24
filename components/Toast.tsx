'use client'

import { useEffect, useState } from 'react'

// トーストコンポーネントのProps
interface ToastProps {
  message: string              // 表示するメッセージ
  isVisible: boolean           // 表示するかどうか
  onClose: () => void          // 閉じる時のコールバック
  duration?: number            // 表示時間（ミリ秒）
  type?: 'success' | 'error' | 'info'  // トーストの種類
}

// トーストコンポーネント
// 一時的なメッセージを画面下部に表示
export default function Toast({ 
  message, 
  isVisible, 
  onClose, 
  duration = 2000,
  type = 'success' 
}: ToastProps) {
  // アニメーション状態管理
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isVisible) {
      // 表示時にアニメーション開始
      setIsAnimating(true)
      
      // 指定時間後に閉じる
      const timer = setTimeout(() => {
        setIsAnimating(false)
        // アニメーション完了後にonCloseを呼ぶ
        setTimeout(onClose, 300)
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [isVisible, duration, onClose])

  // 非表示の場合は何も描画しない
  if (!isVisible && !isAnimating) return null

  // タイプに応じたスタイルを設定
  const typeStyles = {
    success: 'bg-gray-900 text-white',
    error: 'bg-red-500 text-white',
    info: 'bg-blue-500 text-white',
  }

  // タイプに応じたアイコンを設定
  const icons = {
    success: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    error: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    info: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  }

  return (
    <div className="fixed bottom-24 left-0 right-0 z-50 flex justify-center px-4">
      <div 
        className={`
          ${typeStyles[type]}
          ${isAnimating ? 'toast-enter' : 'toast-exit'}
          flex items-center gap-2
          px-4 py-3
          rounded-xl
          shadow-lg
        `}
      >
        {icons[type]}
        <span className="text-sm font-medium">{message}</span>
      </div>
    </div>
  )
}
