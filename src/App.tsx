import { useEffect, useState } from 'react';
import { createNewCard, practice } from './utils/sm2';
import { getCards, addCardToStorage, updateCardInStorage } from './utils/storage';
import type { Card, ReviewGrade } from './types';

// Import các màn hình
import Dashboard from './components/Dashboard';
import AddCard from './components/AddCard';
import ReviewSession from './components/ReviewSession';

// Định nghĩa các trạng thái màn hình để điều hướng
type Screen = 'dashboard' | 'add' | 'review';

function App() {
  const [cards, setCards] = useState<Card[]>([]);
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');

  // Load dữ liệu khi mở app
  useEffect(() => {
    setCards(getCards());
  }, []);

  // Hàm chuyển màn hình & reload data để đảm bảo dữ liệu luôn mới nhất
  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
    setCards(getCards());
  };

  // Xử lý logic khi người dùng bấm Lưu thẻ mới
  const handleSaveCard = (front: string, back: string) => {
    const newCard = createNewCard(front, back);
    addCardToStorage(newCard);
    // Lưu xong không cần làm gì thêm ở đây, việc chuyển trang sẽ do AddCard component gọi onBack
  };

  // Xử lý logic khi người dùng học xong 1 thẻ (đánh giá Quên/Khó/Dễ...)
  const handleReviewCard = (card: Card, grade: ReviewGrade) => {
    // 1. Tính toán lại ngày ôn mới bằng thuật toán SM-2
    const updatedCard = practice(card, grade);

    // 2. Lưu thẻ đã cập nhật xuống ổ cứng (LocalStorage)
    updateCardInStorage(updatedCard);

    // 3. (Tùy chọn) Có thể cập nhật state cards ngay tại đây nếu muốn UI phản hồi tức thì
    // nhưng vì ReviewSession đang dùng danh sách dueCards riêng nên không ảnh hưởng.
  };

  return (
    // Khung bao ngoài mô phỏng giao diện điện thoại (Mobile First)
    <div className="min-h-screen bg-gray-100 flex items-center justify-center font-sans text-gray-900">
      <div className="w-full max-w-md h-[100dvh] bg-white sm:h-[800px] sm:rounded-3xl sm:shadow-2xl overflow-hidden relative flex flex-col">

        {/* Điều hướng hiển thị màn hình dựa trên state currentScreen */}

        {currentScreen === 'dashboard' && (
          <Dashboard
            cards={cards}
            onStartReview={() => navigateTo('review')}
            onGoToAdd={() => navigateTo('add')}
          />
        )}

        {currentScreen === 'add' && (
          <AddCard
            onSave={handleSaveCard}
            onBack={() => navigateTo('dashboard')}
          />
        )}

        {currentScreen === 'review' && (
          <ReviewSession
            // Chỉ đưa vào những thẻ ĐẾN HẠN (dueDate <= thời điểm hiện tại)
            dueCards={cards.filter(c => c.dueDate <= Date.now())}
            onReviewCard={handleReviewCard}
            onFinish={() => navigateTo('dashboard')}
          />
        )}

      </div>
    </div>
  );
}

export default App;