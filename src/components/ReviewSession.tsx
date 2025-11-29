import { useState, useEffect } from 'react';
import type { Card, ReviewGrade } from '../types';

interface Props {
    dueCards: Card[];
    onReviewCard: (card: Card, grade: ReviewGrade) => void;
    onFinish: () => void;
}

export default function ReviewSession({ dueCards, onReviewCard, onFinish }: Props) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    // Nếu không còn thẻ nào -> Kết thúc
    useEffect(() => {
        if (currentIndex >= dueCards.length) {
            onFinish();
        }
    }, [currentIndex, dueCards.length, onFinish]);

    if (currentIndex >= dueCards.length) return null;

    const currentCard = dueCards[currentIndex];

    const handleGrade = (grade: ReviewGrade) => {
        onReviewCard(currentCard, grade);
        setIsFlipped(false);
        setCurrentIndex((prev) => prev + 1);
    };

    return (
        <div className="h-full flex flex-col p-4 max-w-md mx-auto">
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 h-2 rounded-full mb-6">
                <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentIndex) / dueCards.length) * 100}%` }}
                />
            </div>

            {/* Flashcard Area */}
            <div className="flex-1 flex flex-col items-center justify-center perspective-1000">
                <div
                    className={`relative w-full aspect-[3/4] max-h-[400px] bg-white rounded-2xl shadow-xl border border-gray-100 p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-transform duration-500 transform ${isFlipped ? 'rotate-y-180' : ''}`}
                    onClick={() => !isFlipped && setIsFlipped(true)}
                >
                    {/* Nội dung thẻ */}
                    <div className="text-2xl font-medium text-gray-800">
                        {isFlipped ? (
                            <div className="animate-fade-in text-blue-800">
                                <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider">Đáp án</p>
                                {currentCard.back}
                            </div>
                        ) : (
                            <div>
                                <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider">Câu hỏi</p>
                                {currentCard.front}
                            </div>
                        )}
                    </div>

                    {!isFlipped && (
                        <p className="absolute bottom-8 text-gray-400 text-sm animate-pulse">
                            Chạm để xem đáp án
                        </p>
                    )}
                </div>
            </div>

            {/* Action Buttons */}
            <div className="h-24 mt-6">
                {isFlipped ? (
                    <div className="grid grid-cols-4 gap-2">
                        <button onClick={() => handleGrade(0)} className="bg-red-100 text-red-700 py-3 rounded-lg font-bold text-sm hover:bg-red-200">Quên<br /><span className="text-xs font-normal">1 ngày</span></button>
                        <button onClick={() => handleGrade(3)} className="bg-yellow-100 text-yellow-700 py-3 rounded-lg font-bold text-sm hover:bg-yellow-200">Khó<br /><span className="text-xs font-normal">2 ngày</span></button>
                        <button onClick={() => handleGrade(4)} className="bg-blue-100 text-blue-700 py-3 rounded-lg font-bold text-sm hover:bg-blue-200">Được<br /><span className="text-xs font-normal">4 ngày</span></button>
                        <button onClick={() => handleGrade(5)} className="bg-green-100 text-green-700 py-3 rounded-lg font-bold text-sm hover:bg-green-200">Dễ<br /><span className="text-xs font-normal">7 ngày</span></button>
                    </div>
                ) : (
                    <button
                        onClick={() => setIsFlipped(true)}
                        className="w-full h-full bg-blue-600 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700"
                    >
                        Hiện đáp án
                    </button>
                )}
            </div>
        </div>
    );
}