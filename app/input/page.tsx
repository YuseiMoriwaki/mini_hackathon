'use client'

import { useState, useRef } from 'react'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import Card from '@/components/Card'
import Toast from '@/components/Toast'

// タブの種類
type TabType = 'receipt' | 'fridge' | 'text'

// タブ定義
const tabs: { id: TabType; label: string }[] = [
  { id: 'receipt', label: 'レシート' },
  { id: 'fridge', label: '冷蔵庫' },
  { id: 'text', label: 'テキスト' },
]

// 入力ページ
// レシート/冷蔵庫/テキストの入力UI
export default function InputPage() {
  // 現在のタブ
  const [activeTab, setActiveTab] = useState<TabType>('receipt')
  
  // アップロードされた画像（サムネイル用）
  const [images, setImages] = useState<string[]>([])
  
  // テキスト入力
  const [textInput, setTextInput] = useState('')
  
  // トースト表示状態
  const [showToast, setShowToast] = useState(false)
  
  // ファイル入力のref
  const fileInputRef = useRef<HTMLInputElement>(null)

  // 画像選択ハンドラー
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    // 最大3枚まで
    const newImages: string[] = []
    const filesToProcess = Math.min(files.length, 3 - images.length)

    for (let i = 0; i < filesToProcess; i++) {
      const file = files[i]
      const reader = new FileReader()
      reader.onload = (event) => {
        if (event.target?.result) {
          setImages(prev => {
            if (prev.length >= 3) return prev
            return [...prev, event.target!.result as string]
          })
        }
      }
      reader.readAsDataURL(file)
    }
  }

  // 画像削除ハンドラー
  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
  }

  // 記録ボタンハンドラー
  const handleSave = () => {
    // 実際の保存処理は不要（UIのみ）
    setShowToast(true)
    // 入力をクリア
    setImages([])
    setTextInput('')
  }

  // ドロップゾーンクリック
  const handleDropzoneClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="min-h-screen bg-gray-50/50 pb-24">
      <Header />
      
      <main className="max-w-lg mx-auto px-4 py-6">
        {/* ==========================================
            タブ切り替え
            ========================================== */}
        <div className="flex gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id)
                setImages([]) // タブ切り替え時に画像クリア
              }}
              className={`
                flex-1 py-2.5 px-4 rounded-xl text-sm font-medium
                transition-all
                ${activeTab === tab.id
                  ? 'bg-gray-900 text-white'
                  : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-200'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ==========================================
            画像入力（レシート・冷蔵庫）
            ========================================== */}
        {(activeTab === 'receipt' || activeTab === 'fridge') && (
          <Card>
            {/* 隠しファイル入力 */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageSelect}
              className="hidden"
            />

            {/* ドロップゾーン */}
            <div
              onClick={handleDropzoneClick}
              className="
                border-2 border-dashed border-gray-200 
                rounded-xl 
                p-8
                text-center
                cursor-pointer
                hover:border-gray-300 hover:bg-gray-50
                transition-all
              "
            >
              {/* アップロードアイコン */}
              <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-gray-600 mb-1">
                {activeTab === 'receipt' ? 'レシートの写真' : '冷蔵庫の中身'}をアップロード
              </p>
              <p className="text-gray-400 text-sm">クリックして選択（最大3枚）</p>
            </div>

            {/* サムネイル表示 */}
            {images.length > 0 && (
              <div className="mt-4 flex gap-3">
                {images.map((image, index) => (
                  <div key={index} className="relative w-20 h-20">
                    <img
                      src={image}
                      alt={`アップロード画像 ${index + 1}`}
                      className="w-full h-full object-cover rounded-lg"
                    />
                    {/* 削除ボタン */}
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {/* ==========================================
            テキスト入力
            ========================================== */}
        {activeTab === 'text' && (
          <Card>
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="食材を入力してください&#10;例：&#10;卵 6個&#10;牛乳 1L&#10;鶏むね肉 300g"
              className="
                w-full h-48
                p-4
                border border-gray-200 rounded-xl
                resize-none
                text-gray-900 placeholder-gray-400
                focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-transparent
                transition-all
              "
            />
            <p className="mt-2 text-sm text-gray-400">
              食材名と数量を1行ずつ入力してください
            </p>
          </Card>
        )}

        {/* ==========================================
            記録ボタン
            ========================================== */}
        <button
          onClick={handleSave}
          disabled={
            (activeTab !== 'text' && images.length === 0) ||
            (activeTab === 'text' && textInput.trim() === '')
          }
          className="
            w-full mt-6 py-4
            bg-gray-900 text-white
            rounded-2xl
            font-medium
            disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed
            hover:bg-gray-800
            transition-all
          "
        >
          記録する
        </button>
      </main>

      <BottomNav />

      {/* トースト */}
      <Toast
        message="記録しました"
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        type="success"
      />
    </div>
  )
}
