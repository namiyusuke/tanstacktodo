import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: TodoApp })

// ==========================================
// Reactの基礎 #1: コンポーネント
// ==========================================
// Reactアプリは「コンポーネント」という部品で構成されます
// コンポーネントは関数として定義し、JSXを返します

function TodoApp() {
  // ==========================================
  // Reactの基礎 #2: useState（状態管理）
  // ==========================================
  // useState は React のフック（Hook）で、コンポーネント内で状態を管理します
  // const [状態, 状態を更新する関数] = useState(初期値)

  // Todoリストの状態
  const [todos, setTodos] = useState([
    { id: 1, text: 'Reactの基礎を学ぶ', completed: false },
    { id: 2, text: 'Todoアプリを作る', completed: false },
  ])

  // 入力フィールドの状態
  const [inputValue, setInputValue] = useState('')

  // ==========================================
  // Reactの基礎 #3: イベントハンドラ
  // ==========================================
  // ユーザーの操作（クリック、入力など）に応じて関数を実行します

  // 新しいTodoを追加する関数
  const addTodo = () => {
    // 空の入力は無視
    if (inputValue.trim() === '') return

    // 新しいTodoオブジェクトを作成
    const newTodo = {
      id: Date.now(), // ユニークなIDとして現在時刻を使用
      text: inputValue,
      completed: false,
    }

    // ==========================================
    // Reactの基礎 #4: 状態の更新（イミュータブル）
    // ==========================================
    // Reactでは状態を直接変更せず、新しい値をセットします
    // スプレッド構文（...）で既存の配列をコピーし、新しい要素を追加
    setTodos([...todos, newTodo])

    // 入力フィールドをクリア
    setInputValue('')
  }

  // Todoの完了状態を切り替える関数
  const toggleTodo = (id: number) => {
    // map で配列の各要素を処理し、新しい配列を作成
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed } // 対象のTodoの completed を反転
          : todo // それ以外はそのまま
      )
    )
  }

  // Todoを削除する関数
  const deleteTodo = (id: number) => {
    // filter で条件に合う要素だけの新しい配列を作成
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  // ==========================================
  // Reactの基礎 #5: JSXとレンダリング
  // ==========================================
  // JSXはJavaScriptの中にHTMLのような構文を書けます
  // {} の中にはJavaScriptの式を書けます

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Todo App
        </h1>

        {/* ==========================================
            入力フォーム
        ========================================== */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={inputValue}
            // onChange: 入力値が変わるたびに呼ばれる
            // e.target.value で入力された値を取得
            onChange={(e) => setInputValue(e.target.value)}
            // onKeyDown: キーが押されたときに呼ばれる
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            placeholder="新しいタスクを入力..."
            className="flex-1 px-4 py-2 rounded-lg bg-slate-700 text-white border border-slate-600 focus:border-cyan-500 focus:outline-none"
          />
          <button
            onClick={addTodo}
            className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors"
          >
            追加
          </button>
        </div>

        {/* ==========================================
            Reactの基礎 #6: リストのレンダリング
        ==========================================
            配列を map でループして、各要素に対してJSXを返します
            key は各要素を一意に識別するために必須です */}
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 p-4 bg-slate-800 rounded-lg border border-slate-700"
            >
              {/* チェックボックス */}
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="w-5 h-5 rounded border-slate-600 text-cyan-500 focus:ring-cyan-500"
              />

              {/* Todoのテキスト - 完了したら打ち消し線 */}
              <span
                className={`flex-1 ${
                  todo.completed
                    ? 'text-gray-500 line-through'
                    : 'text-white'
                }`}
              >
                {todo.text}
              </span>

              {/* 削除ボタン */}
              <button
                onClick={() => deleteTodo(todo.id)}
                className="px-3 py-1 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded transition-colors"
              >
                削除
              </button>
            </li>
          ))}
        </ul>

        {/* Todoが0件のときのメッセージ */}
        {todos.length === 0 && (
          <p className="text-center text-gray-500 mt-8">
            タスクがありません。新しいタスクを追加してください。
          </p>
        )}

        {/* 統計情報 */}
        <div className="mt-6 text-center text-gray-400">
          <p>
            合計: {todos.length}件 / 完了: {todos.filter((t) => t.completed).length}件
          </p>
        </div>
      </div>
    </div>
  )
}
