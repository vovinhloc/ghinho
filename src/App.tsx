import { useEffect, useState } from 'react';
import { createNewCard } from './utils/sm2';
import { getCards, addCardToStorage, clearStorage } from './utils/storage';
import type { Card } from './types';

function App() {
  const [cards, setCards] = useState<Card[]>([]);

  // Hàm load dữ liệu từ LocalStorage lên giao diện
  const loadData = () => {
    const data = getCards();
    setCards(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateTestCard = () => {
    // 1. Tạo thẻ
    const newCard = createNewCard("Quả táo tiếng Anh là gì?", "Apple");
    // 2. Lưu vào Storage
    addCardToStorage(newCard);
    // 3. Load lại để thấy kết quả
    loadData();
  };

  const handleReset = () => {
    clearStorage();
    loadData();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center gap-6">
      <h1 className="text-3xl font-bold text-blue-600">Memory App - Test Storage</h1>

      <div className="flex gap-4">
        <button
          onClick={handleCreateTestCard}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded shadow transition"
        >
          + Thêm thẻ mẫu
        </button>

        <button
          onClick={handleReset}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow transition"
        >
          Xóa hết dữ liệu
        </button>
      </div>

      <div className="w-full max-w-md bg-white p-4 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4 border-b pb-2">Danh sách thẻ ({cards.length})</h2>

        {cards.length === 0 ? (
          <p className="text-gray-500 text-center italic">Chưa có thẻ nào. Hãy bấm thêm thẻ!</p>
        ) : (
          <ul className="space-y-3">
            {cards.map((card) => (
              <li key={card.id} className="p-3 bg-blue-50 rounded border border-blue-100">
                <div className="font-bold text-gray-800">Hỏi: {card.front}</div>
                <div className="text-gray-600">Đáp: {card.back}</div>
                <div className="text-xs text-gray-400 mt-1">
                  ID: {card.id.slice(0, 8)}... | Due: {new Date(card.dueDate).toLocaleDateString()}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;