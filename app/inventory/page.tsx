'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import Card from '@/components/Card'
import Toast from '@/components/Toast'
import { inventoryItems } from '@/data/mock'

// フィルターの種類
type FilterType = 'expiring' | 'all' | 'low'

// フィルター定義
const filters: { id: FilterType; label: string }[] = [
  { id: 'expiring', label: '期限が近い' },
  { id: 'all', label: '全部' },
  { id: 'low', label: '不足候補' },
]

// 在庫ページ
// 現在の在庫を期限順で表示
export default function InventoryPage() {
  // 検索クエリ
  const [searchQuery, setSearchQuery] = useState('')
  
  // フィルター
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')
  
  // モーダル表示状態
  const [showAddModal, setShowAddModal] = useState(false)
  
  // トースト表示状態
  const [showToast, setShowToast] = useState(false)
  
  // 新規追加フォームの状態
  const [newItem, setNewItem] = useState({
    name: '',
    quantity: '',
    unit: '',
    expiry: '',
  })

  // フィルタリングと検索
  const filteredItems = inventoryItems
    .filter(item => {
      // 検索フィルター
      if (searchQuery && !item.name.includes(searchQuery)) {
        return false
      }
      // タイプフィルター
      switch (activeFilter) {
        case 'expiring':
          return item.daysLeft !== null && item.daysLeft <= 3
        case 'low':
          // ダミー：数量が少ないものを不足候補とする
          return item.quantity <= 2
        default:
          return true
      }
    })
    // 期限順でソート（期限なしは後ろ）
    .sort((a, b) => {
      if (a.daysLeft === null) return 1
      if (b.daysLeft === null) return -1
      return a.daysLeft - b.daysLeft
    })

  // 追加ハンドラー
  const handleAdd = () => {
    // 実際の保存処理は不要（UIのみ）
    setShowAddModal(false)
    setShowToast(true)
    setNewItem({ name: '', quantity: '', unit: '', expiry: '' })
  }

  // 期限バッジの色を取得
  const getBadgeColor = (daysLeft: number | null) => {
    if (daysLeft === null) return 'bg-gray-100 text-gray-500'
    if (daysLeft <= 1) return 'bg-red-50 text-red-600'
    if (daysLeft <= 3) return 'bg-amber-50 text-amber-600'
    return 'bg-green-50 text-green-600'
  }

  return (
    <div className="min-h-screen bg-gray-50/50 pb-24">
      <Header />
      
      <main className="max-w-lg mx-auto px-4 py-6">
        {/* ==========================================
            検索バー
            ========================================== */}
        <div className="relative mb-4">
          {/* 検索アイコン */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="食材名で検索"
            className="
              w-full py-3 pl-12 pr-4
              bg-white border border-gray-200 rounded-xl
              text-gray-900 placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-transparent
              transition-all
            "
          />
        </div>

        {/* ==========================================
            フィルターチップ
            ========================================== */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`
                px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
                transition-all
                ${activeFilter === filter.id
                  ? 'bg-gray-900 text-white'
                  : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'
                }
              `}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* ==========================================
            在庫リスト
            ========================================== */}
        <div className="space-y-2">
          {filteredItems.length === 0 ? (
            <Card>
              <p className="text-center text-gray-400 py-8">
                該当する食材がありません
              </p>
            </Card>
          ) : (
            filteredItems.map((item) => (
              <Card key={item.id} className="fade-in">
                <div className="flex items-center justify-between">
                  {/* 左：食材名 */}
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">{item.name}</p>
                  </div>
                  
                  {/* 中：数量 */}
                  <div className="flex-1 text-center">
                    <p className="text-gray-600">
                      {item.quantity}{item.unit}
                    </p>
                  </div>
                  
                  {/* 右：期限 + バッジ */}
                  <div className="flex-1 text-right">
                    {item.expiry ? (
                      <div className="flex items-center justify-end gap-2">
                        <span className="text-gray-500 text-sm">
                          {item.expiry.slice(5).replace('-', '/')}
                        </span>
                        <span className={`
                          px-2 py-0.5 rounded-full text-xs font-medium
                          ${getBadgeColor(item.daysLeft)}
                        `}>
                          {item.daysLeft !== null ? `残り${item.daysLeft}日` : ''}
                        </span>
                      </div>
                    ) : (
                      <span className="text-gray-400 text-sm">期限なし</span>
                    )}
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </main>

      {/* ==========================================
          フローティングボタン（追加）
          ========================================== */}
      <button
        onClick={() => setShowAddModal(true)}
        className="
          fixed bottom-24 right-4
          w-14 h-14
          bg-gray-900 text-white
          rounded-full
          shadow-lg
          flex items-center justify-center
          hover:bg-gray-800
          transition-all
          z-40
        "
        aria-label="手入力で追加"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>

      <BottomNav />

      {/* ==========================================
          追加モーダル
          ========================================== */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          {/* オーバーレイ */}
          <div 
            className="absolute inset-0 bg-black/30"
            onClick={() => setShowAddModal(false)}
          />
          
          {/* モーダル本体 */}
          <div className="relative bg-white w-full max-w-lg rounded-t-3xl p-6 pb-8 fade-in">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              食材を追加
            </h2>
            
            <div className="space-y-4">
              {/* 名前 */}
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  食材名
                </label>
                <input
                  type="text"
                  value={newItem.name}
                  onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                  placeholder="例：卵"
                  className="
                    w-full py-3 px-4
                    border border-gray-200 rounded-xl
                    text-gray-900 placeholder-gray-400
                    focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-transparent
                  "
                />
              </div>
              
              {/* 数量と単位 */}
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    数量
                  </label>
                  <input
                    type="number"
                    value={newItem.quantity}
                    onChange={(e) => setNewItem({...newItem, quantity: e.target.value})}
                    placeholder="例：6"
                    className="
                      w-full py-3 px-4
                      border border-gray-200 rounded-xl
                      text-gray-900 placeholder-gray-400
                      focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-transparent
                    "
                  />
                </div>
                <div className="w-24">
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    単位
                  </label>
                  <input
                    type="text"
                    value={newItem.unit}
                    onChange={(e) => setNewItem({...newItem, unit: e.target.value})}
                    placeholder="例：個"
                    className="
                      w-full py-3 px-4
                      border border-gray-200 rounded-xl
                      text-gray-900 placeholder-gray-400
                      focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-transparent
                    "
                  />
                </div>
              </div>
              
              {/* 期限 */}
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  消費期限
                </label>
                <input
                  type="date"
                  value={newItem.expiry}
                  onChange={(e) => setNewItem({...newItem, expiry: e.target.value})}
                  className="
                    w-full py-3 px-4
                    border border-gray-200 rounded-xl
                    text-gray-900
                    focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-transparent
                  "
                />
              </div>
            </div>
            
            {/* ボタン */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="
                  flex-1 py-3
                  border border-gray-200 text-gray-600
                  rounded-xl font-medium
                  hover:bg-gray-50
                  transition-colors
                "
              >
                キャンセル
              </button>
              <button
                onClick={handleAdd}
                disabled={!newItem.name || !newItem.quantity}
                className="
                  flex-1 py-3
                  bg-gray-900 text-white
                  rounded-xl font-medium
                  disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed
                  hover:bg-gray-800
                  transition-colors
                "
              >
                追加する
              </button>
            </div>
          </div>
        </div>
      )}

      {/* トースト */}
      <Toast
        message="追加しました"
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        type="success"
      />
    </div>
  )
}
