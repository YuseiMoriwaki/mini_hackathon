// ==========================================
// ダミーデータ（UI表示用）
// ==========================================

// 在庫データ（10件）
export const inventoryItems = [
  { id: 1, name: '卵', quantity: 6, unit: '個', expiry: '2026-01-28', daysLeft: 4 },
  { id: 2, name: '牛乳', quantity: 1, unit: 'L', expiry: '2026-01-26', daysLeft: 2 },
  { id: 3, name: '鶏むね肉', quantity: 300, unit: 'g', expiry: '2026-01-25', daysLeft: 1 },
  { id: 4, name: 'キャベツ', quantity: 1, unit: '玉', expiry: '2026-01-30', daysLeft: 6 },
  { id: 5, name: '豆腐', quantity: 2, unit: '丁', expiry: '2026-01-27', daysLeft: 3 },
  { id: 6, name: '玉ねぎ', quantity: 3, unit: '個', expiry: null, daysLeft: null },
  { id: 7, name: 'にんじん', quantity: 2, unit: '本', expiry: '2026-02-01', daysLeft: 8 },
  { id: 8, name: '味噌', quantity: 500, unit: 'g', expiry: '2026-03-15', daysLeft: 50 },
  { id: 9, name: 'ご飯', quantity: 3, unit: '合', expiry: null, daysLeft: null },
  { id: 10, name: 'ほうれん草', quantity: 1, unit: '束', expiry: '2026-01-26', daysLeft: 2 },
]

// 今日の献立（朝昼夜）
export const todayMeals = {
  breakfast: {
    name: '卵かけご飯',
    recipeId: 1,
    time: '10分',
  },
  lunch: null, // 未設定
  dinner: {
    name: '鶏むね肉の照り焼き',
    recipeId: 2,
    time: '25分',
  },
}

// 買い物リスト（5件）
export const shoppingList = [
  { id: 1, name: '醤油', checked: false },
  { id: 2, name: 'みりん', checked: false },
  { id: 3, name: '長ねぎ', checked: true },
  { id: 4, name: '豚バラ肉 300g', checked: false },
  { id: 5, name: 'もやし', checked: false },
]

// 通知（3件）
export const notifications = [
  { id: 1, message: '今日の提案ができました', time: '9:00', type: 'suggestion' as const },
  { id: 2, message: '鶏むね肉の期限が明日です', time: '8:30', type: 'warning' as const },
  { id: 3, message: '牛乳が残り2日です', time: '8:00', type: 'info' as const },
]

// レシピ（2件）
export const recipes = [
  {
    id: 1,
    title: '卵かけご飯',
    time: '10分',
    goal: '簡単朝食',
    image: null,
    steps: [
      {
        step: 1,
        title: '準備',
        description: '材料を確認しましょう',
        materials: ['卵 1個', 'ご飯 1膳', '醤油 小さじ1'],
      },
      {
        step: 2,
        title: 'ご飯を盛る',
        description: '温かいご飯を茶碗に盛ります。',
        materials: [],
      },
      {
        step: 3,
        title: '卵を割る',
        description: 'ご飯の中央にくぼみを作り、卵を割り入れます。',
        materials: [],
      },
      {
        step: 4,
        title: '味付け',
        description: '醤油を回しかけます。お好みでごまや海苔をトッピング。',
        materials: [],
      },
      {
        step: 5,
        title: '完了',
        description: 'よく混ぜていただきます！',
        materials: [],
        isComplete: true,
        usedItems: ['卵 1個', 'ご飯 1膳'],
      },
    ],
  },
  {
    id: 2,
    title: '鶏むね肉の照り焼き',
    time: '25分',
    goal: '期限消費・節約',
    image: null,
    steps: [
      {
        step: 1,
        title: '準備',
        description: '材料を確認しましょう',
        materials: ['鶏むね肉 300g', '醤油 大さじ2', 'みりん 大さじ2', '砂糖 大さじ1', '油 大さじ1'],
      },
      {
        step: 2,
        title: '下準備',
        description: '鶏むね肉を食べやすい大きさにそぎ切りにします。厚みを均一にするのがポイント。',
        materials: [],
      },
      {
        step: 3,
        title: 'タレを作る',
        description: '醤油、みりん、砂糖を混ぜ合わせてタレを作ります。',
        materials: [],
      },
      {
        step: 4,
        title: '焼く',
        description: 'フライパンに油を熱し、鶏肉を皮目から中火で焼きます。両面に焼き色がつくまで焼きます。',
        materials: [],
      },
      {
        step: 5,
        title: 'タレを絡める',
        description: '焼き色がついたらタレを加え、照りが出るまで絡めます。',
        materials: [],
      },
      {
        step: 6,
        title: '盛り付け',
        description: 'お皿に盛り付け、お好みでキャベツの千切りを添えます。',
        materials: [],
      },
      {
        step: 7,
        title: '完了',
        description: '美味しい照り焼きの完成です！',
        materials: [],
        isComplete: true,
        usedItems: ['鶏むね肉 300g'],
      },
    ],
  },
]

// 型定義（TypeScript用）
export type InventoryItem = typeof inventoryItems[number]
export type Meal = typeof todayMeals.breakfast
export type ShoppingItem = typeof shoppingList[number]
export type Notification = typeof notifications[number]
export type Recipe = typeof recipes[number]
export type RecipeStep = Recipe['steps'][number]
