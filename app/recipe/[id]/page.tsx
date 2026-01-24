'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { recipes } from '@/data/mock'
import Toast from '@/components/Toast'

// レシピページ
// ステップ形式でレシピを表示
export default function RecipePage() {
  // URLからレシピIDを取得
  const params = useParams()
  const router = useRouter()
  const recipeId = Number(params.id)
  
  // 現在のステップ（0から始まる）
  const [currentStep, setCurrentStep] = useState(0)
  
  // トースト表示状態
  const [showToast, setShowToast] = useState(false)
  
  // レシピを取得
  const recipe = recipes.find(r => r.id === recipeId)
  
  // レシピが見つからない場合
  if (!recipe) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">レシピが見つかりません</p>
          <button
            onClick={() => router.push('/')}
            className="text-gray-900 underline"
          >
            ホームに戻る
          </button>
        </div>
      </div>
    )
  }

  const step = recipe.steps[currentStep]
  const isFirstStep = currentStep === 0
  const isLastStep = currentStep === recipe.steps.length - 1
  const progress = ((currentStep + 1) / recipe.steps.length) * 100

  // 次へ
  const handleNext = () => {
    if (isLastStep) {
      // 完了処理
      setShowToast(true)
      setTimeout(() => {
        router.push('/')
      }, 1500)
    } else {
      setCurrentStep(prev => prev + 1)
    }
  }

  // 戻る
  const handlePrev = () => {
    if (isFirstStep) {
      router.back()
    } else {
      setCurrentStep(prev => prev - 1)
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* ==========================================
          ヘッダー部分
          ========================================== */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-lg mx-auto px-4 py-4">
          {/* 戻るボタンとタイトル */}
          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={() => router.back()}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-50 transition-colors"
              aria-label="戻る"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex-1">
              <h1 className="text-lg font-semibold text-gray-900">{recipe.title}</h1>
              <div className="flex items-center gap-3 mt-0.5">
                <span className="text-sm text-gray-500">{recipe.time}</span>
                <span className="text-sm text-gray-400">•</span>
                <span className="text-sm text-gray-500">{recipe.goal}</span>
              </div>
            </div>
          </div>
          
          {/* プログレスバー */}
          <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gray-900 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      {/* ==========================================
          ステップコンテンツ
          ========================================== */}
      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-8">
        <div className="fade-in" key={currentStep}>
          {/* ステップ番号 */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium">
              {step.step}
            </span>
            <span className="text-sm text-gray-500">
              / {recipe.steps.length}
            </span>
          </div>

          {/* ステップタイトル */}
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {step.title}
          </h2>

          {/* ステップ説明 */}
          <p className="text-gray-600 leading-relaxed mb-6">
            {step.description}
          </p>

          {/* 材料リスト（準備ステップのみ） */}
          {step.materials && step.materials.length > 0 && (
            <div className="bg-gray-50 rounded-2xl p-5 mb-6">
              <h3 className="text-sm font-medium text-gray-500 mb-3">材料</h3>
              <ul className="space-y-2">
                {step.materials.map((material, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded border border-gray-300 flex items-center justify-center">
                      <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{material}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 完了ステップ：使用した材料 */}
          {'isComplete' in step && step.isComplete && 'usedItems' in step && (
            <div className="bg-green-50 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <h3 className="text-sm font-medium text-green-600">在庫から消費</h3>
              </div>
              <ul className="space-y-1">
                {(step as any).usedItems.map((item: string, index: number) => (
                  <li key={index} className="text-green-700 text-sm">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </main>

      {/* ==========================================
          下部固定ボタン
          ========================================== */}
      <footer className="sticky bottom-0 bg-white border-t border-gray-100">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex gap-3">
            {/* 戻るボタン */}
            <button
              onClick={handlePrev}
              className="
                flex-1 py-4
                border border-gray-200 text-gray-600
                rounded-2xl font-medium
                hover:bg-gray-50
                transition-colors
              "
            >
              {isFirstStep ? '閉じる' : '戻る'}
            </button>
            
            {/* 次へ/完了ボタン */}
            <button
              onClick={handleNext}
              className="
                flex-1 py-4
                bg-gray-900 text-white
                rounded-2xl font-medium
                hover:bg-gray-800
                transition-colors
              "
            >
              {isLastStep ? '完了' : '次へ'}
            </button>
          </div>
        </div>
        {/* セーフエリア */}
        <div className="h-[env(safe-area-inset-bottom)]" />
      </footer>

      {/* トースト */}
      <Toast
        message="お疲れさまでした！"
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        type="success"
      />
    </div>
  )
}
