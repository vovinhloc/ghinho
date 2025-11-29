import type { Card } from '../types';

interface Props {
    cards: Card[];
    onStartReview: () => void;
    onGoToAdd: () => void;
}

export default function Dashboard({ cards, onStartReview, onGoToAdd }: Props) {
    // Đếm số thẻ cần ôn (dueDate <= hiện tại)
    const dueCards = cards.filter((c) => c.dueDate <= Date.now());

    return (
        <div className="flex flex-col items-center justify-center h-full p-6 space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Memory App</h1>
                <p className="text-gray-500">Chào mừng bạn quay lại!</p>
            </div>

            {/* Thẻ thống kê */}
            <div className="bg-white w-full max-w-sm rounded-2xl shadow-lg p-6 text-center border border-gray-100">
                <div className="text-5xl font-extrabold text-blue-600 mb-2">
                    {dueCards.length}
                </div>
                <div className="text-gray-600 font-medium">Thẻ cần ôn hôm nay</div>
                <div className="text-xs text-gray-400 mt-2">
                    Tổng cộng: {cards.length} thẻ trong kho
                </div>
            </div>

            {/* Các nút hành động */}
            <div className="w-full max-w-sm space-y-3">
                <button
                    onClick={onStartReview}
                    disabled={dueCards.length === 0}
                    className={`w-full py-4 rounded-xl font-bold text-lg shadow-md transition transform active:scale-95
            ${dueCards.length > 0
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                >
                    {dueCards.length > 0 ? 'Bắt đầu học ngay' : 'Đã hoàn thành!'}
                </button>

                <button
                    onClick={onGoToAdd}
                    className="w-full py-4 bg-white text-blue-600 border-2 border-blue-100 rounded-xl font-bold text-lg hover:bg-blue-50 transition active:scale-95"
                >
                    + Thêm thẻ mới
                </button>
            </div>
        </div>
    );
}