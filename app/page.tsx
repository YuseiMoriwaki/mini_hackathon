'use client'

import Link from 'next/link'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import Card, { CardRow } from '@/components/Card'
import { todayMeals, shoppingList, notifications } from '@/data/mock'
import { useState } from 'react'

// ダッシュボードページ（今日）
// 今日の献立・買い物リスト・通知を一覧表示
export default function DashboardPage() {
  // 買い物リストのチェック状態を管理
  const [checkedItems, setCheckedItems] = useState<Set<number>>(
    new Set(shoppingList.filter(item => item.checked).map(item => item.id))
  )

  // チェックボックスの切り替え
  const toggleCheck = (id: number) => {
    const newChecked = new Set(checkedItems)
    if (newChecked.has(id)) {
      newChecked.delete(id)
    } else {
      newChecked.add(id)
    }
    setCheckedItems(newChecked)
  }

  return (
    <div className="min-h-screen bg-gray-50/50 pb-24">
      <Header />
      
      <main className="max-w-lg mx-auto px-4 py-6 space-y-4">
        {/* ==========================================
            セクション1: 今日の献立
            ========================================== */}
        <Card title="今日の献立">
          {/* 朝食 */}
          <CardRow>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-gray-400 w-8">朝</span>
              <span className="text-gray-900">
                {todayMeals.breakfast?.name || '未設定'}
              </span>
            </div>
            {todayMeals.breakfast && (
              <Link 
                href={`/recipe/${todayMeals.breakfast.recipeId}`}
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
              >
                レシピを見る →
              </Link>
            )}
          </CardRow>

          {/* 昼食 */}
          <CardRow>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-gray-400 w-8">昼</span>
              <span className={todayMeals.lunch ? 'text-gray-900' : 'text-gray-400'}>
                {todayMeals.lunch?.name || '未設定'}
              </span>
            </div>
            {todayMeals.lunch && (
              <Link 
                href={`/recipe/${todayMeals.lunch.recipeId}`}
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
              >
                レシピを見る →
              </Link>
            )}
          </CardRow>

          {/* 夕食 */}
          <CardRow>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-gray-400 w-8">夜</span>
              <span className="text-gray-900">
                {todayMeals.dinner?.name || '未設定'}
              </span>
            </div>
            {todayMeals.dinner && (
              <Link 
                href={`/recipe/${todayMeals.dinner.recipeId}`}
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
              >
                レシピを見る →
              </Link>
            )}
          </CardRow>
        </Card>

        {/* ==========================================
            セクション2: 買い物リスト
            ========================================== */}
        <Card title="買い物リスト">
          {shoppingList.map((item) => (
            <CardRow key={item.id}>
              <label className="flex items-center gap-3 cursor-pointer flex-1">
                {/* カスタムチェックボックス */}
                <div 
                  onClick={() => toggleCheck(item.id)}
                  className={`
                    w-5 h-5 rounded-md border-2 flex items-center justify-center
                    transition-all cursor-pointer
                    ${checkedItems.has(item.id) 
                      ? 'bg-gray-900 border-gray-900' 
                      : 'border-gray-300 hover:border-gray-400'
                    }
                  `}
                >
                  {checkedItems.has(item.id) && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className={checkedItems.has(item.id) ? 'text-gray-400 line-through' : 'text-gray-900'}>
                  {item.name}
                </span>
              </label>
            </CardRow>
          ))}
          
          {/* 在庫を見るリンク */}
          <div className="mt-3 pt-3 border-t border-gray-100">
            <Link 
              href="/inventory"
              className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              在庫を見る →
            </Link>
          </div>
        </Card>

        {/* ==========================================
            セクション3: 通知
            ========================================== */}
        <Card title="通知">
          {notifications.map((notification) => (
            <CardRow 
              key={notification.id}
              onClick={notification.type === 'suggestion' ? () => {} : undefined}
              className={notification.type === 'suggestion' ? 'cursor-pointer' : ''}
            >
              <div className="flex items-center gap-3">
                {/* 通知タイプに応じたアイコン */}
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center
                  ${notification.type === 'suggestion' ? 'bg-blue-50 text-blue-500' : ''}
                  ${notification.type === 'warning' ? 'bg-amber-50 text-amber-500' : ''}
                  ${notification.type === 'info' ? 'bg-gray-100 text-gray-500' : ''}
                `}>
                  {notification.type === 'suggestion' && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  )}
                  {notification.type === 'warning' && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  )}
                  {notification.type === 'info' && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <div>
                  <p className="text-gray-900 text-sm">{notification.message}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{notification.time}</p>
                </div>
              </div>
            </CardRow>
          ))}
        </Card>
      </main>

      <BottomNav />
    </div>
  )
}
