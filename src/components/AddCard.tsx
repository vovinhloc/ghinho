import { useState } from 'react';

interface Props {
    onSave: (front: string, back: string) => void;
    onBack: () => void;
}

export default function AddCard({ onSave, onBack }: Props) {
    const [front, setFront] = useState('');
    const [back, setBack] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!front.trim() || !back.trim()) return;

        onSave(front, back);
        setFront('');
        setBack('');
        // Có thể thêm thông báo thành công ở đây nếu muốn
        alert("Đã thêm thẻ thành công!");
    };

    return (
        <div className="h-full flex flex-col p-4">
            {/* Header */}
            <div className="flex items-center mb-6">
                <button onClick={onBack} className="text-gray-500 hover:text-gray-800 p-2">
                    ← Quay lại
                </button>
                <h2 className="text-xl font-bold ml-2">Thêm thẻ mới</h2>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mặt trước (Câu hỏi)</label>
                    <textarea
                        value={front}
                        onChange={(e) => setFront(e.target.value)}
                        className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-32 resize-none text-lg"
                        placeholder="Ví dụ: Quả táo tiếng Anh là gì?"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mặt sau (Đáp án)</label>
                    <textarea
                        value={back}
                        onChange={(e) => setBack(e.target.value)}
                        className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-32 resize-none text-lg"
                        placeholder="Ví dụ: Apple"
                    />
                </div>

                <button
                    type="submit"
                    className="mt-auto w-full py-4 bg-green-600 text-white rounded-xl font-bold text-lg shadow-md hover:bg-green-700 active:scale-95 transition"
                >
                    Lưu thẻ
                </button>
            </form>
        </div>
    );
}